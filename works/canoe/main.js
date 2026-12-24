var jh=0,Kl=1,Qh=2;var Tr=1,$h=2,Is=3,Ai=0,Yt=1,Ht=2,Xi=0,Ps=1,Ri=2,Jl=3,Zl=4,eu=5;var qi=100,tu=101,nu=102,iu=103,su=104,ru=200,au=201,ou=202,lu=203,jl=204,Ql=205,cu=206,hu=207,uu=208,du=209,fu=210,pu=211,mu=212,gu=213,xu=214,ba=0,Ta=1,Ea=2,vs=3,wa=4,Aa=5,Ra=6,Ca=7,$l=0,vu=1,yu=2,Jn=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,fi=301,Ci=302,Er=303,wr=304,_i=1e3,kn=1001,Ia=1002,pt=1003,io=1004;var lc=1005;var qt=1006,_u=1007;var Yi=1008;var Zt=1009,cc=1010,hc=1011,Ls=1012,so=1013,In=1014,sn=1015,Gt=1016,ro=1017,ao=1018,Ki=1020,uc=35902,dc=35899,fc=1021,pc=1022,Pn=1023,Gn=1026,Zn=1027,oo=1028,lo=1029,Ii=1030,co=1031;var ho=1033,Ar=33776,Rr=33777,Cr=33778,Ir=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,xo=37492,vo=37496,yo=37488,_o=37489,Pr=37490,Mo=37491,So=37808,bo=37809,To=37810,Eo=37811,wo=37812,Ao=37813,Ro=37814,Co=37815,Io=37816,Po=37817,Lo=37818,No=37819,Do=37820,Uo=37821,Oo=36492,Fo=36494,Bo=36495,zo=36283,ko=36284,Lr=36285,Ho=36286;var Qs=2300,Pa=2301,_a=2302,zl=2303,kl=2400,Hl=2401,Gl=2402;var Mu=3200;var Go=0,Su=1,Ln="",tn="srgb",$s="srgb-linear",er="linear",$e="srgb";var Ma=7680;var bu=519,Tu=512,Eu=513,wu=514,mc=515,Au=516,Ru=517,gc=518,xc=519,Cu=35044;var vc="300 es",mn=2e3,ys=2001;function qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yd.Float16Array=Float16Array);function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=_s("canvas");return i.style.display="block",i}var gh={},Ms=null;function yc(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Pu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Le(...i){i=Pu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hn(...i){let e=i.join(" ");e in gh||(gh[e]=!0,Re(...i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nu={[ba]:ba,[Ea]:Ra,[wa]:wa,[vs]:Aa,[Ta]:Ta,[Ra]:Ea,[Ca]:Ca,[Aa]:vs},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,La=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Jd(i,e){return(i%e+e)%e}function dl(i,e,t){return(1-t)*i+t*e}function Vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==x){let g=l*u+c*d+h*x+f*_;g<0&&(u=-u,d=-d,x=-x,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+h*f+l*d-c*u,e[t+1]=l*x+h*u+c*f-o*d,e[t+2]=c*x+h*d+o*u-l*f,e[t+3]=h*x-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new D,xh=new Wn,Ae=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],_=s[0],g=s[3],m=s[6],v=s[1],A=s[4],T=s[7],w=s[2],S=s[5],p=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*g+o*A+l*S,r[6]=a*m+o*T+l*p,r[1]=c*_+h*v+f*w,r[4]=c*g+h*A+f*S,r[7]=c*m+h*T+f*p,r[2]=u*_+d*v+x*w,r[5]=u*g+d*A+x*S,r[8]=u*m+d*T+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=t*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Ae,vh=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:e,whitePoint:n,transfer:er,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var qe=Qd();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=_s("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var ef=0,gl=new D,Pt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=qt,a=Yi,o=Pn,l=Zt,c=i.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Nr(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=oc;Pt.DEFAULT_ANISOTROPY=1;var tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=He(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(d+1)/2,w=(m+1)/2,S=(h+u)/4,p=(f+_)/4,b=(x+g)/4;return A>T&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=p/n):T>w?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,x,_,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,x,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,x=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,x=c*h,_=c*f;t[0]=u+_*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-x,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,x=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,x=o*h,_=o*f;t[0]=l*h,t[4]=x*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=x*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+x,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,d=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tf,e,nf)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),gi.crossVectors(n,$t),gi.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),gi.crossVectors(n,$t)),gi.normalize(),Wr.crossVectors($t,gi),s[0]=gi.x,s[4]=Wr.x,s[8]=$t.x,s[1]=gi.y,s[5]=Wr.y,s[9]=$t.y,s[2]=gi.z,s[6]=Wr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],_=n[6],g=n[10],m=n[14],v=n[3],A=n[7],T=n[11],w=n[15],S=s[0],p=s[4],b=s[8],L=s[12],R=s[1],C=s[5],O=s[9],P=s[13],F=s[2],G=s[6],K=s[10],B=s[14],Z=s[3],W=s[7],Q=s[11],he=s[15];return r[0]=a*S+o*R+l*F+c*Z,r[4]=a*p+o*C+l*G+c*W,r[8]=a*b+o*O+l*K+c*Q,r[12]=a*L+o*P+l*B+c*he,r[1]=h*S+f*R+u*F+d*Z,r[5]=h*p+f*C+u*G+d*W,r[9]=h*b+f*O+u*K+d*Q,r[13]=h*L+f*P+u*B+d*he,r[2]=x*S+_*R+g*F+m*Z,r[6]=x*p+_*C+g*G+m*W,r[10]=x*b+_*O+g*K+m*Q,r[14]=x*L+_*P+g*B+m*he,r[3]=v*S+A*R+T*F+w*Z,r[7]=v*p+A*C+T*G+w*W,r[11]=v*b+A*O+T*K+w*Q,r[15]=v*L+A*P+T*B+w*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],_=e[7],g=e[11],m=e[15],v=l*d-c*u,A=o*d-c*f,T=o*u-l*f,w=a*d-c*h,S=a*u-l*h,p=a*f-o*h;return t*(_*v-g*A+m*T)-n*(x*v-g*w+m*S)+s*(x*A-_*w+m*p)-r*(x*T-_*S+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,A=t*l-s*a,T=t*c-r*a,w=n*l-s*o,S=n*c-r*o,p=s*c-r*l,b=h*_-f*x,L=h*g-u*x,R=h*m-d*x,C=f*g-u*_,O=f*m-d*_,P=u*m-d*g,F=v*P-A*O+T*C+w*R-S*L+p*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return e[0]=(o*P-l*O+c*C)*G,e[1]=(s*O-n*P-r*C)*G,e[2]=(_*p-g*S+m*w)*G,e[3]=(u*S-f*p-d*w)*G,e[4]=(l*R-a*P-c*L)*G,e[5]=(t*P-s*R+r*L)*G,e[6]=(g*T-x*p-m*A)*G,e[7]=(h*p-u*T+d*A)*G,e[8]=(a*O-o*R+c*b)*G,e[9]=(n*R-t*O-r*b)*G,e[10]=(x*S-_*T+m*v)*G,e[11]=(f*T-h*S-d*v)*G,e[12]=(o*L-a*C-l*b)*G,e[13]=(t*C-n*L+s*b)*G,e[14]=(_*A-x*w-g*v)*G,e[15]=(h*w-f*A+u*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,_=a*h,g=a*f,m=o*f,v=l*c,A=l*h,T=l*f,w=n.x,S=n.y,p=n.z;return s[0]=(1-(_+m))*w,s[1]=(d+T)*w,s[2]=(x-A)*w,s[3]=0,s[4]=(d-T)*S,s[5]=(1-(u+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(x+A)*p,s[9]=(g-v)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);let c=1/a,h=1/o,f=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===mn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ys)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===mn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===ys)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new D,Tn=new Ye,tf=new D(0,0,0),nf=new D(1,1,1),gi=new D,Wr=new D,$t=new D,_h=new Ye,Mh=new Wn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sf=0,Sh=new D,ss=new Wn,ni=new Ye,Xr=new D,Xs=new D,rf=new D,af=new Wn,bh=new D(1,0,0),Th=new D(0,1,0),Eh=new D(0,0,1),wh={type:"added"},of={type:"removed"},rs={type:"childadded",child:null},xl={type:"childremoved",child:null},vl=!0,yl=!0,kt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Cn,n=new Wn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ae}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Xs,Xr,this.up):ni.lookAt(Xr,Xs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ni),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),rs.child=e,this.dispatchEvent(rs),rs.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=e}};kt.DEFAULT_UP=new D(0,1,0);var zt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},zi={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Jd(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_l(a,r,e+1/3),this.g=_l(a,r,e),this.b=_l(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return qe.workingToColorSpace(Ft.copy(this),e),Math.round(He(Ft.r*255,0,255))*65536+Math.round(He(Ft.g*255,0,255))*256+Math.round(He(Ft.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=tn){qe.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(zi),En.s===0&&(En.h=zi.h),zi.s===0&&(zi.h=En.h);let n=dl(En.h,zi.h,t),s=dl(En.s,zi.s,t),r=dl(En.l,zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Oe;Oe.NAMES=Du;var Wi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new D,ii=new D,Ml=new D,si=new D,as=new D,os=new D,Ah=new D,Sl=new D,bl=new D,Tl=new D,El=new tt,wl=new tt,Al=new tt,ir=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),ii.subVectors(n,t),Ml.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(ii),l=wn.dot(Ml),c=ii.dot(ii),h=ii.dot(Ml),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return El.setScalar(0),wl.setScalar(0),Al.setScalar(0),El.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Al,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),ii.subVectors(e,t),wn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),wn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),Sl.subVectors(e,n);let l=as.dot(Sl),c=os.dot(Sl);if(l<=0&&c<=0)return t.copy(n);bl.subVectors(e,s);let h=as.dot(bl),f=os.dot(bl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);Tl.subVectors(e,r);let d=as.dot(Tl),x=os.dot(Tl);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(os,o);let g=h*x-d*f;if(g<=0&&f-h>=0&&d-x>=0)return Ah.subVectors(r,s),o=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector(Ah,o);let m=1/(g+_+u);return a=_*m,o=u*m,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),Yr.subVectors(this.max,qs),ls.subVectors(e.a,qs),cs.subVectors(e.b,qs),hs.subVectors(e.c,qs),!Rl(cf,ls,cs,hs,Yr)))return!1;xi.subVectors(cs,ls),vi.subVectors(hs,cs),ki.subVectors(ls,hs);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,xi.z,0,-xi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return Rl(t,ls,cs,hs,Yr)?(Kr.crossVectors(xi,vi),t=[Kr.x,Kr.y,Kr.z],Rl(t,ls,cs,hs,Yr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],An=new D,qr=new Xn,ls=new D,cs=new D,hs=new D,xi=new D,vi=new D,ki=new D,qs=new D,Yr=new D,Kr=new D,Hi=new D,cf=[1,0,0,0,1,0,0,0,1];function Rl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _t=new D,Jr=new we,hf=0,wt=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jd(e,this.array)}};var sr=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=new Xn,Ys=new D,Cl=new D,qn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Cl)),this.expandByPoint(Ys.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},df=0,pn=new Ye,Il=new kt,us=new D,en=new Xn,Ks=new Xn,Bn=new D,Zr=new D,jr=new D,xt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qd(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,en.min),jr.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(en.min,Ks.min),jr.addVectors(en.max,Ks.max),en.expandByPoint(Zr),en.expandByPoint(jr)):(en.expandByPoint(Ks.min),en.expandByPoint(Ks.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Bn.add(us)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;let h=new D,f=new D,u=new D,d=new we,x=new we,_=new we,g=new D,m=new D;function v(L,R,C){c[L]=c[R]=c[C]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),x.sub(d),_.sub(d);let O=1/(x.x*_.y-_.x*x.y);isFinite(O)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(O),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(O),o[L].add(g),o[R].add(g),o[C].add(g),l[L].add(m),l[R].add(m),l[C].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){let C=A[L],O=C.start,P=C.count;for(let F=O,G=Math.min(e.count,O+P);F<G;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let T=new D,w=new D,S=new D,p=new D;function b(L){S.fromBufferAttribute(s,L),p.copy(S);let R=o[L];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),w.crossVectors(p,R);let O=w.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,O)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new wt(u,h,f)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pl=new D,ff=new D,pf=new Ae,Rn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pl.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mf=0,Yn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Ps,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new D,Ll=new D,Qr=new D,$r=new D,Ts=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=$r.dot(this.direction),l=-$r.dot(Qr),c=$r.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ll).addScaledVector(Qr,u),d}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,x=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,T=Math.abs(l),w=Math.abs(c),S=Math.abs(h),p,b,L,R,C,O,P,F,G,K,B,Z;if(T>=w&&T>=S?(L=l,O=f,G=x,Z=m,l>=0?(p=c,b=h,R=u,C=d,P=_,F=g,K=v,B=A):(p=h,b=c,R=d,C=u,P=g,F=_,K=A,B=v)):w>=S?(L=c,O=u,G=_,Z=v,c>=0?(p=h,b=l,R=d,C=f,P=g,F=x,K=A,B=m):(p=l,b=h,R=f,C=d,P=x,F=g,K=m,B=A)):(L=h,O=d,G=g,Z=A,h>=0?(p=l,b=c,R=f,C=u,P=x,F=_,K=m,B=v):(p=c,b=l,R=u,C=f,P=_,F=x,K=v,B=m)),L===0)return null;let W=p/L,Q=b/L,he=1/L,ue=R-W*O,De=C-Q*O,X=P-W*G,ce=F-Q*G,ve=K-W*Z,Ee=B-Q*Z,ge=ve*ce-Ee*X,Fe=ue*Ee-De*ve,vt=X*De-ce*ue;if(s){if(ge<0||Fe<0||vt<0)return null}else if((ge<0||Fe<0||vt<0)&&(ge>0||Fe>0||vt>0))return null;let Ce=ge+Fe+vt;if(Ce===0)return null;let et=he*(ge*O+Fe*G+vt*Z);return(Ce>0?et<0:et>0)?null:this.at(et/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rh=new Ye,Gi=new Ts,ea=new qn,Ch=new D,ta=new D,na=new D,ia=new D,Ih=new D,Ph=new D,Lh=new D,sa=new we,ra=new we,aa=new we,Nl=new tt,oa=new tt,Nh=new D,la=new D,Ve=class extends kt{constructor(e=new xt,t=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){oa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Nl.fromBufferAttribute(a[c],t),o?oa.addScaledVector(Nl,f):oa.addScaledVector(Nl.sub(n),f))}n.add(oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(ea.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(ea,Ch)===null||Gi.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],m=a[g.materialIndex],v=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,w=A;T<w;T+=3){let S=o.getX(T),p=o.getX(T+1),b=o.getX(T+2);s=ca(this,m,e,n,c,h,f,S,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=x,m=_;g<m;g+=3){let v=o.getX(g),A=o.getX(g+1),T=o.getX(g+2);s=ca(this,a,e,n,c,h,f,v,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],m=a[g.materialIndex],v=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let T=v,w=A;T<w;T+=3){let S=T,p=T+1,b=T+2;s=ca(this,m,e,n,c,h,f,S,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=x,m=_;g<m;g+=3){let v=g,A=g+1,T=g+2;s=ca(this,a,e,n,c,h,f,v,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function gf(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ai,o),l===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ta),i.getVertexAttribute("position",l,na),i.getVertexAttribute("position",c,ia);let h=gf(i,e,t,n,ta,na,ia,Nh);if(h){let f=new D;ir.getBarycoord(Nh,ta,na,ia,f),s&&(i.getVertexAttribute("uv",o,sa),i.getVertexAttribute("uv",l,ra),i.getVertexAttribute("uv",c,aa),h.uv=new we().addScaledVector(sa,f.x).addScaledVector(ra,f.y).addScaledVector(aa,f.z)),r&&(i.getVertexAttribute("uv1",o,sa),i.getVertexAttribute("uv1",l,ra),i.getVertexAttribute("uv1",c,aa),h.uv1=new we().addScaledVector(sa,f.x).addScaledVector(ra,f.y).addScaledVector(aa,f.z)),a&&(i.getVertexAttribute("normal",o,Ih),i.getVertexAttribute("normal",l,Ph),i.getVertexAttribute("normal",c,Lh),h.normal=new D().addScaledVector(Ih,f.x).addScaledVector(Ph,f.y).addScaledVector(Lh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};ir.getNormal(ta,na,ia,u.normal),h.face=u,h.barycoord=f}return h}var ar=class extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=pt,h=pt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new Ye,Dh=new Ye,ha=[],Uh=new Xn,xf=new Ye,Js=new Ve,Zs=new qn,or=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Uh.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Zs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Dh.multiplyMatrices(n,ds),Js.matrixWorld=Dh,Js.raycast(e,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=r,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,oo,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new qn,vf=new we(.5,.5),ua=new D,Mi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],_=r[9],g=r[10],m=r[11],v=r[12],A=r[13],T=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,m-x,w-v).normalize(),s[1].setComponents(c+a,d+h,m+x,w+v).normalize(),s[2].setComponents(c+o,d+f,m+_,w+A).normalize(),s[3].setComponents(c-o,d-f,m-_,w-A).normalize(),n)s[4].setComponents(l,u,g,T).normalize(),s[5].setComponents(c-l,d-u,m-g,w-T).normalize();else if(s[4].setComponents(c-l,d-u,m-g,w-T).normalize(),t===mn)s[5].setComponents(c+l,d+u,m+g,w+T).normalize();else if(t===ys)s[5].setComponents(l,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=vf.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new Ye,Oa=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new D,za=new D,Fh=new Ye,js=new Ts,da=new qn,Dl=new D,Bh=new D,lr=class extends kt{constructor(e=new xt,t=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ba.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);e.setAttribute("lineDistance",new Je(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;Fh.copy(s).invert(),js.copy(e.ray).applyMatrix4(Fh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let _=d,g=x-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),A=fa(this,e,js,l,m,v,_);A&&t.push(A)}if(this.isLineLoop){let _=h.getX(x-1),g=h.getX(d),m=fa(this,e,js,l,_,g,x-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=d,g=x-1;_<g;_+=c){let m=fa(this,e,js,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=fa(this,e,js,l,x-1,d,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ba.fromBufferAttribute(o,s),za.fromBufferAttribute(o,r),t.distanceSqToSegment(Ba,za,Dl,Bh)>n)return;Dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:Bh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ka=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zh=new Ye,Vl=new Ts,pa=new qn,ma=new D,cr=class extends kt{constructor(e=new xt,t=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;zh.copy(s).invert(),Vl.copy(e.ray).applyMatrix4(zh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=u,_=d;x<_;x++){let g=c.getX(x);ma.fromBufferAttribute(f,g),kh(ma,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=u,_=d;x<_;x++)ma.fromBufferAttribute(f,x),kh(ma,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kh(i,e,t,n,s,r,a){let o=Vl.distanceSqToPoint(i);if(o<t){let l=new D;Vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends Pt{constructor(e=[],t=fi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ci=class extends Pt{constructor(e,t,n=In,s,r,a,o=pt,l=pt,c,h=Gn,f=1){if(h!==Gn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends ci{constructor(e,t=In,n=fi,s,r,a=pt,o=pt,l,c=Gn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function x(_,g,m,v,A,T,w,S,p,b,L){let R=T/p,C=w/b,O=T/2,P=w/2,F=S/2,G=p+1,K=b+1,B=0,Z=0,W=new D;for(let Q=0;Q<K;Q++){let he=Q*C-P;for(let ue=0;ue<G;ue++){let De=ue*R-O;W[_]=De*v,W[g]=he*A,W[m]=F,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(ue/p),f.push(1-Q/b),B+=1}}for(let Q=0;Q<b;Q++)for(let he=0;he<p;he++){let ue=u+he+G*Q,De=u+he+G*(Q+1),X=u+(he+1)+G*(Q+1),ce=u+(he+1)+G*Q;l.push(ue,De,ce),l.push(De,X,ce),Z+=6}o.addGroup(d,Z,L),d+=Z,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Si=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,x=n*2+r,_=s+1,g=new D,m=new D;for(let v=0;v<=x;v++){let A=0,T=0,w=0,S=0;if(v<=n){let L=v/n,R=L*Math.PI/2;T=-h-e*Math.cos(R),w=e*Math.sin(R),S=-e*Math.cos(R),A=L*f}else if(v<=n+r){let L=(v-n)/r;T=-h+L*t,w=e,S=0,A=f+L*u}else{let L=(v-n-r)/n,R=L*Math.PI/2;T=h+e*Math.sin(R),w=e*Math.cos(R),S=e*Math.sin(R),A=f+u+L*f}let p=Math.max(0,Math.min(1,A/d)),b=0;v===0?b=-.5/s:v===x&&(b=.5/s);for(let L=0;L<=s;L++){let R=L/s,C=R*Math.PI*2,O=Math.sin(C),P=Math.cos(C);m.x=-w*P,m.y=T,m.z=w*O,o.push(m.x,m.y,m.z),g.set(-w*P,S,w*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+b,p)}if(v>0){let L=(v-1)*_;for(let R=0;R<s;R++){let C=L+R,O=L+R+1,P=v*_+R,F=v*_+R+1;a.push(C,O,P),a.push(O,F,P)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ha=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new D,T=new D,w=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],A),d(t[S+1],T),d(t[S+2],w),l(A,T,w,v)}function l(v,A,T,w){let S=w+1,p=[];for(let b=0;b<=S;b++){p[b]=[];let L=v.clone().lerp(T,b/S),R=A.clone().lerp(T,b/S),C=S-b;for(let O=0;O<=C;O++)O===0&&b===S?p[b][O]=L:p[b][O]=L.clone().lerp(R,O/C)}for(let b=0;b<S;b++)for(let L=0;L<2*(S-b)-1;L++){let R=Math.floor(L/2);L%2===0?(u(p[b][R+1]),u(p[b+1][R]),u(p[b][R])):(u(p[b][R+1]),u(p[b+1][R+1]),u(p[b+1][R]))}}function c(v){let A=new D;for(let T=0;T<r.length;T+=3)A.x=r[T+0],A.y=r[T+1],A.z=r[T+2],A.normalize().multiplyScalar(v),r[T+0]=A.x,r[T+1]=A.y,r[T+2]=A.z}function h(){let v=new D;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let T=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(T,1-w)}x(),f()}function f(){for(let v=0;v<a.length;v+=6){let A=a[v+0],T=a[v+2],w=a[v+4],S=Math.max(A,T,w),p=Math.min(A,T,w);S>.9&&p<.1&&(A<.2&&(a[v+0]+=1),T<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,A){let T=v*3;A.x=e[T+0],A.y=e[T+1],A.z=e[T+2]}function x(){let v=new D,A=new D,T=new D,w=new D,S=new we,p=new we,b=new we;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),A.set(r[L+3],r[L+4],r[L+5]),T.set(r[L+6],r[L+7],r[L+8]),S.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(v).add(A).add(T).divideScalar(3);let C=g(w);_(S,R+0,v,C),_(p,R+2,A,C),_(b,R+4,T,C)}}function _(v,A,T,w){w<0&&v.x===1&&(a[A]=v.x-1),T.x===0&&T.z===0&&(a[A]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ye;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(He(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Mc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Hh=new D,Gh=new D,Ul=new Mc,Ol=new Mc,Fl=new Mc,fr=class extends Ga{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gh.subVectors(s[0],s[1]).add(s[0]),c=Gh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Ul.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,_,g),Ol.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,_,g),Fl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,_,g)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ol.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Fl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ul.calc(l),Ol.calc(l),Fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var pr=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=class i extends xt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=He(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new D,u=new we,d=new D,x=new D,_=new D,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(x)}for(let v=0;v<=t;v++){let A=n+v*h*s,T=Math.sin(A),w=Math.cos(A);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*T,f.y=e[S].y,f.z=e[S].x*w,a.push(f.x,f.y,f.z),u.x=v/t,u.y=S/(e.length-1),o.push(u.x,u.y);let p=l[3*S+0]*T,b=l[3*S+1],L=l[3*S+0]*w;c.push(p,b,L)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let T=A+v*e.length,w=T,S=T+e.length,p=T+e.length+1,b=T+1;r.push(w,S,b),r.push(p,b,S)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ui=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],x=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let A=0;A<c;A++){let T=A*f-r;x.push(T,-v,0),_.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,T=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;d.push(A,T,S),d.push(T,w,S)}this.setIndex(d),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bi=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],x=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],A=m/n,T=a+A*o,w=e*Math.cos(T),S=Math.sqrt(e*e-w*w),p=0;m===0&&a===0?p=.5/t:m===n&&l===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=s+L*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(L+p,1-A),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let A=h[m][v+1],T=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(A,T,S),(m!==n-1||l<Math.PI)&&d.push(T,w,S)}this.setIndex(d),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mr=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,x=new D;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,A=(s+1)*(_-1)+g,T=(s+1)*_+g;l.push(m,v,T),l.push(v,A,T)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vh(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Uu={clone:Ji,merge:Vt},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,o=2*t-n;break;case Gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,l=2*n-t;break;case Gl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,g=_*x,m=-u*g+2*u*_-u*x,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,A=(-1-d)*g+(1.5+d)*_+.5*x,T=d*g-d*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+A*a[l+w]+T*a[f+w];return r}},Ya=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ka=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Ti{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-t)/(s-t),_=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*x;return r}let u=o*2,d=e-1;for(let x=0;x!==o;++x){let _=a[c+x],g=a[l+x],m=d*u+x*2,v=f[m],A=f[m+1],T=e*u+x*2,w=h[T],S=h[T+1],p=bf(n,t,v,w,s);r[x]=Ou(p,_,A,S,g)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ou(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ga(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case Pa:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break;case zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ga(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ga(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Le("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Le("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Le("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let _=t[f+x];if(_!==t[u+x]||_!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Pa;var Ei=class extends nn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Qs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var ja=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends nn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Qs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="vector";var Sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new eo,As=class{constructor(e){this.manager=e!==void 0?e:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,to=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ps.get(a);f===void 0&&(f=[],ps.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=_s("img");function l(){h(),t&&t(this);let f=ps.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Sa.remove(`image:${e}`);let u=ps.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(f)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xr=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new Pt,a=new to(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Rs=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bl=new Ye,Yh=new D,Kh=new D,yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xa=new D,va=new Wn,zn=new D,_r=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,va,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xa,va,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new D,Jh=new we,Zh=new we,Bt=class extends _r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,Zh),t.subVectors(Zh,Jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ul*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wl=class extends yr{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Mr=class extends Rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},di=class extends _r{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends yr{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,Cs=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Bt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Bt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Bt(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Bt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Bt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},no=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",Tf=new RegExp("["+bc+"]","g"),Tc="[^"+bc+"]",Ef="[^"+bc.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Af=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),If=new RegExp("^"+wf+Af+Rf+Cf+"$"),Pf=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],ql=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(n)||ya.includes(t.objectIndex)||ya.includes(s)||ya.includes(r)){Le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ql;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Yl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ec(i,e,t,n){let s=Lf(n);switch(t){case fc:return i*e;case oo:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case xo:case yo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case Pr:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Fo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lr:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case Zt:case cc:return{byteLength:1,components:1};case Ls:case hc:case Gt:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case In:case so:case sn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Df(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let _=u[d],g=u[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let x=0,_=u.length;x<_;x++){let g=u[x];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Uf,alphahash_pars_fragment:Of,alphamap_fragment:Ff,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Vf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Kf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:$f,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:wp,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:_p,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ep,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Np,lights_fragment_maps:Dp,lights_fragment_end:Up,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Kp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Zp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:$p,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:_m,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:wm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Nm,background_vert:Dm,background_frag:Um,backgroundCube_vert:Om,backgroundCube_frag:Fm,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Hm,distance_vert:Gm,distance_frag:Vm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Km,meshbasic_frag:Jm,meshlambert_vert:Zm,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:$m,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},Or=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Xi});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=qt),new Cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new Ve(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yo(i,e,t){return new Or(i,{minFilter:Yi,generateMipmaps:e,type:Gt,colorSpace:$s,depthBuffer:t})}function Ds(i,e,t){return new Rt({name:i,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:Yt,blending:Xi,depthTest:!1,depthWrite:!1})}function Bu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,ku=256,mg=512,Rc=class{constructor(e){this._cubeMapGenerator=new qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vo(6/r),16),pg),o=Math.min(2*a,ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yo(a,!1,!1),n.texture.minFilter=qt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vo(s),ku),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gg(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Qn={basic:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Vt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Vt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Vt([me.points,me.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Vt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Vt([me.common,me.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Vt([me.sprite,me.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Vt([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Vt([me.lights,me.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Qn.physical={uniforms:Vt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Wo={r:0,b:0,g:0},xg=new Ye,ad=new Ae;ad.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,x=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let p=S.mapping;(p===fi||p===Ci||p===Er||p===wr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=e.get(S)}return S}function g(w){let S=w.background,p=d.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(w,p));let b=w.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new Rc(i)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function m(w){let S=!1,p=_(w);p===null?A(a,o):p&&p.isColor&&(A(p,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new Ve(new hi(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ji(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=qe.getTransfer(p.colorSpace)!==$e,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ve(new ui(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ji(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(p.colorSpace)!==$e,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,S){w.getRGB(Wo,Sc(i)),t.buffers.color.setClear(Wo.r,Wo.g,Wo.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:m,addToRenderList:v,dispose:T}}function yg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,O,P,F,G){let K=!1,B=f(C,F,P,O);r!==B&&(r=B,c(r.object)),K=d(C,F,P,G),K&&x(C,F,P,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,T(C,O,P,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,O,P,F){let G=F.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let B=C.isInstancedMesh===!0?C.id:0,Z=K[B];Z===void 0&&(Z={},K[B]=Z);let W=Z[P.id];W===void 0&&(W={},Z[P.id]=W);let Q=W[G];return Q===void 0&&(Q=u(l()),W[G]=Q),Q}function u(C){let O=[],P=[],F=[];for(let G=0;G<t;G++)O[G]=0,P[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,O,P,F){let G=r.attributes,K=O.attributes,B=0,Z=P.getAttributes();for(let W in Z)if(Z[W].location>=0){let he=G[W],ue=K[W];if(ue===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),he===void 0||he.attribute!==ue||ue&&he.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function x(C,O,P,F){let G={},K=O.attributes,B=0,Z=P.getAttributes();for(let W in Z)if(Z[W].location>=0){let he=K[W];he===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(he=C.instanceColor));let ue={};ue.attribute=he,he&&he.data&&(ue.data=he.data),G[W]=ue,B++}r.attributes=G,r.attributesNum=B,r.index=F}function _(){let C=r.newAttributes;for(let O=0,P=C.length;O<P;O++)C[O]=0}function g(C){m(C,0)}function m(C,O){let P=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;P[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),G[C]!==O&&(i.vertexAttribDivisor(C,O),G[C]=O)}function v(){let C=r.newAttributes,O=r.enabledAttributes;for(let P=0,F=O.length;P<F;P++)O[P]!==C[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function A(C,O,P,F,G,K,B){B===!0?i.vertexAttribIPointer(C,O,P,G,K):i.vertexAttribPointer(C,O,P,F,G,K)}function T(C,O,P,F){_();let G=F.attributes,K=P.getAttributes(),B=O.defaultAttributeValues;for(let Z in K){let W=K[Z];if(W.location>=0){let Q=G[Z];if(Q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let he=Q.normalized,ue=Q.itemSize,De=e.get(Q);if(De===void 0)continue;let X=De.buffer,ce=De.type,ve=De.bytesPerElement,Ee=ce===i.INT||ce===i.UNSIGNED_INT||Q.gpuType===so;if(Q.isInterleavedBufferAttribute){let ge=Q.data,Fe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,vt=Q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce,ge.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)g(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ce=0;Ce<W.locationSize;Ce++)A(W.location+Ce,ue/W.locationSize,ce,he,Fe*ve,(vt+ue/W.locationSize*Ce)*ve,Ee)}else{if(Q.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)m(W.location+ge,Q.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<W.locationSize;ge++)g(W.location+ge);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ge=0;ge<W.locationSize;ge++)A(W.location+ge,ue/W.locationSize,ce,he,ue*ve,ue/W.locationSize*ge*ve,Ee)}}else if(B!==void 0){let he=B[Z];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}v()}function w(){L();for(let C in n){let O=n[C];for(let P in O){let F=O[P];for(let G in F){let K=F[G];for(let B in K)h(K[B].object),delete K[B];delete F[G]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let O=n[C.id];for(let P in O){let F=O[P];for(let G in F){let K=F[G];for(let B in K)h(K[B].object),delete K[B];delete F[G]}}delete n[C.id]}function p(C){for(let O in n){let P=n[O];for(let F in P){let G=P[F];if(G[C.id]===void 0)continue;let K=G[C.id];for(let B in K)h(K[B].object),delete K[B];delete G[C.id]}}}function b(C){for(let O in n){let P=n[O],F=C.isInstancedMesh===!0?C.id:0,G=P[F];if(G!==void 0){for(let K in G){let B=G[K];for(let Z in B)h(B[Z].object),delete B[Z];delete G[K]}delete P[F],Object.keys(P).length===0&&delete n[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function _g(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Pn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Zt&&p!==sn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:T,maxSamples:w,samples:S}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,A=v*4,T=m.clippingState||null;l.value=T,T=h(x,u,A,d);for(let w=0;w!==A;++w)T[w]=t[w];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,T=d;A!==_;++A,T+=4)a.copy(f[A]).applyMatrix4(v,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Hu=256,bg=3,Tg=20,od=256,ld=16,Eg=3,wg=new D,Ag=new Oe,Ko=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ag));let g=new Cs(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Vo(e))}_fromTexture(e,t){e.mapping===fi||e.mapping===Ci?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yo(e,!1,!1),n=Math.log2(e)-bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ld);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Eg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(od*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Rg(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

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
	`)}function Cg(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function Ig(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Er||d===wr)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Or(x.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Er||d===wr,_=d===fi||d===Ci;if(x||_){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ko(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ko(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Er?u.mapping=fi:d===wr&&(u.mapping=Ci),u}function l(u){let d=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hn("WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(x){let _=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,A=g.count>=65535?rr:sr,T=new A(Math.ceil(v/3)*6,1),w=T.array;if(_!==null){let p=_.array;m=_.version;for(let b=0,L=0;b<v;b+=3){let R=p[b+0],C=p[b+1],O=p[b+2];w[L++]=R,w[L++]=C,w[L++]=C,w[L++]=O,w[L++]=O,w[L++]=R}}else{m=g.version;for(let p=0,b=0;p<v;p+=3){let L=p+0,R=p+1,C=p+2;w[b++]=L,w[b++]=R,w[b++]=R,w[b++]=C,w[b++]=C,w[b++]=L}}T.version=m;let S=r.get(x);S&&e.remove(S),r.set(x,T)}function u(x){let _=r.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Dg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Le("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e,t){let n=new WeakMap,s=new tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),x===!0&&(A=2),_===!0&&(A=3);let T=o.attributes.position.count*A,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*w*4*f),p=new tr(S,T,w,f);p.type=sn,p.needsUpdate=!0;let b=A*4;for(let R=0;R<f;R++){let C=g[R],O=m[R],P=v[R],F=T*w*4*R;for(let G=0;G<C.count;G++){let K=G*b;d===!0&&(s.fromBufferAttribute(C,G),S[F+K+0]=s.x,S[F+K+1]=s.y,S[F+K+2]=s.z,S[F+K+3]=0),x===!0&&(s.fromBufferAttribute(O,G),S[F+K+4]=s.x,S[F+K+5]=s.y,S[F+K+6]=s.z,S[F+K+7]=0),_===!0&&(s.fromBufferAttribute(P,G),S[F+K+8]=s.x,S[F+K+9]=s.y,S[F+K+10]=s.z,S[F+K+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new we(T,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bg={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function zg(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),d=new di(-1,1,1,-1,0,1),x=null,_=null,g=!1,m,v=null,A=[],T=!1,w=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<A.length;b++){let L=A[b];L.setSize&&L.setSize(S,p)}},this.setEffects=function(S){A=S,T=A.length>0&&A[0].isRenderPass===!0;let p=a.width,b=a.height;A.length>0&&o===null&&(o=new At(p,b,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),l=new At(p,b,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ci(p,b),r===!0&&(c.format=Zn,c.type=Ki)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<A.length;R++){let C=A[R];C.setSize&&C.setSize(p,b),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===Jn&&A.length===0)return!1;if(v=p,p!==null){let b=p.width,L=p.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return T===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Jn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=m,g=!0;let p=performance.now(),b=(p-w)/1e3;w=p;let L=a,R=o;for(let C=0;C<A.length;C++){let O=A[C];O.enabled!==!1&&(O.render(S,R,L,b),O.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,f.defines={},qe.getTransfer(x)===$e&&(f.defines.SRGB_TRANSFER="");let C=Bg[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var cd=new Pt,hd=new ci(1,1),ud=new ur(1),dd=new tr,fd=new Ua,pd=new hr,Gu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zo(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Tt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Tt(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Tt(t,n)}}function Yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function jo(i){return i.version===0&&(i.compareFunction=xc,i.needsUpdate=!0),i}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(hd):r=cd,t.setTexture2D(e||r,s)}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(ud):r=pd,t.setTextureCube(e||r,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function r0(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Zg;case 5125:return jg;case 36294:return Qg;case 36295:return $g;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function a0(i,e){i.uniform1fv(this.addr,e)}function o0(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function h0(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u0(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function x0(i,e){i.uniform1uiv(this.addr,e)}function v0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function _0(i,e){i.uniform4uiv(this.addr,e)}function M0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jo(hd):a=cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function S0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fd,r[a])}function b0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jo(ud):a=pd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function T0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dd,r[a])}function E0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return v0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return T0}}var Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r0(t.type)}},Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function w0(i,e,t){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yu(t,c===void 0?new Cc(o,i,e):new Ic(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Pc(o),Yu(t,f)),t=f}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A0=37297,R0=0;function C0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ju=new Ae;function I0(i){qe._getMatrix(Ju,qe.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+C0(i.getShaderSource(e),o)}else return r}function P0(i,e){let t=I0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L0={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function N0(i,e){let t=L0[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new D;function D0(){qe.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function O0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(B0,z0)}function z0(i,e){let t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lc(t)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(k0,H0)}function H0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var G0={[Tr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function V0(i){return G0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Ci]:"ENVMAP_MODE_REFRACTION"};function X0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q0={[$l]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function Y0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q0[i.combine]||"ENVMAP_BLENDING_NONE"}function K0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=V0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X0(t),f=Y0(t),u=U0(t),d=O0(r),x=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ur).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ur).join(`
`),g.length>0&&(g+=`
`)):(_=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),g=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Jn?N0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,P0("linearToOutputTexel",t.outputColorSpace),D0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Lc(a),a=ju(a,t),a=Qu(a,t),o=Lc(o),o=ju(o,t),o=Qu(o,t),a=$u(a),o=$u(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,A=m+g+o,T=Ku(s,s.VERTEX_SHADER,v),w=Ku(s,s.FRAGMENT_SHADER,A);s.attachShader(x,T),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(w)||"",F=C.trim(),G=O.trim(),K=P.trim(),B=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{let W=Zu(s,T,"vertex"),Q=Zu(s,w,"fragment");Le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+Q)}else F!==""?Re("WebGLProgram: Program Info Log:",F):(G===""||K==="")&&(Z=!1);Z&&(R.diagnostics={runnable:B,programLog:F,vertexShader:{log:G,prefix:_},fragmentShader:{log:K,prefix:g}})}s.deleteShader(T),s.deleteShader(w),p=new Ns(s,x),b=F0(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,A0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var J0=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};function Z0(i){return i===Ii||i===Pr||i===Lr}function j0(i,e,t,n,s,r){let a=new nr,o=new Nc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,L,R,C,O){let P=R.fog,F=C.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||G,K),Z=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Re("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=Q!==void 0?Q.length:0,ue=0;F.morphAttributes.position!==void 0&&(ue=1),F.morphAttributes.normal!==void 0&&(ue=2),F.morphAttributes.color!==void 0&&(ue=3);let De,X,ce,ve;if(Z){let pe=Qn[Z];De=pe.vertexShader,X=pe.fragmentShader}else{De=p.vertexShader,X=p.fragmentShader;let pe=o.getVertexShaderStage(p),ze=o.getFragmentShaderStage(p);o.update(p,pe,ze),ce=pe.id,ve=ze.id}let Ee=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,vt=C.isBatchedMesh===!0,Ce=!!p.map,et=!!p.matcap,ct=!!B,We=ct&&B.isPMREMTexture===!0,Ct=!!p.aoMap,mt=!!p.lightMap,hn=!!p.bumpMap&&p.wireframe===!1,ht=!!p.normalMap,Mn=!!p.displacementMap,It=!!p.emissiveMap,Qt=!!p.metalnessMap,un=!!p.roughnessMap,dn=p.anisotropy>0,U=p.clearcoat>0,fn=p.diffuseRoughness>0,ut=p.dispersion>0,dt=p.retroreflectivity>0,re=p.iridescence>0,Mt=p.sheen>0,Ie=p.transmission>0,Ue=dn&&!!p.anisotropyMap,E=U&&!!p.clearcoatMap,y=U&&!!p.clearcoatNormalMap,z=U&&!!p.clearcoatRoughnessMap,$=fn&&!!p.diffuseRoughnessMap,j=re&&!!p.iridescenceMap,ie=re&&!!p.iridescenceThicknessMap,ae=Mt&&!!p.sheenColorMap,Y=Mt&&!!p.sheenRoughnessMap,J=!!p.specularMap,se=!!p.specularColorMap,ye=!!p.specularIntensityMap,I=Ie&&!!p.transmissionMap,q=Ie&&!!p.thicknessMap,ee=!!p.gradientMap,ne=!!p.alphaMap,de=p.alphaTest>0,fe=!!p.alphaHash,Pe=!!p.extensions,te=Jn;p.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(te=i.toneMapping);let Be=We?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,be={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:De,fragmentShader:X,defines:p.defines,customVertexShaderID:ce,customFragmentShaderID:ve,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:vt,batchingColor:vt&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:et,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:We,envMapMaxLod:We?Be.length-1:null,envMapSize:We?Be[0].width:null,aoMap:Ct,lightMap:mt,bumpMap:hn,normalMap:ht,displacementMap:Mn,emissiveMap:It,normalMapObjectSpace:ht&&p.normalMapType===Su,normalMapTangentSpace:ht&&p.normalMapType===Go,packedNormalMap:ht&&p.normalMapType===Go&&Z0(p.normalMap.format),metalnessMap:Qt,roughnessMap:un,anisotropy:dn,anisotropyMap:Ue,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:fn,diffuseRoughnessMap:$,dispersion:ut,retroreflection:dt,iridescence:re,iridescenceMap:j,iridescenceThicknessMap:ie,sheen:Mt,sheenColorMap:ae,sheenRoughnessMap:Y,specularMap:J,specularColorMap:se,specularIntensityMap:ye,transmission:Ie,transmissionMap:I,thicknessMap:q,gradientMap:ee,opaque:p.transparent===!1&&p.blending===Ps&&p.alphaToCoverage===!1,alphaMap:ne,alphaTest:de,alphaHash:fe,combine:p.combine,mapUv:Ce&&d(p.map.channel),aoMapUv:Ct&&d(p.aoMap.channel),lightMapUv:mt&&d(p.lightMap.channel),bumpMapUv:hn&&d(p.bumpMap.channel),normalMapUv:ht&&d(p.normalMap.channel),displacementMapUv:Mn&&d(p.displacementMap.channel),emissiveMapUv:It&&d(p.emissiveMap.channel),metalnessMapUv:Qt&&d(p.metalnessMap.channel),roughnessMapUv:un&&d(p.roughnessMap.channel),anisotropyMapUv:Ue&&d(p.anisotropyMap.channel),clearcoatMapUv:E&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(p.sheenRoughnessMap.channel),specularMapUv:J&&d(p.specularMap.channel),specularColorMapUv:se&&d(p.specularColorMap.channel),specularIntensityMapUv:ye&&d(p.specularIntensityMap.channel),transmissionMapUv:I&&d(p.transmissionMap.channel),thicknessMapUv:q&&d(p.thicknessMap.channel),alphaMapUv:ne&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ht||dn),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Ce||ne),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&ht===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&qe.getTransfer(p.map.colorSpace)===$e,decodeVideoTextureEmissive:It&&p.emissiveMap.isVideoTexture===!0&&qe.getTransfer(p.emissiveMap.colorSpace)===$e,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ht,flipSided:p.side===Yt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Pe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&p.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function _(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(g(b,p),m(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function m(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let b=u[p.type],L;if(b){let R=Qn[b];L=Uu.clone(R.uniforms)}else L=p.uniforms;return L}function A(p,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new K0(i,b,p,s),c.push(L),h.set(b,L)),L}function T(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:S}}function Q0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,_,g,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=x,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,d,x,_,g,m,v){v.reversedDepth===!0&&(g=-g);let A=o(u,d,x,_,g,m);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(u,d,x,_,g,m){let v=o(u,d,x,_,g,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||$0),n.length>1&&n.sort(d||td),s.length>1&&s.sort(d||td)}function f(){for(let u=e,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ex(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nd,i.set(n,[a])):s>=r.length?(a=new nd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ix=0;function sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rx(i){let e=new tx,t=nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ye,a=new Ye;function o(c){let h=0,f=0,u=0,d=0,x=0,_=0,g=0,m=0,v=0,A=0,T=0,w=0,S=0,p=0,b=0,L=0;c.sort(sx);for(let C=0,O=c.length;C<O;C++){let P=c[C],F=P.color,G=P.intensity,K=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ii?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*G,f+=F.g*G,u+=F.b*G;else if(P.isSunLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=t.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=Q,n.sunShadowMap[x]=B;let he=W.getViewportCount();for(let ue=0;ue<he;ue++)n.sunShadowMatrix[_+ue]=W.getMatrix(ue),n.sunShadowCascade[_+ue]=W._cascadeData[ue];_+=he,x++}n.sun[d]=Z,d++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=t.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=Z,g++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(F).multiplyScalar(G),Z.distance=K,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[v]=Z;let W=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[v]=W.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=B,p++}v++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(F).multiplyScalar(G),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=Z,A++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let W=P.shadow,Q=t.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=Z,m++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(G),Z.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[T]=Z,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==x||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=x,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=b,n.version=ix++)}function l(c,h){let f=0,u=0,d=0,x=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let T=c[v];if(T.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),f++}else if(T.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(T.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function id(i){let e=new rx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ax(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new id(i),e.set(s,[o])):r>=a.length?(o=new id(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],hx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],sd=new Ye,Dr=new D,Ac=new D;function ux(i,e,t){let n=new Mi,s=new we,r=new we,a=new tt,o=new Wa,l=new Xa,c={},h=t.maxTextureSize,f={[Ai]:Yt,[Yt]:Ai,[Ht]:Ht},u=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new xt;x.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let m=this.type;this.render=function(S,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===$h&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Xi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==this.type;P&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=S.length;F<G;F++){let K=S[F],B=K.shadow;if(B===void 0){Re("WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Is){if(K.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new At(s.x,s.y,{format:Ii,type:Gt,minFilter:qt,magFilter:qt,generateMipmaps:!1}),B.map.texture.name=K.name+".shadowMap",B.map.depthTexture=new ci(s.x,s.y,sn),B.map.depthTexture.name=K.name+".shadowMapDepth",B.map.depthTexture.format=Gn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pt,B.map.depthTexture.magFilter=pt}else K.isPointLight?(B.map=new Or(s.x),B.map.depthTexture=new ur(s.x,In)):(B.map=new At(s.x,s.y),B.map.depthTexture=new ci(s.x,s.y,In)),B.map.depthTexture.name=K.name+".shadowMap",B.map.depthTexture.format=Gn,this.type===Tr?(B.map.depthTexture.compareFunction=W?gc:mc,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pt,B.map.depthTexture.magFilter=pt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();K.isPointLight!==!0&&B.updateMatrices(K,b);let he=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ue=0;ue<Q;ue++){let De=B.getCamera(ue);if(K.isPointLight){let X=B.camera,ce=B.matrix,ve=K.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),Dr.setFromMatrixPosition(K.matrixWorld),X.position.copy(Dr),Ac.copy(X.position),Ac.add(cx[ue]),X.up.copy(hx[ue]),X.lookAt(Ac),X.updateMatrixWorld(),ce.makeTranslation(-Dr.x,-Dr.y,-Dr.z),sd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(sd,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(B.map),i.clear());let X=B.getViewport(ue);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(a)}n=B.getFrustum(ue),T(p,b,De,K,he,this.type)}B.isPointLightShadow!==!0&&this.type===Is&&v(B,b),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,R,C)};function v(S,p){let b=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new At(s.x,s.y,{format:Ii,type:Gt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,b,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,b,d,_,null)}function A(S,p,b,L){let R=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,P=p.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let G=F[P];G===void 0&&(G=R.clone(),F[P]=G,p.addEventListener("dispose",w)),R=G}if(R.visible=p.visible,R.wireframe=p.wireframe,L===Is?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:f[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function T(S,p,b,L,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Is)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let F=e.update(S),G=S.material;if(Array.isArray(G)){let K=F.groups;for(let B=0,Z=K.length;B<Z;B++){let W=K[B],Q=G[W.materialIndex];if(Q&&Q.visible){let he=A(S,Q,L,C);S.onBeforeShadow(i,S,p,b,F,he,W),i.renderBufferDirect(b,null,F,he,S,W),S.onAfterShadow(i,S,p,b,F,he,W)}}}else if(G.visible){let K=A(S,G,L,C);S.onBeforeShadow(i,S,p,b,F,K,null),i.renderBufferDirect(b,null,F,K,S,null),S.onAfterShadow(i,S,p,b,F,K,null)}}let P=S.children;for(let F=0,G=P.length;F<G;F++)T(P[F],p,b,L,R,C)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let L=c[b],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function dx(i,e){function t(){let I=!1,q=new tt,ee=null,ne=new tt(0,0,0,0);return{setMask:function(de){ee!==de&&!I&&(i.colorMask(de,de,de,de),ee=de)},setLocked:function(de){I=de},setClear:function(de,fe,Pe,te,Be){Be===!0&&(de*=te,fe*=te,Pe*=te),q.set(de,fe,Pe,te),ne.equals(q)===!1&&(i.clearColor(de,fe,Pe,te),ne.copy(q))},reset:function(){I=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,ee=null,ne=null,de=null;return{setReversed:function(fe){if(q!==fe){let Pe=e.get("EXT_clip_control");fe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),q=fe;let te=de;de=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(fe){fe?ge(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(fe){ee!==fe&&!I&&(i.depthMask(fe),ee=fe)},setFunc:function(fe){if(q&&(fe=Nu[fe]),ne!==fe){switch(fe){case ba:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=fe}},setLocked:function(fe){I=fe},setClear:function(fe){de!==fe&&(de=fe,q&&(fe=1-fe),i.clearDepth(fe))},reset:function(){I=!1,ee=null,ne=null,de=null,q=!1}}}function s(){let I=!1,q=null,ee=null,ne=null,de=null,fe=null,Pe=null,te=null,Be=null;return{setTest:function(be){I||(be?ge(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(be){q!==be&&!I&&(i.stencilMask(be),q=be)},setFunc:function(be,pe,ze){(ee!==be||ne!==pe||de!==ze)&&(i.stencilFunc(be,pe,ze),ee=be,ne=pe,de=ze)},setOp:function(be,pe,ze){(fe!==be||Pe!==pe||te!==ze)&&(i.stencilOp(be,pe,ze),fe=be,Pe=pe,te=ze)},setLocked:function(be){I=be},setClear:function(be){Be!==be&&(i.clearStencil(be),Be=be)},reset:function(){I=!1,q=null,ee=null,ne=null,de=null,fe=null,Pe=null,te=null,Be=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],_=null,g=!1,m=null,v=null,A=null,T=null,w=null,S=null,p=null,b=new Oe(0,0,0),L=0,R=!1,C=null,O=null,P=null,F=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Z>=2);let Q=null,he={},ue=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),X=new tt().fromArray(ue),ce=new tt().fromArray(De);function ve(I,q,ee,ne){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(I,fe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ee;Pe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(q+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let Ee={};Ee[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(vs),ht(!1),Mn(Kl),ge(i.CULL_FACE),mt(Xi);function ge(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Fe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function vt(I,q){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[I]===q?!1:(i.bindFramebuffer(I,q),u[I]=q,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function et(I,q){let ee=x,ne=!1;if(I){ee=d.get(q),ee===void 0&&(ee=[],d.set(q,ee));let de=I.textures;if(ee.length!==de.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Pe=de.length;fe<Pe;fe++)ee[fe]=i.COLOR_ATTACHMENT0+fe;ee.length=de.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function ct(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let We={[qi]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};We[iu]=i.MIN,We[su]=i.MAX;let Ct={[ru]:i.ZERO,[au]:i.ONE,[ou]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(I,q,ee,ne,de,fe,Pe,te,Be,be){if(I===Xi){g===!0&&(Fe(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),I!==eu){if(I!==m||be!==R){if((v!==qi||w!==qi)&&(i.blendEquation(i.FUNC_ADD),v=qi,w=qi),be)switch(I){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Le("WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",I);break}A=null,T=null,S=null,p=null,b.set(0,0,0),L=0,m=I,R=be}return}de=de||q,fe=fe||ee,Pe=Pe||ne,(q!==v||de!==w)&&(i.blendEquationSeparate(We[q],We[de]),v=q,w=de),(ee!==A||ne!==T||fe!==S||Pe!==p)&&(i.blendFuncSeparate(Ct[ee],Ct[ne],Ct[fe],Ct[Pe]),A=ee,T=ne,S=fe,p=Pe),(te.equals(b)===!1||Be!==L)&&(i.blendColor(te.r,te.g,te.b,Be),b.copy(te),L=Be),m=I,R=!1}function hn(I,q){I.side===Ht?Fe(i.CULL_FACE):ge(i.CULL_FACE);let ee=I.side===Yt;q&&(ee=!ee),ht(ee),I.blending===Ps&&I.transparent===!1?mt(Xi):mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ne=I.stencilWrite;o.setTest(ne),ne&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function Mn(I){I!==jh?(ge(i.CULL_FACE),I!==O&&(I===Kl?i.cullFace(i.BACK):I===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),O=I}function It(I){I!==P&&(B&&i.lineWidth(I),P=I)}function Qt(I,q,ee){I?(ge(i.POLYGON_OFFSET_FILL),(F!==q||G!==ee)&&(F=q,G=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Fe(i.POLYGON_OFFSET_FILL)}function un(I){I?ge(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function dn(I){I===void 0&&(I=i.TEXTURE0+K-1),Q!==I&&(i.activeTexture(I),Q=I)}function U(I,q,ee){ee===void 0&&(Q===null?ee=i.TEXTURE0+K-1:ee=Q);let ne=he[ee];ne===void 0&&(ne={type:void 0,texture:void 0},he[ee]=ne),(ne.type!==I||ne.texture!==q)&&(Q!==ee&&(i.activeTexture(ee),Q=ee),i.bindTexture(I,q||Ee[I]),ne.type=I,ne.texture=q)}function fn(){let I=he[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function re(){try{i.texSubImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){Le("WebGLState:",I)}}function $(){try{i.texImage3D(...arguments)}catch(I){Le("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ie(I,q){f[I]!==q&&(i.pixelStorei(I,q),f[I]=q)}function ae(I){X.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function Y(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function J(I,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ne=ee.get(I);ne===void 0&&(ne=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,ne,ne),ee.set(I,ne))}function se(I,q,ee){let de=c.get(q).get(I);l[de]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ee),l[de]=ee)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,he={},u={},l={},d=new WeakMap,x=[],_=null,g=!1,m=null,v=null,A=null,T=null,w=null,S=null,p=null,b=new Oe(0,0,0),L=0,R=!1,C=null,O=null,P=null,F=null,G=null,X.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Fe,bindFramebuffer:vt,getBoundFramebuffer:Ce,drawBuffers:et,useProgram:ct,setBlending:mt,setMaterial:hn,setFlipSided:ht,setCullFace:Mn,setLineWidth:It,setPolygonOffset:Qt,setScissorTest:un,activeTexture:dn,bindTexture:U,unbindTexture:fn,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:z,texImage3D:$,pixelStorei:ie,getParameter:j,updateUBOMapping:J,uniformBlockBinding:se,texStorage2D:E,texStorage3D:y,texSubImage2D:re,texSubImage3D:Mt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:ae,viewport:Y,reset:ye}}function fx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,_=new FinalizationRegistry(E=>x.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return g?new OffscreenCanvas(E,y):_s("canvas")}function v(E,y,z){let $=1,j=Ue(E);if((j.width>z||j.height>z)&&($=z/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ie=Math.floor($*j.width),ae=Math.floor($*j.height);u===void 0&&(u=m(ie,ae));let Y=y?m(ie,ae):u;return Y.width=ie,Y.height=ae,Y.getContext("2d").drawImage(E,0,0,ie,ae),Re("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ie+"x"+ae+")."),Y}else return"data"in E&&Re("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function A(E){return E.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,z,$,j,ie=!1){if(E!==null){if(i[E]!==void 0)return i[E];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&ae&&(Y=ae.R16_EXT),z===i.SHORT&&ae&&(Y=ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),y===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&ae&&(Y=ae.RG16_EXT),z===i.SHORT&&ae&&(Y=ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&ae&&(Y=ae.RGB16_EXT),z===i.SHORT&&ae&&(Y=ae.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let J=ie?er:qe.getTransfer(j);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=J===$e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ae&&(Y=ae.RGBA16_EXT),z===i.SHORT&&ae&&(Y=ae.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function p(E,y){let z;return E?y===null||y===In||y===Ki?z=i.DEPTH24_STENCIL8:y===sn?z=i.DEPTH32F_STENCIL8:y===Ls&&(z=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===In||y===Ki?z=i.DEPTH_COMPONENT24:y===sn?z=i.DEPTH_COMPONENT32F:y===Ls&&(z=i.DEPTH_COMPONENT16),z}function b(E,y){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==pt&&E.minFilter!==qt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function L(E){let y=new WeakRef(E);n.get(E).__ref=y,x.add(y),_.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(x.delete(y),_.unregister(y))}function C(E){P(E.target)}function O(E){F(E.target)}function P(E){E.removeEventListener("dispose",C),R(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function F(E){E.removeEventListener("dispose",O),R(E),Z(E)}function G(){for(let E of x){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):P(y))}x.clear(),f.clear()}function K(E){let y=n.get(E);if(y.__webglInit===void 0)return;let z=E.source,$=d.get(z);if($){let j=$[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(E),Object.keys($).length===0&&d.delete(z)}n.remove(E)}function B(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let z=E.source,$=d.get(z);delete $[y.__cacheKey],a.memory.textures--}function Z(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&P(z),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ie=0;ie<y.__webglFramebuffer[j].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[j][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let $=E.textures;for(let j=0,ie=$.length;j<ie;j++){let ae=n.get($[j]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[j])}n.remove(E)}let W=0;function Q(){W=0}function he(){return W}function ue(E){W=E}function De(){let E=W;return E>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function X(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ce(E,y){let z=n.get(E);if(E.isVideoTexture&&Mt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let $=E.image;if($===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(z,E,y);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function ve(E,y){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){mt(z,E,y);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Ee(E,y){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){mt(z,E,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function ge(E,y){let z=n.get(E);if(E.version>0&&z.__version!==E.version){hn(z,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Fe={[_i]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},vt={[pt]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[_u]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Tu]:i.NEVER,[xc]:i.ALWAYS,[Eu]:i.LESS,[mc]:i.LEQUAL,[wu]:i.EQUAL,[gc]:i.GEQUAL,[Au]:i.GREATER,[Ru]:i.NOTEQUAL};function et(E,y){let z=y.magFilter,$=y.minFilter;if(y.type===sn&&y.format!==Gn&&y.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((z!==pt||$!==pt&&$!==io)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=pt,$=$!==pt&&$!==qt&&y.mipmaps.length>0?io:pt),i.texParameteri(E,i.TEXTURE_WRAP_S,Fe[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Fe[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Fe[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[z]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[$]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pt||y.minFilter!==lc&&y.minFilter!==Yi||y.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ct(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",C),L(y));let $=y.source,j=d.get($);j===void 0&&(j={},d.set($,j));let ie=X(y);if(ie!==E.__cacheKey){j[ie]===void 0&&(j[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ie].usedTimes++;let ae=j[E.__cacheKey];ae!==void 0&&(j[E.__cacheKey].usedTimes--,ae.usedTimes===0&&B(y)),E.__cacheKey=ie,E.__webglTexture=j[ie].texture}return z}function We(E,y,z){return Math.floor(Math.floor(E/z)/y)}function Ct(E,y,z,$){let ie=E.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,$,y.data);else{ie.sort((ye,I)=>ye.start-I.start);let ae=0;for(let ye=1;ye<ie.length;ye++){let I=ie[ae],q=ie[ye],ee=I.start+I.count,ne=We(q.start,y.width,4),de=We(I.start,y.width,4);q.start<=ee+1&&ne===de&&We(q.start+q.count-1,y.width,4)===ne?I.count=Math.max(I.count,q.start+q.count-I.start):(++ae,ie[ae]=q)}ie.length=ae+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ye=0,I=ie.length;ye<I;ye++){let q=ie[ye],ee=Math.floor(q.start/4),ne=Math.ceil(q.count/4),de=ee%y.width,fe=Math.floor(ee/y.width),Pe=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,de,fe,Pe,te,z,$,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function mt(E,y,z){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let j=ct(E,y),ie=y.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+z);let ae=n.get(ie);if(ie.version!==ae.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=qe.getPrimaries(qe.workingColorSpace),Be=y.colorSpace===Ln?null:qe.getPrimaries(y.colorSpace),be=y.colorSpace===Ln||te===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=v(y.image,!1,s.maxTextureSize);J=Ie(y,J);let se=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),I=S(y.internalFormat,se,ye,y.normalized,y.colorSpace,y.isVideoTexture);et($,y);let q,ee=y.mipmaps,ne=y.isVideoTexture!==!0,de=ae.__version===void 0||j===!0,fe=ie.dataReady,Pe=b(y,J);if(y.isDepthTexture)I=p(y.format===Zn,y.type),de&&(ne?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,se,ye,null));else if(y.isDataTexture)if(ee.length>0){ne&&de&&t.texStorage2D(i.TEXTURE_2D,Pe,I,ee[0].width,ee[0].height);for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],ne?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,ye,q.data):t.texImage2D(i.TEXTURE_2D,te,I,q.width,q.height,0,se,ye,q.data);y.generateMipmaps=!1}else ne?(de&&t.texStorage2D(i.TEXTURE_2D,Pe,I,J.width,J.height),fe&&Ct(y,J,se,ye)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,se,ye,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,I,ee[0].width,ee[0].height,J.depth);for(let te=0,Be=ee.length;te<Be;te++)if(q=ee[te],y.format!==Pn)if(se!==null)if(ne){if(fe)if(y.layerUpdates.size>0){let be=Ec(q.width,q.height,y.format,y.type);for(let pe of y.layerUpdates){let ze=q.data.subarray(pe*be/q.data.BYTES_PER_ELEMENT,(pe+1)*be/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,pe,q.width,q.height,1,se,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,se,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,I,q.width,q.height,J.depth,0,q.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,se,ye,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,I,q.width,q.height,J.depth,0,se,ye,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&de&&t.texStorage2D(i.TEXTURE_2D,Pe,I,ee[0].width,ee[0].height);for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],y.format!==Pn?se!==null?ne?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,I,q.width,q.height,0,q.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,ye,q.data):t.texImage2D(i.TEXTURE_2D,te,I,q.width,q.height,0,se,ye,q.data)}else if(y.isDataArrayTexture)if(ne){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,I,J.width,J.height,J.depth),fe)if(y.layerUpdates.size>0){let te=Ec(J.width,J.height,y.format,y.type);for(let Be of y.layerUpdates){let be=J.data.subarray(Be*te/J.data.BYTES_PER_ELEMENT,(Be+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,J.width,J.height,1,se,ye,be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,se,ye,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,se,ye,J.data);else if(y.isData3DTexture)ne?(de&&t.texStorage3D(i.TEXTURE_3D,Pe,I,J.width,J.height,J.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,se,ye,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,se,ye,J.data);else if(y.isFramebufferTexture){if(de)if(ne)t.texStorage2D(i.TEXTURE_2D,Pe,I,J.width,J.height);else{let te=J.width,Be=J.height;for(let be=0;be<Pe;be++)t.texImage2D(i.TEXTURE_2D,be,I,te,Be,0,se,ye,null),te>>=1,Be>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),f.add(y),te.onpaint=ze=>{let yt=ze.changedElements;for(let Sn of f)yt.includes(Sn.image)&&(Sn.needsUpdate=!0)},te.requestPaint();return}let Be;try{Be=te.getElementImageDefaultSize(J)}catch(ze){if(ze.name!=="InvalidStateError")throw ze;te.requestPaint();return}let be=Math.ceil(Be.width),pe=Math.ceil(Be.height);if(be===0||pe===0)return;(de||E.__width!==be||E.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=be,E.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:be,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&de){let te=Ue(ee[0]);t.texStorage2D(i.TEXTURE_2D,Pe,I,te.width,te.height)}for(let te=0,Be=ee.length;te<Be;te++)q=ee[te],ne?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,ye,q):t.texImage2D(i.TEXTURE_2D,te,I,se,ye,q);y.generateMipmaps=!1}else if(ne){if(de){let te=Ue(J);t.texStorage2D(i.TEXTURE_2D,Pe,I,te.width,te.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ye,J)}else t.texImage2D(i.TEXTURE_2D,0,I,se,ye,J);A(y)&&y.mipmapsAutoUpdate===!0&&T($),ae.__version=ie.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function hn(E,y,z){if(y.image.length!==6)return;let $=ct(E,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let ie=n.get(j);if(j.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+z);let ae=qe.getPrimaries(qe.workingColorSpace),Y=y.colorSpace===Ln?null:qe.getPrimaries(y.colorSpace),J=y.colorSpace===Ln||ae===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let se=y.isCompressedTexture||y.image[0].isCompressedTexture,ye=y.image[0]&&y.image[0].isDataTexture,I=[];for(let pe=0;pe<6;pe++)!se&&!ye?I[pe]=v(y.image[pe],!0,s.maxCubemapSize):I[pe]=ye?y.image[pe].image:y.image[pe],I[pe]=Ie(y,I[pe]);let q=I[0],ee=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),de=S(y.internalFormat,ee,ne,y.normalized,y.colorSpace),fe=y.isVideoTexture!==!0,Pe=ie.__version===void 0||$===!0,te=j.dataReady,Be=b(y,q);et(i.TEXTURE_CUBE_MAP,y);let be;if(y.isDepthTexture){if(de=p(y.format===Zn,y.type),Pe)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,q.width,q.height,0,ee,ne,null)}else if(se){fe&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,de,q.width,q.height);for(let pe=0;pe<6;pe++){be=I[pe].mipmaps;for(let ze=0;ze<be.length;ze++){let yt=be[ze];y.format!==Pn?ee!==null?fe?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,yt.width,yt.height,ee,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,de,yt.width,yt.height,0,yt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,yt.width,yt.height,ee,ne,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,de,yt.width,yt.height,0,ee,ne,yt.data)}}}else{if(be=y.mipmaps,fe&&Pe){be.length>0&&Be++;let pe=Ue(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ye){fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,I[pe].width,I[pe].height,ee,ne,I[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,I[pe].width,I[pe].height,0,ee,ne,I[pe].data);for(let ze=0;ze<be.length;ze++){let Sn=be[ze].image[pe].image;fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,Sn.width,Sn.height,ee,ne,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,de,Sn.width,Sn.height,0,ee,ne,Sn.data)}}else{fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ee,ne,I[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,ee,ne,I[pe]);for(let ze=0;ze<be.length;ze++){let yt=be[ze];fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,ee,ne,yt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,de,ee,ne,yt.image[pe])}}}A(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ie.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ht(E,y,z,$,j,ie){let ae=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),J=S(z.internalFormat,ae,Y,z.normalized,z.colorSpace),se=n.get(y),ye=n.get(z);if(ye.__renderTarget=y,!se.__hasExternalTextures){let I=Math.max(1,y.width>>ie),q=Math.max(1,y.height>>ie);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ie,J,I,q,y.depth,0,ae,Y,null):t.texImage2D(j,ie,J,I,q,0,ae,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,j,ye.__webglTexture,0,dt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,j,ye.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(E,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,j=$&&$.isDepthTexture?$.type:null,ie=p(y.stencilBuffer,j),ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(y),ie,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,E)}else{let $=y.textures;for(let j=0;j<$.length;j++){let ie=$[j],ae=r.convert(ie.format,ie.colorSpace),Y=r.convert(ie.type),J=S(ie.internalFormat,ae,Y,ie.normalized,ie.colorSpace);re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(y),J,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,y,z){let $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let ie=$?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),$?ge(y.depthTexture,0):ce(y.depthTexture,0);let ae=j.__webglTexture,Y=dt(y),J=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,se=y.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Gn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,J,ae,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,se,J,ae,0);else if(y.depthTexture.format===Zn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,J,ae,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,se,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(E){let y=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let $=0;$<6;$++)It(y.__webglFramebuffer[$],E,$);else E.texture.mipmaps.length>0?It(y.__webglFramebuffer[0],E,0):It(y.__webglFramebuffer,E,0);else if(z){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Mn(y.__webglDepthbuffer[$],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ie)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Mn(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(E,y,z){let $=n.get(E);y!==void 0&&ht($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Qt(E)}function dn(E){let y=E.texture,z=n.get(E),$=n.get(y);E.addEventListener("dispose",O),L(E);let j=E.textures,ie=E.isWebGLCubeRenderTarget===!0,ae=j.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),ie){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<y.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ae)for(let Y=0,J=j.length;Y<J;Y++){let se=n.get(j[Y]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&re(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let J=j[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let se=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),I=S(J.internalFormat,se,ye,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=dt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Mn(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),et(i.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ht(z.__webglFramebuffer[Y][J],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else ht(z.__webglFramebuffer[Y],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let Y=0,J=j.length;Y<J;Y++){let se=j[Y],ye=n.get(se),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,ye.__webglTexture),et(I,se),ht(z.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+Y,I,0),A(se)&&T(I)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,$.__webglTexture),et(Y,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ht(z.__webglFramebuffer[J],E,y,i.COLOR_ATTACHMENT0,Y,J);else ht(z.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Y,0);A(y)?T(Y):y.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Qt(E)}function U(E){let y=E.textures;for(let z=0,$=y.length;z<$;z++){let j=y[z];if(A(j)&&j.mipmapsAutoUpdate===!0){let ie=w(E),ae=n.get(j).__webglTexture;t.bindTexture(ie,ae),T(ie),t.unbindTexture()}}}let fn=[];function ut(E){if(E.samples>0){if(re(E)===!1){let y=E.textures,z=E.width,$=E.height,j=i.COLOR_BUFFER_BIT,ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(E),Y=y.length>1;if(Y)for(let se=0;se<y.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<y.length;se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ye=n.get(y[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,j,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&fn.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let se=0;se<y.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ye=n.get(y[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function dt(E){return Math.min(s.maxSamples,E.samples)}function re(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ie(E,y){let z=E.colorSpace,$=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==$s&&z!==Ln&&(qe.getTransfer(z)===$e?($!==Pn||j!==Zt)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",z)),y}function Ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=Q,this.getTextureUnits=he,this.setTextureUnits=ue,this.setTexture2D=ce,this.setTexture2DArray=ve,this.setTexture3D=Ee,this.setTextureCube=ge,this.rebindTextures=un,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=re,this.dispose=G}function px(i,e){function t(n,s=Ln){let r,a=qe.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Gt)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Ir)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===xo||n===vo||n===yo||n===_o||n===Pr||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===xo)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pr)return r.COMPRESSED_RG11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===To||n===Eo||n===wo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===No||n===Do||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Fo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Lr||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,_=typeof XRWebGLBinding<"u",g=new Uc,m={},v=t.getContextAttributes(),A=null,T=null,w=[],S=[],p=new we,b=null,L=null,R=new Bt;R.viewport=new tt;let C=new Bt;C.viewport=new tt;let O=[R,C],P=new no,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=w[X];return ce===void 0&&(ce=new bs,w[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=w[X];return ce===void 0&&(ce=new bs,w[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=w[X];return ce===void 0&&(ce=new bs,w[X]=ce),ce.getHandSpace()};function K(X){let ce=S.indexOf(X.inputSource);if(ce===-1)return;let ve=w[ce];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||a),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<w.length;X++){let ce=S[X];ce!==null&&(S[X]=null,w[X].disconnect(ce))}F=null,G=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(A),d=null,u=null,f=null,s=null,T=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ee=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Zn:Gn,Ee=v.stencil?Ki:In);let Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new At(u.textureWidth,u.textureHeight,{format:Pn,type:Zt,depthTexture:new ci(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new At(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(X){for(let ce=0;ce<X.removed.length;ce++){let ve=X.removed[ce],Ee=S.indexOf(ve);Ee>=0&&(S[Ee]=null,w[Ee].disconnect(ve))}for(let ce=0;ce<X.added.length;ce++){let ve=X.added[ce],Ee=S.indexOf(ve);if(Ee===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=S.length){S.push(ve),Ee=Fe;break}else if(S[Fe]===null){S[Fe]=ve,Ee=Fe;break}if(Ee===-1)break}let ge=w[Ee];ge&&ge.connect(ve)}}function W(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ce=X.near,ve=X.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),P.near=C.near=R.near=ce,P.far=C.far=R.far=ve,(F!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,G=P.far),P.layers.mask=X.layers.mask|6,R.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ee=X.parent,ge=P.cameras;W(P,Ee);for(let Fe=0;Fe<ge.length;Fe++)W(ge[Fe],Ee);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,P,Ee)};function Q(X,ce,ve){ve===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=La*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(X){return m[X]};let he=null;function ue(X,ce){if(h=ce.getViewerPose(c||a),x=ce,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Ee=!1;ve.length!==P.cameras.length&&(P.cameras.length=0,Ee=!0);for(let Ce=0;Ce<ve.length;Ce++){let et=ve[Ce],ct=null;if(d!==null)ct=d.getViewport(et);else{let Ct=f.getViewSubImage(u,et);ct=Ct.viewport,Ce===0&&(e.setRenderTargetTextures(T,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(T))}let We=O[Ce];We===void 0&&(We=new Bt,We.layers.enable(Ce),We.viewport=new tt,O[Ce]=We),We.matrix.fromArray(et.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(et.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(ct.x,ct.y,ct.width,ct.height),Ce===0&&(P.matrix.copy(We.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ee===!0&&P.cameras.push(We)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ce=f.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<ve.length;Ce++){let et=ve[Ce].camera;if(et){let ct=m[et];ct||(ct=new dr,m[et]=ct);let We=f.getCameraImage(et);ct.sourceTexture=We}}}}for(let ve=0;ve<w.length;ve++){let Ee=S[ve],ge=w[ve];Ee!==null&&ge!==void 0&&ge.update(Ee,ce,c||a)}he&&he(X,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),x=null}let De=new rd;De.setAnimationLoop(ue),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},xx=new Ye,md=new Ae;md.set(-1,0,0,0,1,0,0,0,1);function vx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,A,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),A=v.envMap,T=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(md),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,e,t,n){let s={},r={};function a(v,A){let T=A.program;n.uniformBlockBinding(v,T,s[v.id])}function o(v,A){let T=s[v.id];T===void 0&&(x(v),T=l(v),s[v.id]=T,v.addEventListener("dispose",g));let w=A.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let A=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],T=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,p=T.length;S<p;S++){let b=T[S];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],S,L,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,T,w){if(u(v,A,T,w)===!0){let S=v.__offset,p=v.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let R=p[L],C=_(R,!0);f(R,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,A,T){typeof v=="number"||typeof v=="boolean"?A[T]=v:v.isMatrix3?(A[T]=v.elements[0],A[T+1]=v.elements[1],A[T+2]=v.elements[2],A[T+3]=0,A[T+4]=v.elements[3],A[T+5]=v.elements[4],A[T+6]=v.elements[5],A[T+7]=0,A[T+8]=v.elements[6],A[T+9]=v.elements[7],A[T+10]=v.elements[8],A[T+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-T),T):v.toArray(A,T)}function u(v,A,T,w){let S=v.value,p=A+"_"+T;if(Array.isArray(S)){w[p]===void 0&&(w[p]=[]);let b=w[p],L=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(L=!0);return L}return d(S,w,p)}function d(v,A,T){if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:ArrayBuffer.isView(v)?A[T]=v.slice():A[T]=v.clone(),!0;{let w=A[T];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return A[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function x(v){let A=v.uniforms,T=0,w=16;for(let p=0,b=A.length;p<b;p++){let L=Array.isArray(A[p])?A[p]:[A[p]];for(let R=0,C=L.length;R<C;R++){let O=L[R],P=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(A[p])||Array.isArray(O.value),G=T;for(let B=0,Z=P.length;B<Z;B++){let W=P[B],Q=_(W,F),he=T%w,ue=he%Q.boundary,De=he+ue;T+=ue,De!==0&&w-De<Q.storage&&(T+=w-De),B===0&&(G=T),T+=Q.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((T-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let S=T%w;return S>0&&(T+=w-S),v.__size=T,v.__cache={},this}function _(v,A){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(v){let A=v.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Mx(){return jn===null&&(jn=new ar(_x,16,16,Ii,Gt),jn.name="DFG_LUT",jn.minFilter=qt,jn.magFilter=qt,jn.wrapS=kn,jn.wrapT=kn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Jo=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=d,g=new Set([ho,co,lo]),m=new Set([Zt,In,Ls,Ki,ro,ao]),v=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,p=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,O=null,P=null,F=null,G=null;this._outputColorSpace=tn;let K=0,B=0,Z=null,W=-1,Q=null,he=new tt,ue=new tt,De=null,X=new Oe(0),ce=0,ve=t.width,Ee=t.height,ge=1,Fe=null,vt=null,Ce=new tt(0,0,ve,Ee),et=new tt(0,0,ve,Ee),ct=!1,We=new Mi,Ct=new Oa,mt=!1,hn=!1,ht=new Ye,Mn=new D,It=new tt,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function dn(){return Z===null?ge:1}let U=n;function fn(M,N){return t.getContext(M,N)}let ut,dt,re,Mt,Ie,Ue,E,y,z,$,j,ie,ae,Y,J,se,ye,I,q,ee,ne,de,fe;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){let N="webgl2";if(U=fn(N,M),U===null)throw fn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(M){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Le("WebGLRenderer: "+M.message),M}function Pe(){ut=new Lg(U),ut.init(),ne=new px(U,ut),dt=new Mg(U,ut,e,ne),re=new dx(U,ut),dt.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),P=U.createFramebuffer(),F=U.createFramebuffer(),G=U.createFramebuffer(),Mt=new Ug(U),Ie=new Q0,Ue=new fx(U,ut,re,Ie,dt,ne,Mt),E=new Pg(R),y=new Df(U),de=new yg(U,y),z=new Ng(U,y,Mt,de),$=new Fg(U,z,y,de,Mt),I=new Og(U,dt,Ue),J=new Sg(Ie),j=new j0(R,E,ut,dt,de,J),ie=new vx(R,Ie),ae=new ex,Y=new ax(ut),ye=new vg(R,E,re,$,x,l),se=new ux(R,$,dt),fe=new yx(U,Mt,dt,re),q=new _g(U,ut,Mt),ee=new Dg(U,ut,Mt),Mt.programs=j.programs,R.capabilities=dt,R.extensions=ut,R.properties=Ie,R.renderLists=ae,R.shadowMap=se,R.state=re,R.info=Mt}_!==Zt&&(L=new zg(_,t.width,t.height,o,s,r));let te=new Oc(R,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ut.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ut.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(M){M===void 0||M===ge||(ge=M,this.setSize(ve,Ee,!1))},this.getSize=function(M){return M.set(ve,Ee)},this.setSize=function(M,N,V=!0){if(te.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=M,Ee=N,t.width=Math.floor(M*ge),t.height=Math.floor(N*ge),V===!0&&(t.style.width=M+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(ve*ge,Ee*ge).floor()},this.setDrawingBufferSize=function(M,N,V){ve=M,Ee=N,ge=V,t.width=Math.floor(M*V),t.height=Math.floor(N*V),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(_===Zt){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(he)},this.getViewport=function(M){return M.copy(Ce)},this.setViewport=function(M,N,V,k){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,N,V,k),re.viewport(he.copy(Ce).multiplyScalar(dn()).round())},this.getScissor=function(M){return M.copy(et)},this.setScissor=function(M,N,V,k){M.isVector4?et.set(M.x,M.y,M.z,M.w):et.set(M,N,V,k),re.scissor(ue.copy(et).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(M){re.setScissorTest(ct=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){vt=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,V=!0){let k=0;if(M){let H=!1;if(Z!==null){let oe=Z.texture.format;H=g.has(oe)}if(H){let oe=Z.texture.type,_e=m.has(oe),le=ye.getClearColor(),xe=ye.getClearAlpha(),Te=le.r,Ne=le.g,Xe=le.b;_e?(v[0]=Te,v[1]=Ne,v[2]=Xe,v[3]=xe,U.clearBufferuiv(U.COLOR,0,v)):(A[0]=Te,A[1]=Ne,A[2]=Xe,A[3]=xe,U.clearBufferiv(U.COLOR,0,A))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),L!==null&&L.dispose(),ye.dispose(),ae.dispose(),Y.dispose(),Ue.dispose(),Ie.dispose(),E.dispose(),$.dispose(),z.dispose(),de.dispose(),fe.dispose(),j.dispose(),te.dispose(),te.removeEventListener("sessionstart",ah),te.removeEventListener("sessionend",oh),Oi.stop()};function Be(M){M.preventDefault(),yc("WebGLRenderer: Context Lost."),C=!0}function be(){yc("WebGLRenderer: Context Restored."),C=!1;let M=Mt.autoReset,N=se.enabled,V=se.autoUpdate,k=se.needsUpdate,H=se.type;Pe(),Mt.autoReset=M,se.enabled=N,se.autoUpdate=V,se.needsUpdate=k,se.type=H}function pe(M){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){let N=M.target;N.removeEventListener("dispose",ze),yt(N)}function yt(M){Sn(M),Ie.remove(M)}function Sn(M){let N=Ie.get(M).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,V,k,H,oe){N===null&&(N=Qt);let _e=H.isMesh&&H.matrixWorld.determinantAffine()<0,le=Vd(M,N,V,k,H);re.setMaterial(k,_e);let xe=V.index,Te=1;if(k.wireframe===!0){if(xe=z.getWireframeAttribute(V),xe===void 0)return;Te=2}let Ne=V.drawRange,Xe=V.attributes.position,Se=Ne.start*Te,Ge=(Ne.start+Ne.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ge=Math.min(Ge,(oe.start+oe.count)*Te)),xe!==null?(Se=Math.max(Se,0),Ge=Math.min(Ge,xe.count)):Xe!=null&&(Se=Math.max(Se,0),Ge=Math.min(Ge,Xe.count));let gt=Ge-Se;if(gt<0||gt===1/0)return;de.setup(H,k,le,V,xe);let it,nt=q;if(xe!==null&&(it=y.get(xe),nt=ee,nt.setIndex(it)),H.isMesh)k.wireframe===!0?(re.setLineWidth(k.wireframeLinewidth*dn()),nt.setMode(U.LINES)):nt.setMode(U.TRIANGLES);else if(H.isLine){let Dt=k.linewidth;Dt===void 0&&(Dt=1),re.setLineWidth(Dt*dn()),H.isLineSegments?nt.setMode(U.LINES):H.isLineLoop?nt.setMode(U.LINE_LOOP):nt.setMode(U.LINE_STRIP)}else H.isPoints?nt.setMode(U.POINTS):H.isSprite&&nt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))nt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dt=H._multiDrawStarts,Me=H._multiDrawCounts,Xt=H._multiDrawCount,je=xe?y.get(xe).bytesPerElement:1,Fi=Ie.get(k).currentProgram.getUniforms();for(let Ut=0;Ut<Xt;Ut++)Fi.setValue(U,"_gl_DrawID",Ut),nt.render(Dt[Ut]/je,Me[Ut])}else if(H.isInstancedMesh)nt.renderInstances(Se,gt,H.count);else if(V.isInstancedBufferGeometry){let Dt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Me=Math.min(V.instanceCount,Dt);nt.renderInstances(Se,gt,Me)}else nt.render(Se,gt)};function rh(M,N,V,k){O!==null&&M.isNodeMaterial&&O.setObject(k,M),mt===!0&&J.setState(M,V,!1),M.transparent===!0&&M.side===Ht&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,Ws(M,N,k),M.side=Ai,M.needsUpdate=!0,Ws(M,N,k),M.side=Ht):Ws(M,N,k)}this.compile=function(M,N,V=null){V===null&&(V=M),O!==null&&O.renderStart(M,N,V),S=Y.get(V),S.init(N),b.push(S),V.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),M!==V&&M.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),hn=this.localClippingEnabled,mt=J.init(this.clippingPlanes,hn),mt===!0&&J.setGlobalState(this.clippingPlanes,N),O!==null&&se.render(S.state.shadowsArray,V,N);let k=new Set;return M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let le=oe[_e];rh(le,V,N,H),k.add(le)}else rh(oe,V,N,H),k.add(oe)}),S=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(M,N,V=null){let k=this.compile(M,N,V);return new Promise(H=>{function oe(){if(k.forEach(function(_e){let xe=Ie.get(_e).currentProgram;(xe===void 0||xe.isReady())&&k.delete(_e)}),k.size===0){H(M);return}setTimeout(oe,10)}ut.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let cl=null;function Hd(M){cl&&cl(M)}function ah(){Oi.stop()}function oh(){Oi.start()}let Oi=new rd;Oi.setAnimationLoop(Hd),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(M){cl=M,te.setAnimationLoop(M),M===null?Oi.stop():Oi.start()},te.addEventListener("sessionstart",ah),te.addEventListener("sessionend",oh),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;O!==null&&O.renderStart(M,N);let V=te.enabled===!0&&te.isPresenting===!0,k=L!==null&&(Z===null||V)&&L.begin(R,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,Z),S=Y.get(M,b.length),S.init(N),S.state.textureUnits=Ue.getTextureUnits(),b.push(S),ht.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ct.setFromArrayCamera(N):We.setFromProjectionMatrix(ht,mn,N.reversedDepth),hn=this.localClippingEnabled,mt=J.init(this.clippingPlanes,hn),w=ae.get(M,p.length),w.init(),p.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let _e=R.xr.getDepthSensingMesh();_e!==null&&hl(_e,N,-1/0,R.sortObjects)}hl(M,N,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Fe,vt),un=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,un&&ye.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),mt===!0&&J.beginShadows();let H=S.state.shadowsArray;if(se.render(H,M,N),mt===!0&&J.endShadows(),(k&&L.hasRenderPass())===!1){let _e=w.opaque,le=w.transmissive;if(S.setupLights(),N.isArrayCamera){let xe=N.cameras;if(le.length>0)for(let Te=0,Ne=xe.length;Te<Ne;Te++){let Xe=xe[Te];ch(_e,le,M,Xe)}un&&ye.render(M);for(let Te=0,Ne=xe.length;Te<Ne;Te++){let Xe=xe[Te];lh(w,M,Xe,Xe.viewport)}}else le.length>0&&ch(_e,le,M,N),un&&ye.render(M),lh(w,M,N)}Z!==null&&B===0&&(Ue.updateMultisampleRenderTarget(Z),Ue.updateRenderTargetMipmap(Z)),k&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),de.resetDefaultState(),W=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Ue.setTextureUnits(S.state.textureUnits),mt===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,O!==null&&O.renderEnd()};function hl(M,N,V,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let _e=N.isArrayCamera?Ct:We;if(!M.frustumCulled||M.intersectsFrustum(_e)){k&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ht);let le=$.update(M),xe=M.material;xe.visible&&w.push(M,le,xe,V,It.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let _e=N.isArrayCamera?Ct:We;if(!M.frustumCulled||M.intersectsFrustum(_e)){let le=$.update(M),xe=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),It.copy(le.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(ht)),Array.isArray(xe)){let Te=le.groups;for(let Ne=0,Xe=Te.length;Ne<Xe;Ne++){let Se=Te[Ne],Ge=xe[Se.materialIndex];Ge&&Ge.visible&&w.push(M,le,Ge,V,It.z,Se,N)}}else xe.visible&&w.push(M,le,xe,V,It.z,null,N)}}}let oe=M.children;for(let _e=0,le=oe.length;_e<le;_e++)hl(oe[_e],N,V,k)}function lh(M,N,V,k){let{opaque:H,transmissive:oe,transparent:_e}=M;S.setupLightsView(V),mt===!0&&J.setGlobalState(R.clippingPlanes,V),k&&re.viewport(he.copy(k)),H.length>0&&Gr(H,N,V),oe.length>0&&Gr(oe,N,V),_e.length>0&&Gr(_e,N,V),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ch(M,N,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Se=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new At(1,1,{generateMipmaps:!0,type:Se?Gt:Zt,minFilter:Yi,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let oe=S.state.transmissionRenderTarget[k.id],_e=k.viewport||he;oe.setSize(_e.z*R.transmissionResolutionScale,_e.w*R.transmissionResolutionScale);let le=R.getRenderTarget(),xe=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(X),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),un&&ye.render(V);let Ne=R.toneMapping;R.toneMapping=Jn;let Xe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),mt===!0&&J.setGlobalState(R.clippingPlanes,k),Gr(M,V,k),Ue.updateMultisampleRenderTarget(oe),Ue.updateRenderTargetMipmap(oe),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ge=0,gt=N.length;Ge<gt;Ge++){let it=N[Ge],{object:nt,geometry:Dt,material:Me,group:Xt}=it;if(Me.side===Ht&&nt.layers.test(k.layers)){let je=Me.side;Me.side=Yt,Me.needsUpdate=!0,hh(nt,V,k,Dt,Me,Xt),Me.side=je,Me.needsUpdate=!0,Se=!0}}Se===!0&&(Ue.updateMultisampleRenderTarget(oe),Ue.updateRenderTargetMipmap(oe))}R.setRenderTarget(le,xe,Te),R.setClearColor(X,ce),Xe!==void 0&&(k.viewport=Xe),R.toneMapping=Ne}function Gr(M,N,V){let k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,oe=M.length;H<oe;H++){let _e=M[H],{object:le,geometry:xe,group:Te}=_e,Ne=_e.material;Ne.allowOverride===!0&&k!==null&&(Ne=k),le.layers.test(V.layers)&&hh(le,N,V,xe,Ne,Te)}}function hh(M,N,V,k,H,oe){O!==null&&H.isNodeMaterial&&O.setObject(M,H),M.onBeforeRender(R,N,V,k,H,oe),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,N,V,k,M,oe),H.transparent===!0&&H.side===Ht&&H.forceSinglePass===!1?(H.side=Yt,H.needsUpdate=!0,R.renderBufferDirect(V,N,k,H,M,oe),H.side=Ai,H.needsUpdate=!0,R.renderBufferDirect(V,N,k,H,M,oe),H.side=Ht):R.renderBufferDirect(V,N,k,H,M,oe),M.onAfterRender(R,N,V,k,H,oe)}function uh(M){let N=0;for(let V of M)V.texture!==null&&N++;return N}function Ws(M,N,V){N.isScene!==!0&&(N=Qt);let k=Ie.get(M),H=S.state.lights,oe=S.state.shadowsArray,_e=H.state.version,le=j.getParameters(M,H.state,oe,N,V,S.state.lightProbeGridArray),xe=j.getProgramCacheKey(le),Te=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=E.get(M.envMap||k.environment,Ne),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Te===void 0&&(M.addEventListener("dispose",ze),Te=new Map,k.programs=Te,k.programVariants=new Map);let Xe=Te.get(xe);if(Xe!==void 0){if(k.currentProgram===Xe&&k.lightsStateVersion===_e)return fh(M,le),Xe}else le.uniforms=j.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,V,le),M.onBeforeCompile(le,R),Xe=j.acquireProgram(le,xe),Te.set(xe,Xe),k.uniforms=le.uniforms;let Se=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=J.uniform),fh(M,le),k.needsLights=Xd(M),k.lightsStateVersion=_e,k.needsLights&&(Se.ambientLightColor.value=H.state.ambient,Se.sunLights.value=H.state.sun,Se.sunLightShadows.value=H.state.sunShadow,Se.directionalLights.value=H.state.directional,Se.directionalLightShadows.value=H.state.directionalShadow,Se.spotLights.value=H.state.spot,Se.spotLightShadows.value=H.state.spotShadow,Se.rectAreaLights.value=H.state.rectArea,Se.ltc_1.value=H.state.rectAreaLTC1,Se.ltc_2.value=H.state.rectAreaLTC2,Se.pointLights.value=H.state.point,Se.pointLightShadows.value=H.state.pointShadow,Se.hemisphereLights.value=H.state.hemi,Se.sunShadowMatrix.value=H.state.sunShadowMatrix,Se.sunShadowCascade.value=H.state.sunShadowCascade,Se.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Se.spotLightMatrix.value=H.state.spotLightMatrix,Se.spotLightMap.value=H.state.spotLightMap,Se.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=uh(S.state.lightProbeGridArray),k.currentProgram=Xe,k.uniformsList=null,Xe}function Gd(M,N,V,k,H){let oe=Ie.get(M),_e=oe.currentProgram.id+","+k+","+H,le=oe.programVariants.get(_e);return le===void 0?(le=Ws(M,N,V),oe.programVariants.set(_e,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=k,oe.toneMapping=H),le}function dh(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Ns.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function fh(M,N){let V=Ie.get(M);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Vd(M,N,V,k,H){N.isScene!==!0&&(N=Qt),Ue.resetTextureUnits();let oe=N.fog,_e=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,le=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qe.workingColorSpace,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Te=E.get(k.envMap||_e,xe),Ne=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xe=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!V.morphAttributes.position,Ge=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color,it=Jn;k.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(it=R.toneMapping);let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Dt=nt!==void 0?nt.length:0,Me=Ie.get(k),Xt=S.state.lights;if(mt===!0&&(hn===!0||M!==Q)){let at=M===Q&&k.id===W;J.setState(k,M,at)}let je=!1,Fi=!1;k.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Xt.state.version||H.isBatchedMesh&&Me.batching===!1||!H.isBatchedMesh&&Me.batching===!0||H.isBatchedMesh&&Me.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Me.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Me.instancing===!1||!H.isInstancedMesh&&Me.instancing===!0||H.isSkinnedMesh&&Me.skinning===!1||!H.isSkinnedMesh&&Me.skinning===!0||H.isInstancedMesh&&Me.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Me.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Me.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Me.instancingMorph===!1&&H.morphTexture!==null||Me.envMap!==Te||k.fog===!0&&Me.fog!==oe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Ne||Me.vertexTangents!==Xe||Me.morphTargets!==Se||Me.morphNormals!==Ge||Me.morphColors!==gt||Me.morphTargetsCount!==Dt||Me.numLightProbeGrids!==uh(S.state.lightProbeGridArray)?je=!0:(Me.outputColorSpace!==le||Me.toneMapping!==it)&&(Fi=!0):(je=!0,Me.__version=k.version);let Ut=Me.currentProgram;(je===!0||Fi===!0)&&(Ut=Fi===!0?Gd(k,N,H,le,it):Ws(k,N,H),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Ut,Me));let Vr=!1,mi=!1,Bi=!1,Ke=Ut.getUniforms(),Et=Me.uniforms;if(re.useProgram(Ut.program)&&(Vr=!0,mi=!0,Bi=!0),k.id!==W&&(W=k.id,mi=!0),Vr||Q!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ke.setValue(U,"projectionMatrix",M.projectionMatrix),Ke.setValue(U,"viewMatrix",M.matrixWorldInverse);let St=Ke.map.cameraPosition;St!==void 0&&St.setValue(U,Mn.setFromMatrixPosition(M.matrixWorld)),dt.logarithmicDepthBuffer&&Ke.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ke.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,mi=!0,Bi=!0)}if(Me.needsLights&&(Xt.state.sunShadowMap.length>0&&Ke.setValue(U,"sunShadowMap",Xt.state.sunShadowMap,Ue),Xt.state.directionalShadowMap.length>0&&Ke.setValue(U,"directionalShadowMap",Xt.state.directionalShadowMap,Ue),Xt.state.spotShadowMap.length>0&&Ke.setValue(U,"spotShadowMap",Xt.state.spotShadowMap,Ue),Xt.state.pointShadowMap.length>0&&Ke.setValue(U,"pointShadowMap",Xt.state.pointShadowMap,Ue)),H.isSkinnedMesh){Ke.setOptional(U,H,"bindMatrix"),Ke.setOptional(U,H,"bindMatrixInverse");let at=H.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Ke.setValue(U,"boneTexture",at.boneTexture,Ue))}H.isBatchedMesh&&(Ke.setOptional(U,H,"batchingTexture"),Ke.setValue(U,"batchingTexture",H._matricesTexture,Ue),Ke.setOptional(U,H,"batchingIdTexture"),Ke.setValue(U,"batchingIdTexture",H._indirectTexture,Ue),Ke.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Ke.setValue(U,"batchingColorTexture",H._colorsTexture,Ue));let bn=V.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&I.update(H,V,Ut),(mi||Me.receiveShadow!==H.receiveShadow)&&(Me.receiveShadow=H.receiveShadow,Ke.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Et.envMapIntensity.value=N.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=Mx()),mi){if(Ke.setValue(U,"toneMappingExposure",R.toneMappingExposure),Me.needsLights&&Wd(Et,Bi),oe&&k.fog===!0&&ie.refreshFogUniforms(Et,oe),ie.refreshMaterialUniforms(Et,k,ge,Ee,S.state.transmissionRenderTarget[M.id]),Me.needsLights&&Me.numLightProbeGrids>0){let at=T,St=0;for(let Fn of S.state.lightProbeGridArray)Fn.texture!==null&&(at.textures[St]=Fn.texture,at.min[St]=Fn.boundingBox.min,at.max[St]=Fn.boundingBox.max,at.resolution[St]=Fn.resolution,at.intensity[St]=Fn.intensity,St++);for(let Fn in at)at[Fn].length=St;Et.probesSH.value=at.textures,Et.probesMin.value=at.min,Et.probesMax.value=at.max,Et.probesResolution.value=at.resolution,Et.probesIntensity.value=at.intensity}Ns.upload(U,dh(Me),Et,Ue)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ns.upload(U,dh(Me),Et,Ue),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ke.setValue(U,"center",H.center),Ke.setValue(U,"modelViewMatrix",H.modelViewMatrix),Ke.setValue(U,"normalMatrix",H.normalMatrix),Ke.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let at=k.uniformsGroups;for(let St=0,Fn=at.length;St<Fn;St++){let mh=at[St];fe.update(mh,Ut),fe.bind(mh,Ut)}}return Ut}function Wd(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Xd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,N,V){let k=Ie.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ie.get(M.texture).__webglTexture=N,Ie.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let V=Ie.get(M);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,V=0){Z=M,K=N,B=V;let k=null,H=!1,oe=!1;if(M){let le=Ie.get(M);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(U.FRAMEBUFFER,le.__webglFramebuffer),he.copy(M.viewport),ue.copy(M.scissor),De=M.scissorTest,re.viewport(he),re.scissor(ue),re.setScissorTest(De),W=-1;return}else if(le.__webglFramebuffer===void 0)Ue.setupRenderTarget(M);else if(le.__hasExternalTextures)Ue.rebindTextures(M,Ie.get(M.texture).__webglTexture,Ie.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ne=M.depthTexture;if(le.__boundDepthTexture!==Ne){if(Ne!==null&&Ie.has(Ne)&&(M.width!==Ne.image.width||M.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(M)}}let xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(oe=!0);let Te=Ie.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?k=Te[N][V]:k=Te[N],H=!0):M.samples>0&&Ue.useMultisampledRTT(M)===!1?k=Ie.get(M).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[V]:k=Te,he.copy(M.viewport),ue.copy(M.scissor),De=M.scissorTest}else he.copy(Ce).multiplyScalar(ge).round(),ue.copy(et).multiplyScalar(ge).round(),De=ct;if(V!==0&&(k=P),re.bindFramebuffer(U.FRAMEBUFFER,k)&&re.drawBuffers(M,k),re.viewport(he),re.scissor(ue),re.setScissorTest(De),H){let le=Ie.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,V)}else if(oe){let le=N;for(let xe=0;xe<M.textures.length;xe++){let Te=Ie.get(M.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,Te.__webglTexture,V,le)}}else if(M!==null&&V!==0){let le=Ie.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,le.__webglTexture,V)}W=-1};function ph(M){let N=Ie.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=dt.textureFormatReadable(M.format),N.__typeReadable=dt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,V,k,H,oe,_e,le=0){if(!(M&&M.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),Array.isArray(xe)&&(xe=xe[0]),xe){let Te=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,xe);try{let Ne=M.textures[le],Xe=Ne.format,Se=Ne.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+le);let Ge=ph(Ne);if(Ge.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&V>=0&&V<=M.height-H&&U.readPixels(N,V,k,H,ne.convert(Xe),ne.convert(Se),oe)}finally{re.bindFramebuffer(U.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(M,N,V,k,H,oe,_e,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),Array.isArray(xe)&&(xe=xe[0]),xe)if(N>=0&&N<=M.width-k&&V>=0&&V<=M.height-H){let Te=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,xe);let Ne=M.textures[le],Xe=Ne.format,Se=Ne.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+le);let Ge=ph(Ne);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(N,V,k,H,ne.convert(Xe),ne.convert(Se),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(U.READ_FRAMEBUFFER,Te);let it=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lu(U,it,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(gt),U.deleteSync(it),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,V=0){let k=Math.pow(2,-V),H=Math.floor(M.image.width*k),oe=Math.floor(M.image.height*k),_e=N!==null?N.x:0,le=N!==null?N.y:0;Ue.setTexture2D(M,0),re.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,_e,le,H,oe),re.unbindTexture()},this.copyTextureToTexture=function(M,N,V=null,k=null,H=0,oe=0){let _e,le,xe,Te,Ne,Xe,Se,Ge,gt,it=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(V!==null)_e=V.max.x-V.min.x,le=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Ne=V.min.y,Xe=V.isBox3?V.min.z:0;else{let Ke=Math.pow(2,-H);_e=Math.floor(M.width*Ke),le=Math.floor(M.height*Ke),M.isDataArrayTexture?xe=it.depth:M.isData3DTexture?xe=Math.floor(it.depth*Ke):xe=1,Te=0,Ne=0,Xe=0}k!==null?(Se=k.x,Ge=k.y,gt=k.z):(Se=0,Ge=0,gt=0);let nt=ne.convert(N.format),Dt=ne.convert(N.type),Me;N.isData3DTexture?(Ue.setTexture3D(N,0),Me=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ue.setTexture2DArray(N,0),Me=U.TEXTURE_2D_ARRAY):(Ue.setTexture2D(N,0),Me=U.TEXTURE_2D),re.activeTexture(U.TEXTURE0),re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),re.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Xt=re.getParameter(U.UNPACK_ROW_LENGTH),je=re.getParameter(U.UNPACK_IMAGE_HEIGHT),Fi=re.getParameter(U.UNPACK_SKIP_PIXELS),Ut=re.getParameter(U.UNPACK_SKIP_ROWS),Vr=re.getParameter(U.UNPACK_SKIP_IMAGES);re.pixelStorei(U.UNPACK_ROW_LENGTH,it.width),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,it.height),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),re.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);let mi=M.isDataArrayTexture||M.isData3DTexture,Bi=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let Ke=Ie.get(M),Et=Ie.get(N),bn=Ie.get(Ke.__renderTarget),at=Ie.get(Et.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let St=0;St<xe;St++)mi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(M).__webglTexture,H,Xe+St),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,oe,gt+St)),U.blitFramebuffer(Te,Ne,Te+_e,Ne+le,Se,Ge,Se+_e,Ge+le,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Ie.has(M)){let Ke=Ie.get(M),Et=Ie.get(N);re.bindFramebuffer(U.READ_FRAMEBUFFER,F),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let bn=0;bn<xe;bn++)mi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,H,Xe+bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,H),Bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,oe,gt+bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,oe),H!==0?U.blitFramebuffer(Te,Ne,Te+_e,Ne+le,Se,Ge,Se+_e,Ge+le,U.COLOR_BUFFER_BIT,U.NEAREST):Bi?U.copyTexSubImage3D(Me,oe,Se,Ge,gt+bn,Te,Ne,_e,le):U.copyTexSubImage2D(Me,oe,Se,Ge,Te,Ne,_e,le);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Bi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Me,oe,Se,Ge,gt,_e,le,xe,nt,Dt,it.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Me,oe,Se,Ge,gt,it.width,it.height,xe,nt,it.data):U.texSubImage3D(Me,oe,Se,Ge,gt,_e,le,xe,nt,Dt,it):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,Se,Ge,_e,le,nt,Dt,it.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,Se,Ge,it.width,it.height,nt,it.data):U.texSubImage2D(U.TEXTURE_2D,oe,Se,Ge,_e,le,nt,Dt,it);re.pixelStorei(U.UNPACK_ROW_LENGTH,Xt),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Fi),re.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Vr),oe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Me),re.unbindTexture()},this.initRenderTarget=function(M){Ie.get(M).__webglFramebuffer===void 0&&Ue.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ue.setTextureCube(M,0):M.isData3DTexture?Ue.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ue.setTexture2DArray(M,0):Ue.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){K=0,B=0,Z=null,re.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var zc=Math.PI*2,Bc=7,$n=()=>(Bc=Bc*16807%2147483647,Bc/2147483647);function Os(i,e=!1){let t=i[0].length,n=i.flat(2),s=[];for(let a=1;a<i.length;a++)for(let o=0;o<t-(e?0:1);o++){let[l,c]=[(a-1)*t+o,(a-1)*t+(o+1)%t];s.push(l,l+t,c,c,l+t,c+t)}let r=new xt;return r.setAttribute("position",new Je(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function gn(i,e,t=e,n,s=8){let r=new fr(i.map(h=>new D(...h))),a=i.length*10,{normals:o,binormals:l}=r.computeFrenetFrames(a),c=[];for(let h=0;h<=a;h++){let f=r.getPointAt(h/a),u=e+(t-e)*h/a;c.push(Array.from({length:s},(d,x)=>{let _=x/s*zc;return f.clone().addScaledVector(o[h],Math.cos(_)*u).addScaledVector(l[h],Math.sin(_)*u).toArray()}))}return new Ve(Os(c,!0),n)}function gd(){let i=new zt,e=(C,O=.85)=>{let P=new Kn({color:C,roughness:O,side:Ht});return P.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(modelMatrix*vec4(position,1.)).xyz;vAt=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;float h1(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float n1(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float gr=n1(vAt*vec3(38.,38.,2.6))*.6+n1(vAt*vec3(9.,9.,1.))*.4;diffuseColor.rgb*=.5+gr*.95;`)},P},t=e(7030055),n=e(10122308),s=e(2890770,.6),r=e(12098147,1),a=9.6;for(let C of[-1,1]){let O=[],P=[],F=[];for(let B=0;B<=60;B++){let Z=B/60*2-1,W=Z*a,he=.04+.44*Math.max(0,1-Math.abs(Z)**3.4)**.62,ue=.72+.95*Math.max(0,Math.abs(Z)-.42)**1.9*(Z<0?2.35:1.8),De=-.62+1.02*Math.max(0,Math.abs(Z)-.6)**1.7*2.6,X=[];for(let ce=0;ce<=14;ce++){let ve=ce/14*2-1,Ee=De+(ue-De)*Math.abs(ve)**1.7;X.push([C*1.9+Math.sign(ve)*he*Math.abs(ve)**.62,Ee,W])}O.push(X),P.push(X.map(([ce,ve])=>[C*1.9+(ce-C*1.9)*.82,ve-.04,W])),F.push(X)}i.add(new Ve(Os(O),s),new Ve(Os(P),t));for(let B of[0,14])i.add(gn(F.filter((Z,W)=>W%6===0).map(Z=>Z[B]),.045,.045,n,6));let[G]=F;i.add(gn([[C*1.9,G[0][1]-.35,-a+.35],[C*1.9,G[0][1]+.12,-a-.02],[C*1.9,G[0][1]+.62,-a-.2],[C*1.9,G[0][1]+.98,-a-.06]],.12,.045,s));let K=F.at(-1);i.add(gn([[C*1.9,K[0][1]-.2,a-.3],[C*1.9,K[0][1]+.5,a+.1],[C*1.9,K[0][1]+1.1,a]],.11,.04,s))}for(let C of[-5.2,-3.4,-1.6,.2,2,3.8,5.6]){i.add(gn([[-2.55,.86,C],[-1.9,.84,C],[0,.95,C],[1.9,.84,C],[2.55,.86,C]],.075,.07,t));for(let O of[-1.9,1.9])for(let P of[-.42,.42])for(let F=0;F<3;F++){let G=new Ve(new mr(.095,.017,5,12),r);G.position.set(O+P+F*.034,.86,C),G.rotation.y=Math.PI/2,i.add(G)}}for(let C=0;C<15;C++){let O=new Ve(new hi(.17,.04,9.3+$n()*.5,1,1,14),C%3?t:n);O.position.set(-1.32+C*.189,1.05+$n()*.012,.4+($n()-.5)*.3),O.rotation.z=($n()-.5)*.03,i.add(O)}for(let C of[-1.5,1.5]){i.add(gn([[C,1.62,-4.2],[C,1.64,0],[C,1.62,5]],.038,.034,n));for(let O of[-4,-2.2,-.4,1.4,3.2,4.9])i.add(gn([[C,.95,O],[C,1.66,O]],.035,.03,t))}let o=new zt;o.position.set(0,1.05,-2.3),i.add(o),o.add(gn([[0,0,0],[0,3,.03],[0,6.1,0]],.1,.06,n,10));let l=new zt;o.add(l);let c=C=>[-.1-1.15*Math.sin(C*1.9)*C-.3*C,.2+7.5*C],h=C=>[.3*C+3.9*C**1.22,.2+5.5*C-1*C*C*(1-C)*2],f=[];for(let C=0;C<=36;C++){let O=C/36,[P,F]=[c(O),h(O)],G=[];for(let K=0;K<=22;K++){let B=K/22,Z=1-.36*Math.sin(Math.PI*B)*O**2.2,W=(P[0]+(F[0]-P[0])*B)*(.35+.65*Z),Q=.2+(P[1]+(F[1]-P[1])*B-.2)*Z;G.push([W,Q,-Math.sin(Math.PI*B)*.85*Math.sin(Math.PI*Math.min(1,O*.86+.06))])}f.push(G)}let u=new Kn({color:11042636,roughness:.95,side:Ht});u.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 w=vAt.xy*17.;float over=step(.5,fract((floor(w.x)+floor(w.y))*.5));float seam=smoothstep(.06,.0,abs(fract(vAt.x*1.35+vAt.y*.12)-.5));
      diffuseColor.rgb*=(.72+.25*over)*(1.-.45*seam)*(.86+.2*sin(vAt.y*3.1+vAt.x*2.));`)},l.add(new Ve(Os(f),u));let d=(C,O=0)=>Array.from({length:9},(P,F)=>[...C(F/8),O]);l.add(gn(d(c),.065,.03,n),gn(d(h),.06,.028,n)),l.rotation.y=.5;let x=(C,O,P=.1)=>gn([C,[(C[0]+O[0])/2,(C[1]+O[1])/2-P,(C[2]+O[2])/2],O],.012,.012,r,4);i.add(x([0,7,-2.3],[1.9,1.7,-8.6]),x([0,7,-2.3],[-1.9,1.7,-8.6]),x([0,6.9,-2.3],[2.3,.9,2.2]),x([0,6.9,-2.3],[-2.3,.9,2.2]));let _=new zt;_.position.set(-.25,1.1,-.7);let g=new Ve(new hi(.62,.17,.62),s);g.position.y=.06,_.add(g);let m=new or(new pr(.05,0),new Es({color:16777215}),46),v=new Ye;for(let C=0;C<46;C++){let[O,P]=[$n()*zc,Math.sqrt($n())*.2];v.makeRotationFromEuler(new Cn($n()*6,$n()*6,0)).setPosition(Math.cos(O)*P,.17+$n()*.05-P*.12,Math.sin(O)*P),m.setMatrixAt(C,v);let F=$n()**3;m.setColorAt(C,new Oe(.16+F*2.2,.018+F*.5,.004+F*.06))}_.add(m);let A=new Mr(16738852,3,13,1.7);A.position.y=.55,_.add(A),i.add(_);let T=new Kn({color:5912098,roughness:.7}),w=new Kn({color:9071176,roughness:1}),S=new Kn({color:788486,roughness:.7}),p=(C,O,P,{lean:F=.1,tall:G=1,bun:K=!1}={})=>{let B=new zt,Z=[[0,0],[.3,.02],[.34,.12],[.29,.24],[.215,.38],[.225,.52],[.235,.6],[.17,.68],[.07,.72],[.055,.78]].map(([ue,De])=>new we(ue,De)),W=new Ve(new ws(Z,22),w);W.scale.set(1,1,.74);let Q=new Ve(new bi(.105,18,14),T);Q.scale.set(.88,1.14,.98),Q.position.set(0,.89,-.025);let he=new Ve(new bi(.117,18,14,0,zc,0,1.75),S);if(he.scale.set(.95,1.12,1.05),he.position.set(0,.905,.012),he.rotation.x=.42,B.add(W,Q,he),K){let ue=new Ve(new bi(.052,12,10),S);ue.position.set(0,1.03,.05),B.add(ue)}else{let ue=new Ve(new Si(.07,.16,4,10),S);ue.position.set(0,.79,.07),B.add(ue)}for(let ue of[-1,1]){let De=new Ve(new Si(.075,.3,4,10),T);De.position.set(ue*.19,.12,-.26),De.rotation.set(.5,ue*.9,1.35);let X=new Ve(new Si(.045,.3,4,10),T);X.position.set(ue*.255,.4,-.1),X.rotation.set(.55,0,ue*.18),B.add(De,X)}return B.position.set(C,1.08,O),B.rotation.set(-F,P,0,"YXZ"),B.scale.setScalar(G),i.add(B),B},b=[p(-1,-.2,-2,{bun:!0}),p(.62,-1.25,1,{tall:.94}),p(1.02,-3.4,.1,{lean:-.06,tall:1.04,bun:!0}),p(-.85,-1.75,-2.6,{tall:.8})];for(let[C,O,P]of[[.75,1,.2],[-.95,1.7,.05]]){let F=new Ve(new Si(.2,1.1,6,16),w);F.rotation.set(Math.PI/2,0,P),F.scale.set(1.1,1,.62),F.position.set(C,1.17,O),i.add(F)}for(let[C,O,P]of[[1.12,.05,.2],[1.2,-.42,.16],[-1.2,.75,.19],[1.1,2.3,.21]]){let F=new Ve(new ws([[0,0],[.8,.12],[1,.62],[.78,1.15],[.3,1.5],[.22,1.85],[.27,1.95],[0,1.96]].map(([G,K])=>new we(G*P,K*P)),18),n);F.position.set(C,1.08,O),i.add(F)}let L=new zt;L.position.set(.62,1.62,4.1),L.add(gn([[0,1,-1.35],[0,0,0],[0,-1.7,2.3]],.05,.045,n,10));let R=gn([[-.13,1,-1.35],[.13,1,-1.35]],.036,.036,n);return L.add(R),i.add(L),{boat:i,sail:l,paddle:L,ember:A,coals:m,crew:b}}function xd(){let i=new zt,e=new Kn({color:16777215,roughness:.7,side:Ht,emissive:10520696}),t=s=>{let r=Os([0,.35,.7,1].map(a=>[[s*a*.42,.02*Math.sin(a*3),-.045+a*a*.1],[s*a*.42,0,.055+a*a*.09-a*.02]]));return new Ve(r,e)},n=[0,1].map(s=>{let r=new zt,a=new Ve(new bi(.06,12,8),e);a.scale.set(.62,.62,2.2);let o=[-1,1].map(t),l=new Ve(Os([[[-.02,0,.1],[.02,0,.1]],[[-.05,0,.24],[.05,0,.24]]]),e);return r.add(a,l,...o),r.scale.setScalar(1.5-s*.15),i.add(r),{bird:r,wings:o,off:s}});return{flock:i,birds:n}}var Pi={mirfak:33,capella:5,polaris:50,alcyone:146,arcturus:2,dubhe:34},vd=[[.97205444,.21513298,.09395726],[-.21513461,.97653079,-.01023262],[-.09395353,-.01026679,.99552364]],yd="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oqKioqKioqKioqKioqKjo6Ojo6Ojo6OjpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSlpaWlpaWlpaWlpaWlpaWlpqampqampqampqampqampqampqampqampqenp6enp6enp6enp6enp6enp6ioqKioqKioqKioqKioqKioqampqampqampqampqampqamqqqqqqqqqqqqqqqqqqqqqqqurq6urq6urq6urq6usrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKytra2tra2tra2tra2tra2tra2tra2tra2tra2tra2trq6urq6urq6urq6urq6urq6urq6urq6vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr7CwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKys7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsPDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDxMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExMTExcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8jIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycnJycrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzM3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/P0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NTU1NXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dna2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tra2tvb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29vb29zc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t7e3t/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5eXl5ebm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ufn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6enp6erq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+zs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7e3t7e3t7e3t7e3t7e3t7e3t7e3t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";var xn=Math.PI/180,Gc=Uint8Array.from(atob(yd),i=>i.charCodeAt(0)),kc=new Int16Array(Gc.buffer,0,7723*3),Sx=Gc.subarray(7723*6,7723*7),bx=Gc.subarray(7723*7,7723*8),Vc=new Ae().set(...vd.flat()),Qo=new Float32Array(7723*3),$o=new Float32Array(7723*3);{let i=Vc.clone().transpose(),e=new D;for(let t=0;t<7723;t++)e.set(kc[t*3],kc[t*3+1],kc[t*3+2]).normalize(),e.toArray($o,t*3),e.applyMatrix3(i).toArray(Qo,t*3)}var Wc=(i,e=0)=>new D().fromArray($o,i*3).lerp(new D().fromArray(Qo,i*3),e).normalize();function el(i,e,t){let[n,s,r,a]=[Math.sin(e*xn),Math.cos(e*xn),Math.sin(t*15*xn),Math.cos(t*15*xn)];return i.set(-r,a,0,a*s,r*s,n,a*n,r*n,-s)}function Xc(i){let e=[1,0,0,0,1,0,0,0,1];st.old.value.elements=Vc.elements.map((t,n)=>t+(e[n]-t)*i)}var st={sky:{value:new Ae},old:{value:Vc.clone()},milky:{value:null},time:{value:0},dawn:{value:0},sunward:{value:new D(1,.02,.25).normalize()},cloud:{value:0},island:{value:0},way:{value:270*xn},heave:{value:new tt}},Hc=`
#define PI 3.14159265
uniform mat3 sky,old;uniform sampler2D milky;uniform float time,dawn,cloud,island,way;uniform vec3 sunward;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
// Clouds lie on a ceiling, so they get small and dense towards the horizon.
float veil(vec3 d){float up=max(d.y,.0);vec2 p=d.xz/(up+.12);float n=fbm(p*.9+vec2(time*.02,time*.011));
 float low=smoothstep(.42,.72,fbm(normalize(d.xz+1e-5)*4.4+vec2(3.,up*24.)))*smoothstep(.16,.015,up)*.55;
 return clamp(max(smoothstep(.62-.75*cloud,.98-.62*cloud,n+.2*cloud),low*(1.-.4*dawn)),0.,1.);}`,_d=`
vec3 galaxy(vec3 d){vec3 e=(d*sky)*old;float ra=atan(e.y,e.x),de=asin(clamp(e.z,-1.,1.));vec2 uv=vec2(.5-ra/(2.*PI),.5+de/PI);
 vec3 c=textureGrad(milky,uv,vec2(min(.0006/max(cos(de),.01),.05),0.),vec2(0.,.0006+.004*smoothstep(1.2,1.5,abs(de)))).rgb;return c*c;}
vec3 heaven(vec3 d){float up=max(d.y,0.);float s=max(dot(d,sunward),0.);
 vec3 night=mix(vec3(.0068,.0165,.03),vec3(.0014,.003,.0085),pow(up,.38));
 night+=vec3(.004,.011,.009)*exp(-up*9.);
 vec3 c=night+galaxy(d)*vec3(.17,.175,.2)*(1.-exp(-up*7.))*(1.-dawn);
 vec3 high=mix(vec3(.03,.08,.2),vec3(.16,.33,.62),dawn),edge=mix(vec3(.5,.14,.05),vec3(1.5,.72,.36),dawn);
 float ring=exp(-up*mix(9.,4.2,s));
 vec3 day=mix(high,mix(vec3(.36,.2,.32),edge,pow(.5+.5*dot(normalize(d.xz+1e-5),normalize(sunward.xz)),1.8)),ring);
 day+=vec3(1.6,.8,.35)*pow(s,24.)*.6;
 c=mix(c,day,dawn*dawn*.92);
 float v=veil(d);vec3 dark=mix(vec3(.0035,.0055,.009),mix(vec3(.2,.19,.27),vec3(1.5,.62,.4),pow(.5+.5*dot(d,sunward),2.)*exp(-up*2.)),dawn*dawn);
 return mix(c,dark,v*.94);}
// The long back of a volcano, higher than anything a sailor knows.
float ridge(float a){float x=a/.36;float h=exp(-x*x*1.5)*.92+.1*exp(-pow((x+1.35)/.5,2.));h*=1.-.16*exp(-pow((x-.12)/.16,2.));
 h+=.03*(fbm(vec2(a*34.,1.))-.5)*smoothstep(0.,.4,h);return h*.205;}`,Md=()=>new ui(2,2);function Sd(i){let e=new At(1280,400,{type:Gt,depthBuffer:!1});e.texture.wrapS=_i;let t=new Wi,n=new Ve(Md(),new Rt({uniforms:st,depthTest:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;${Hc}${_d}void main(){float a=u.x*2.*PI,h=u.y*PI*.5;vec3 d=vec3(sin(a)*cos(h),sin(h),-cos(a)*cos(h));gl_FragColor=vec4(heaven(d),1.);}`}));n.frustumCulled=!1,t.add(n);let s={...st,mirror:{value:e.texture},inverse:{value:new Ye},eye:{value:new D},bow:{value:0},speed:{value:0},sum:{value:0},swell:{value:0},ember:{value:1}},r=new Ve(Md(),new Rt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"uniform mat4 inverse;varying vec3 ray;void main(){vec4 p=inverse*vec4(position.xy,1.,1.);ray=p.xyz/p.w;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 eye;uniform sampler2D mirror;uniform float bow,speed,sum,swell,ember;${Hc}${_d}
vec3 reflected(vec3 d){float a=atan(d.x,-d.z)/(2.*PI);float h=asin(clamp(abs(d.y),0.,1.))/(PI*.5);return textureLod(mirror,vec2(a,h),1.).rgb;}
// Waves: long swell from the east, and the wind on top of it.
vec2 wave(vec2 p,vec2 dir,float k,float speedy,float sharp){float x=dot(p,dir)*k-time*speedy;float s=sin(x);return dir*k*cos(x)*exp((s-1.)*sharp);}
vec2 slope(vec2 p,float dist){vec2 g=vec2(0.);
 g+=wave(p,vec2(-.985,.17),.11,.82,.6)*.75*(1.+swell);g+=wave(p,vec2(-.6,-.8),.17,.98,.7)*.34;
 float f=exp(-dist*.004);
 g+=wave(p+1.7*sin(p.yx*.21),vec2(-.9,.44),.62,1.9,1.)*.17*f;g+=wave(p+1.3*sin(p.yx*.33+2.),vec2(-.74,-.67),.93,2.4,1.)*.12*f;
 f=exp(-dist*.018);if(f<.02)return g;vec2 q=p*1.15+vec2(time*.8,time*.25);float e=.12;
 float n=fbm(q),nx=fbm(q+vec2(e,0.)),ny=fbm(q+vec2(0.,e));g+=vec2(nx-n,ny-n)/e*.3*f;return g;}
void main(){vec3 d=normalize(ray);vec3 c;float horizon=-.0004;
 if(d.y>horizon){c=heaven(vec3(d.x,max(d.y,0.),d.z));
  if(island>0.){float a=atan(d.x,-d.z)-way;a=atan(sin(a),cos(a));float h=ridge(a)*island,y=d.y+.004*(1.-island);
   // Three ridges, one behind the other. The first sun reaches the summit before anything else.
   float fade=dawn*dawn;vec3 haze=mix(vec3(.01,.02,.034),vec3(.42,.25,.36),fade);
   for(int i=0;i<3;i++){float k=float(i);
    float hill=i==0?h:(i==1?h*.62+island*.021*(fbm(vec2(a*17.,4.))-.42):island*(.006+.03*fbm(vec2(a*13.,9.)))*exp(-a*a*9.));
    float land=smoothstep(hill+.0008,hill-.0008,y)*step(.0004,hill);if(land<=0.)continue;
    float depth=hill-y;float slope=fbm(vec2(a*(34.+k*14.)+depth*26.*sign(a-.03),depth*30.+k*7.));float cut=fbm(vec2(a*150.-depth*60.,depth*50.));
    float sunny=smoothstep(.4,.62,slope*.75+cut*.25)*smoothstep(.03,.12,y)*(1.-k*.4);
    vec3 shade=mix(vec3(.17,.12,.26),vec3(.035,.05,.07),k*.5)*(.7+.6*slope);
    vec3 body=mix(vec3(.004,.006,.012),shade+vec3(1.02,.31,.14)*sunny,fade);
    body=mix(body,haze,(.16-.05*k)+.4*exp(-y*55.));c=mix(c,body,land);}
   // Clouds gather over land long before it can be seen.
   float bank=smoothstep(.4,.8,fbm(vec2(a*9.+time*.004,y*46.))+.24*exp(-pow((y-.083)/.016,2.)))*exp(-pow(a/.42,2.))*exp(-pow((y-.085)/.02,2.))*island;
   c=mix(c,mix(vec3(.012,.016,.024),vec3(1.35,.72,.5)*(.55+.7*smoothstep(.03,.075,y)),dawn*dawn),bank*.85);}
 }else{
  float t=eye.y/max(-d.y,.0005);vec2 p=eye.xz+d.xz*t;
  float near=exp(-t*.01);
  // The canoe stays where it is. The sea goes past under it.
  vec2 course=vec2(sin(bow),-cos(bow));vec2 q=p+course*sum;
  vec2 g=slope(q,t);g*=mix(.24,1.,near);
  vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 r=reflect(d,n);r.y=abs(r.y)+.004;r=normalize(r);
  float facing=max(dot(-d,n),0.);float f=.02+.98*pow(1.-facing,5.);
  vec3 deep=mix(vec3(.0012,.0045,.008),vec3(.02,.075,.1),dawn*dawn);
  c=mix(deep,reflected(r)*mix(1.25,.9,dawn),clamp(f*1.15,0.,1.));
  if(dawn>.01){float g2=pow(max(dot(r,sunward),0.),90.);c+=vec3(1.9,.9,.4)*g2*dawn;}
  // Small living lights wake wherever the hulls cut the water.
  vec2 k=vec2(dot(p,vec2(-course.y,course.x)),dot(p,course));float hull=min(abs(k.x-1.9),abs(k.x+1.9));
  float along=smoothstep(10.5,6.,k.y)*smoothstep(-60.,6.,k.y);float open=.2+max(0.,8.-k.y)*.05;
  float trail=exp(-pow(max(hull-.42,0.)/open,1.2))*along;
  if(trail>.004){float foam=pow(fbm(vec2(k.x*2.2,(k.y+sum)*.7)+.4*sin(vec2(k.y+sum,k.x)*1.3)),2.2);float spark=smoothstep(.93,1.,noise(vec2(k.x*13.,(k.y+sum)*13.)))*2.2;
  c+=vec3(.05,.62,.72)*trail*(foam*1.7+spark*foam*2.)*(.08+speed)*(1.-dawn*.85);
  c+=vec3(.55,.62,.66)*trail*foam*dawn*dawn*speed*1.2;
  c+=vec3(1.,.36,.08)*ember*.1*exp(-abs(k.x)*.7)*exp(-pow((k.y-1.)/4.,2.))*foam;}
  float crest=smoothstep(.55,1.25,length(g))*near*.5;if(crest>.004)c+=vec3(.03,.32,.4)*crest*smoothstep(.6,.9,fbm(q*2.3))*(1.-dawn)*(.6+swell);
  if(t>500.)c=mix(c,heaven(normalize(vec3(d.x,.004,d.z))),smoothstep(500.,2600.,t)*.75);
 }
 gl_FragColor=vec4(c,1.);}`}));r.frustumCulled=!1,r.renderOrder=-10;let a=new xt;a.setAttribute("position",new wt($o,3)),a.setAttribute("now",new wt(Qo,3));let o=new Float32Array(7723*4),l=new Oe;for(let w=0;w<7723;w++){let[S,p]=[Sx[w]/30-1.5,bx[w]/100-.4];p<.3?l.setRGB(.62,.77,1).lerp(new Oe(1,1,1),Math.max(0,(p+.3)/.6)):l.setRGB(1,1,1).lerp(new Oe(1,.56,.26),Math.min(1,(p-.3)/1.3)),o.set([l.r,l.g,l.b,S],w*4)}a.setAttribute("look",new wt(o,4));let c={...st,scale:{value:1},century:{value:0},chosen:{value:-1},glow:{value:0},dim:{value:1}},h=w=>new cr(a,new Rt({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!w,blending:Ri,vertexShader:`attribute vec4 look;attribute vec3 now;uniform float scale,century,chosen,glow,dim;varying vec4 hue;varying float big;${Hc}
void main(){vec3 d=sky*normalize(mix(position,now,century));float up=d.y;
 float flux=pow(10.,-.4*(look.w-1.));
 float air=1.-exp(-max(up,0.)*8.);
 float twinkle=1.+(.55*exp(-max(up,0.)*5.)+.12)*sin(time*(5.+hash(position.xy)*7.)+hash(position.yz)*40.);
 float mine=float(gl_VertexID)==chosen?glow:0.;
 float shine=flux*air*twinkle*(1.-dawn)*(1.-.985*veil(d));
 shine*=smoothstep(1.,.0,dawn*1.3);
 shine=shine*dim+mine*2.4*smoothstep(-.005,.03,up);
 big=clamp(1.7+2.6*pow(flux,.42),1.8,9.)*(1.+mine*1.2);
 hue=vec4(look.rgb,clamp(shine*(3.6/(big*big))*5.,0.,7.)*smoothstep(-.002,.006,up));
 ${w?"float a=atan(d.x,-d.z)/(2.*PI);if(a<0.)a+=1.;gl_Position=vec4(a*2.-1.,asin(clamp(up,-1.,1.))/(PI*.5)*2.-1.,0.,1.);gl_PointSize=3.5+big*.45;hue.a*=.9;if(up<0.)gl_Position.x=9.;":"vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*d,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;gl_PointSize=big*scale*2.2;if(up<-.002)gl_Position.x=9e9;"}}`,fragmentShader:`varying vec4 hue;varying float big;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float core=exp(-r*9.);float halo=exp(-r*2.6)*.09*smoothstep(3.,7.,big);
 float ray=smoothstep(5.,8.5,big)*.22*(exp(-abs(p.x)*22.-abs(p.y)*3.)+exp(-abs(p.y)*22.-abs(p.x)*3.));gl_FragColor=vec4(mix(hue.rgb,vec3(1.),core*.5)*(core+(halo+ray)*(1.-r))*hue.a,1.);}`})),f=h(!1);f.frustumCulled=!1,f.renderOrder=-9;let u=h(!0);u.frustumCulled=!1,t.add(u);let d=2100,x=30,_=new br,g=[];for(let w=0;w<x;w++)for(let[S,p]of[[w,-1],[w+1,-1],[w,1],[w,1],[w+1,-1],[w+1,1]])g.push(S/x,p,0);_.setAttribute("position",new Je(g,3)),_.setAttribute("star",new li($o.slice(0,d*3),3)),_.setAttribute("now",new li(Qo.slice(0,d*3),3)),_.setAttribute("look",new li(o.slice(0,d*4),4)),_.instanceCount=d;let m={...c,grown:{value:0},shown:{value:0},pixel:{value:new we}},v=new Ve(_,new Rt({uniforms:m,transparent:!0,depthWrite:!1,side:Ht,blending:Ri,vertexShader:`attribute vec3 star,now;attribute vec4 look;uniform float grown,century,shown,scale;uniform vec2 pixel;varying vec4 hue;varying float side;uniform mat3 sky;
vec4 at(float t){vec3 s=normalize(mix(star,now,century));float a=t*grown;s.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*s.xy;vec3 d=sky*s;hue.a=smoothstep(-.002,.05,d.y);return projectionMatrix*vec4(mat3(viewMatrix)*d,1.);}
void main(){float t=position.x;vec4 b=at(t+.034),p=at(t);float up=hue.a;
 float flux=pow(10.,-.4*(look.w-1.));vec2 way=(b.xy/b.w-p.xy/p.w)*pixel;way=normalize(way+1e-6);float wide=clamp(.55+.8*pow(flux,.4),.6,2.6)*scale;
 p.xy+=vec2(-way.y,way.x)*position.y*wide/pixel*2.*p.w;side=position.y;
 hue=vec4(look.rgb*look.rgb,up*shown*clamp(pow(flux,.62)*.62,.03,2.6)*(1.-.75*t));if(p.w<.05||b.w<.05)p=vec4(9e9);gl_Position=p.xyww;gl_Position.z=p.w*.99998;}`,fragmentShader:"varying vec4 hue;varying float side;void main(){gl_FragColor=vec4(hue.rgb*hue.a*(1.-side*side),1.);}"}));v.frustumCulled=!1,v.renderOrder=-8;let A=new di,T=!0;return{parts:[r,f,v],uniforms:s,stars:c,trails:m,reflect(){(T=!T)||(i.setRenderTarget(e),i.clear(),i.render(t,A),i.setRenderTarget(null))}}}var nl=i=>440*2**((i-69)/12),Ze,Bs,Fr,bd,qc,Td,Ed=[],Fs=!1,Nn=(i,e)=>{let t=Ze.createGain();return t.gain.value=i,e&&t.connect(e),t};function Tx(){Ze=new AudioContext;let i=Ze.createDynamicsCompressor();i.connect(Ze.destination),Bs=Nn(.9,i);let e=Ze.sampleRate*5,t=Ze.createBuffer(2,e,Ze.sampleRate),n=Ze.createBuffer(2,e,Ze.sampleRate);for(let a of[0,1]){let[o,l]=[t.getChannelData(a),n.getChannelData(a)],c=0;for(let h=0;h<e;h++){let f=Math.random()*2-1;c=(c+f*.03)/1.03,o[h]=c*3*.6+f*.12,l[h]=f*(1-h/e)**3}for(let h=0;h<4e3;h++)o[e-4e3+h]=o[e-4e3+h]*(1-h/4e3)+o[h]*(h/4e3)}let s=Ze.createConvolver();s.buffer=n,s.connect(Nn(.55,Bs)),Fr=Nn(1,s);let r=(a,o,l,c)=>{let h=Ze.createBufferSource();h.buffer=t,h.loop=!0;let f=Ze.createBiquadFilter();f.type=a,f.frequency.value=o,f.Q.value=l;let u=Nn(c,Bs);return h.connect(f).connect(u),h.start(0,Math.random()*4),{loud:u.gain,filter:f}};bd=r("lowpass",320,.4,.3),qc=r("bandpass",1300,.5,.05),Td=r("bandpass",520,1.6,.04),Ed=[38,45,50,53,57,60,64].map((a,o)=>{let l=Nn(0,Fr);l.connect(Nn(.35,Bs));let c=Ze.createBiquadFilter();c.type="bandpass",c.frequency.value=340+o*90,c.Q.value=.8,c.connect(l);for(let h of[-7,0,6]){let f=Ze.createOscillator();f.type="sawtooth",f.frequency.value=nl(a),f.detune.value=h+Math.random()*3,f.connect(c),f.start()}return l.gain})}var tl=()=>Ze?.state==="running",ti={wake(){Ze||Tx(),Fs||Ze.resume()},toggle(){return Fs=!Fs,Ze&&(Fs?Ze.suspend():Ze.resume()),!Fs},sail({speed:i,right:e,heave:t,voices:n}){if(!tl())return;let s=Ze.currentTime;bd.loud.setTargetAtTime(.24+.1*t,s,.2),qc.loud.setTargetAtTime(.012+i*(.05+.045*Math.max(0,t)),s,.15),qc.filter.frequency.setTargetAtTime(900+700*i+300*t,s,.2),Td.loud.setTargetAtTime(.03+.035*(1-e),s,.5),Ed.forEach((r,a)=>r.setTargetAtTime(a<n?(.012+.03*e)*(a<2?1:.62):0,s,1.4))},creak(){if(!tl())return;let i=Ze.currentTime,e=Ze.createOscillator();e.type="sawtooth";let t=70+Math.random()*60;e.frequency.setValueAtTime(t,i),e.frequency.linearRampToValueAtTime(t*1.5,i+.35);let n=Ze.createBiquadFilter();n.type="bandpass",n.frequency.value=700+Math.random()*500,n.Q.value=7;let s=Nn(0);s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(.05,i+.08),s.gain.exponentialRampToValueAtTime(1e-4,i+.42),e.connect(n).connect(s).connect(Bs),s.connect(Fr),e.start(i),e.stop(i+.45)},star(i,e=.05){if(!tl())return;let t=Ze.currentTime;for(let[n,s,r]of[[1,1,5],[2.003,.4,3.4],[3.01,.12,1.8]]){let a=Ze.createOscillator();a.frequency.value=nl(i)*n;let o=Nn(0,Fr);o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(e*s,t+.04),o.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(o),a.start(t),a.stop(t+r)}},shell(){if(!tl())return;let i=Ze.currentTime,e=Nn(0,Fr);e.connect(Nn(.5,Bs)),e.gain.setValueAtTime(0,i),e.gain.linearRampToValueAtTime(.11,i+.7),e.gain.setValueAtTime(.11,i+3.2),e.gain.linearRampToValueAtTime(0,i+4.6);let t=Ze.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(260,i),t.frequency.linearRampToValueAtTime(900,i+1),t.frequency.linearRampToValueAtTime(300,i+4.5),t.connect(e);for(let[n,s]of[[1,1],[2,.5],[3,.3]]){let r=Ze.createOscillator();r.type="triangle",r.frequency.setValueAtTime(nl(50)*n*.94,i),r.frequency.linearRampToValueAtTime(nl(50)*n,i+.6),r.connect(Nn(s,t)),r.start(i),r.stop(i+4.7)}}};document.addEventListener("visibilitychange",()=>Ze&&!Fs&&void(document.hidden?Ze.suspend():Ze.resume()));var Yc={en:{rise:"Hold the bow under the rising star.",next:"When it stands too high, another rises from the same place.",cloud:"No stars. Keep the swell coming from the right.",north:"At home nobody has ever seen this star.",climb:"It climbs with every night you sail.",up:"Look up.",zenith:"Makali\u02BBi, right above the mast.",under:"Your island lies under these stars.",west:"Then turn west, and stay under them.",bird:"In the morning this bird comes from land.",island:"You sat still. The island came.",today:"A thousand years later the stars have moved.",name:"Now it is H\u014Dk\u016Ble\u02BBa that stands above the islands.",again:"And a canoe of that name sails by them.",soundOn:"sound on",soundOff:"sound off",help:"A canoe at night. Left and right steer, up and down raise and lower your eyes."},de:{rise:"Halt den Bug unter den Stern, der aufgeht.",next:"Steht er zu hoch, kommt der n\xE4chste an derselben Stelle.",cloud:"Keine Sterne. Lass die D\xFCnung immer von rechts kommen.",north:"Diesen Stern hat zu Hause noch nie jemand gesehen.",climb:"Er steigt mit jeder Nacht, die du f\xE4hrst.",up:"Schau nach oben.",zenith:"Makali\u02BBi, genau \xFCber dem Mast.",under:"Unter diesen Sternen liegt deine Insel.",west:"Dann nach Westen, und immer unter ihnen bleiben.",bird:"Am Morgen kommt dieser Vogel vom Land.",island:"Du bist sitzen geblieben. Die Insel ist gekommen.",today:"Tausend Jahre sp\xE4ter sind die Sterne gewandert.",name:"Jetzt steht H\u014Dk\u016Ble\u02BBa \xFCber den Inseln.",again:"Und ein Kanu, das so hei\xDFt, f\xE4hrt nach ihnen.",soundOn:"Ton an",soundOff:"Ton aus",help:"Ein Kanu bei Nacht. Links und rechts steuern, hoch und runter heben und senken den Blick."}},Zi=Yc.en;function Kc(i){let e=i.map(t=>t.toLowerCase().split("-")[0]).find(t=>t in Yc)??"en";Zi=Yc[e],document.documentElement.lang=e}var es=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rn=(i,e,t)=>i+(e-i)*t,Lt=i=>(i=es(i),i*i*(3-2*i)),zs=(i,e)=>1-Math.exp(-i/e),jc=(i,e)=>((i-e+180)%360+360)%360-180,ks=matchMedia("(prefers-reduced-motion: reduce)").matches,Hr=document.querySelector("p"),Hs=document.querySelector("#sea"),Ld=document.querySelector("#sound");globalThis.ascent?globalThis.ascent.onLanguages(i=>(Kc(i),ih())):Kc(navigator.languages);var pi=new Jo({canvas:document.querySelector("canvas"),powerPreference:"high-performance"});pi.autoClear=!1;var Vs=new Wi,lt=new Bt(60,1,.08,400),Nt=Sd(pi);Vs.add(...Nt.parts);var{boat:ji,sail:Ex,paddle:wx,ember:Ax,coals:Rx}=gd();Vs.add(ji);var{flock:Nd,birds:Cx}=xd();Vs.add(Nd);var Qc=new vr(8363984,662050,.1),$c=new Sr(16752736,0);Vs.add(Qc,$c);var Ui=new lr(new xt,new Rt({uniforms:{shown:{value:0}},transparent:!0,depthWrite:!1,blending:Ri,vertexShader:"attribute float t;varying float v;void main(){v=t;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99997;}",fragmentShader:"uniform float shown;varying float v;void main(){gl_FragColor=vec4(vec3(1.,.72,.4)*shown*(.12+.5*v*v),1.);}"}));Ui.geometry.setAttribute("position",new wt(new Float32Array(123),3));Ui.geometry.setAttribute("t",new wt(Float32Array.from({length:41},(i,e)=>e/40),1));Ui.frustumCulled=!1;Ui.renderOrder=-7;Vs.add(Ui);var rl=new At(4,4,{type:Gt,samples:4}),Qi=[0,1,2,3].map(()=>new At(4,4,{type:Gt,depthBuffer:!1})),eh=new Ve(new ui(2,2));eh.frustumCulled=!1;var Ix=new di,wd=(i,e)=>{eh.material=i,pi.setRenderTarget(e),pi.render(eh,Ix)},Dd=(i,e)=>new Rt({uniforms:i,fragmentShader:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}"}),Jc=Dd({from:{value:null},by:{value:new we}},"varying vec2 u;uniform sampler2D from;uniform vec2 by;void main(){vec3 c=vec3(0.);float n=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/9.);c+=min(texture2D(from,u+by*float(i)).rgb,vec3(5.))*w;n+=w;}gl_FragColor=vec4(c/n,1.);}"),Li=Dd({from:{value:null},near:{value:null},wide:{value:null},time:{value:0},light:{value:1},dark:{value:1},wideness:{value:1}},`varying vec2 u;uniform sampler2D from,near,wide;uniform float time,light,dark,wideness;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec3 c=texture2D(from,u).rgb+texture2D(near,u).rgb*.12+texture2D(wide,u).rgb*.16;vec2 d=(u-.5)*vec2(min(wideness,1.4),1.);c*=1.-dot(d,d)*.75;c=film(c*light)*(1.-dark);
  c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031)));float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.02,1.);}`),$i=Math.min(devicePixelRatio||1,1.6);function ol(){pi.setPixelRatio($i),pi.setSize(innerWidth,innerHeight,!1);let[i,e]=[Math.round(innerWidth*$i),Math.round(innerHeight*$i)];rl.setSize(i,e),Qi.forEach((t,n)=>t.setSize(Math.max(1,i>>(n<2?2:4)),Math.max(1,e>>(n<2?2:4)))),lt.aspect=innerWidth/innerHeight,lt.fov=lt.aspect<.8?74:lt.aspect>1.9?50:58,Nt.stars.scale.value=es(Math.min(i,e)/800,.8,2.2),Nt.trails.pixel.value.set(i,e),Li.uniforms.wideness.value=lt.aspect}addEventListener("resize",ol);ol();st.milky.value=await new Promise(i=>new xr().load("milkyway.webp",i,void 0,()=>i(new Pt)));st.milky.value.colorSpace=Ln;st.milky.value.wrapS=_i;var Qe=0,_n=12,yn=12,ts=0,ln=5,Wt=-17.5,ft=21.42,zr=.25,Ud=0,on=0,kr=0,vn=-1,rt=0,Dn=0,an=-1,al=0,Od=1,Fd=1,Jt,Kt=0,Un,Gs=new Set;function jt(i,e=6){Gs.has(i)||(Gs.add(i),Un=i,Kt=Qe+e,Hr.textContent=Zi[i],Hr.classList.add("shown"))}var Zc=(i,e,t)=>Gs.has(i)&&Qe>Kt+e&&t(),cn=[{name:"rise",begin(){Wt=-17.5,ft=21.52,_n=yn=14},step(i){return Jt=42,an=ft<23.2?Pi.mirfak:Pi.capella,ft+=i*rn(.012,.062,on),Wt+=i*.03*on,rt>2.2&&jt("rise",60),Un==="rise"&&Dn>2.5&&(Kt=Math.min(Kt,Qe)),an===Pi.capella&&ft>23.42&&jt("next",8),ft>24.75&&rt>20}},{name:"cloud",begin(){Wt=-4,ft=23.4,Jt=void 0},step(i){return Jt=10,an=-1,st.cloud.value=Lt(rt/4)*(1-Lt((Dn-10)/4)),rt>1.2&&jt("cloud",40),Un==="cloud"&&Dn>6&&(Kt=Math.min(Kt,Qe)),ft+=i*.012,Dn<10&&(yn+=Math.sin(Qe*.31)*i*3.4),Dn>14}},{name:"north",begin(){Wt=7,ft=23.7,st.cloud.value=0},step(i){return Jt=0,an=Pi.polaris,Wt=Math.min(20.7,Wt+i*.62*on),ft+=i*.045,rt>1.5&&jt("north",8),rt>11&&jt("climb",8),Wt>20.6&&rt>21}},{name:"zenith",begin(){Wt=20.7,ft=2.18,this.seen=0},step(i){Jt=void 0,an=Pi.alcyone,rt>.8&&jt("up",30);let e=ts>62;return e&&(this.seen+=i,Un==="up"&&(Kt=Math.min(Kt,Qe))),ft+=(2.852-ft)*zs(i,e?3:14),this.seen>3.2&&jt("zenith",6),Zc("zenith",1,()=>jt("under",6.5)),this.seen>0&&!e&&this.seen<9&&(ln=Math.max(ln,70)),Gs.has("under")&&Qe>Kt+.5}},{name:"west",begin(){Wt=20.7,ft=2.86,ln=6},step(i){return Jt=270,an=-1,rt>1.6&&jt("west",40),Un==="west"&&Dn>2&&(Kt=Math.min(Kt,Qe)),ft+=i*.62*Lt(Dn/4)*(ks?.7:1),ft>7.2}},{name:"dawn",begin(){Wt=20.7,ft=7.2,Math.abs(jc(_n,270))>60&&(_n=yn=250),ln=6},step(i){return Jt=270,an=-1,ft+=i*.02,st.dawn.value=.8*Lt(rt/19),rt>5&&jt("bird",7),st.island.value=Lt((Dn-6)/13),st.island.value>.25&&!this.isBlown&&(this.isBlown=!0,ti.shell()),st.island.value>.93&&jt("island",9),Gs.has("island")&&Qe>Kt+3}},{name:"today",begin(){Wt=19.9,ft=13.9,st.island.value=0,st.dawn.value=0,_n=yn=lt.aspect<.8?4:12,ts=ln=82,Nt.stars.century.value=0,this.isDone=this.isLowered=!1,this.seen=9},step(i){return Jt=void 0,an=rt>9&&rt<19?Pi.arcturus:-1,Nt.stars.century.value=Lt((rt-2.5)/9),Xc(Nt.stars.century.value),rt>1.5&&jt("today",7.5),Zc("today",1.2,()=>jt("name",7)),Zc("name",1.2,()=>jt("again",8)),rt>18&&!this.isLowered&&(this.isLowered=!0,ln=lt.aspect<.8?27:19),Nt.trails.shown.value=Lt((rt-18)/5),Nt.trails.grown.value=Lt((rt-19)/26)*1.15,ft+=i*(.02+.17*Lt((rt-17)/4)*(1-Lt((rt-42)/5))),rt>43&&!this.isDone&&(this.isDone=!0,globalThis.ascent?.finished().catch(console.warn)),!1}}],Ni=0,il=0;function ll(i){vn=i,rt=Dn=0,kr=0,Ni=0,Hr.classList.remove("shown"),Un=void 0,Gs.clear(),i!==1&&(st.cloud.value=0),i!==5&&(st.dawn.value=st.island.value=0),Nt.trails.shown.value=Nt.trails.grown.value=Nt.stars.century.value=0,Xc(0),cn[i].isBlown=!1,cn[i].begin(),i>0&&globalThis.ascent?.bookmark(cn[i].name).catch(console.warn)}ll(0);globalThis.ascent?.onSpot(i=>{let e=cn.findIndex(({name:t})=>t===i);e>=0&&ll(e)});var On;Hs.onpointerdown=i=>{On||i.button>0||(ti.wake(),Hs.setPointerCapture(i.pointerId),On={id:i.pointerId,x:i.clientX,y:i.clientY})};Hs.onpointermove=i=>{if(On?.id!==i.pointerId)return;let e=lt.fov/innerHeight,[t,n]=[i.clientX-On.x,i.clientY-On.y];Object.assign(On,{x:i.clientX,y:i.clientY}),yn-=t*e,ln=es(ln+n*e*1.15,0,88),kr=0};Hs.onpointercancel=()=>On=void 0;Hs.onpointerup=i=>{ti.wake(),On?.id===i.pointerId&&(On=void 0)};var Di=new Set;addEventListener("keydown",i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),ti.wake(),Di.add(i.key))});addEventListener("keyup",i=>Di.delete(i.key));addEventListener("blur",()=>Di.clear());var Bd=!0;Ld.onclick=()=>{ti.wake(),Bd=ti.toggle(),ih()};function ih(){Ld.textContent=Bd?Zi.soundOff:Zi.soundOn,Hs.setAttribute("aria-label",Zi.help),Un&&(Hr.textContent=Zi[Un])}ih();var Ad=new Ae,Rd=4,Cd=!1;function zd(i){Qe+=i,rt+=i,kr+=i,Di.size&&(yn+=((Di.has("ArrowRight")?1:0)-(Di.has("ArrowLeft")?1:0))*i*26,ln=es(ln+((Di.has("ArrowUp")?1:0)-(Di.has("ArrowDown")?1:0))*i*34,0,88),kr=0),kr>8&&!On&&(Jt!==void 0&&(yn-=es(jc(yn,Jt),-1,1)*i*11),cn[vn].name==="zenith"&&(ln=Math.min(86,ln+i*17))),_n+=(yn-_n)*zs(i,.42),ts+=(ln-ts)*zs(i,vn===cn.length-1&&!On?2.2:.4);let e=Jt===void 0?0:Math.abs(jc(_n,Jt));on+=((Jt===void 0?.8:1-Lt((e-5)/13))-on)*zs(i,.7),on>.75&&(Dn+=i);let t=Jt!==void 0&&on>.8;if(t&&!Cd&&ti.star([62,57,69,74,65,62,62][vn]),Cd=t,zr+=(.18+.82*on-zr)*zs(i,1.6),Ud+=zr*i*4.4,!Ni&&cn[vn].step(i)&&(Ni=1e-6),Ni&&(Ni+=i/1.7,Un&&Ni<.1&&(Kt=Math.min(Kt,Qe)),Ni>=1)){let n=[_n,yn];ll(vn+1),["dawn","today"].includes(cn[vn].name)||([_n,yn]=n),il=1}il=Math.max(0,il-i/1.9),Fd=Math.max(Lt(Ni),Lt(il),1-Lt(Qe/2.4)),al+=((an>=0?.55+.45*on:0)-al)*zs(i,.8),an>=0&&(Nt.stars.chosen.value=an),Nt.stars.glow.value=al*(.86+(ks?0:.14*Math.sin(Qe*3))),Od=Math.min(7,vn+1+Math.round(on)),Un&&Qe>Kt&&(Hr.classList.remove("shown"),Un=void 0),Qe>Rd&&(Rd=Qe+3+Math.random()*6,ti.creak())}var Id=new D,sl=new D;function th(){let i=ks?.25:1;st.time.value=Qe,el(Ad,Wt,ft),st.sky.value.copy(Ad);let e=st.cloud.value,t=st.dawn.value,n=_n*xn,s=Math.sin(Qe*.82)*(1+e*.7),r=Math.sin(Qe*.82-.9)*(1+e*.7),a=Math.sin(n-.17+Math.PI/2),o=i*(.03*s*a+.008*Math.sin(Qe*1.31)),l=i*(.034*r*Math.cos(n-.17+Math.PI/2)+.01*Math.sin(Qe*1.07+1));ji.rotation.set(l,-n,o,"YXZ"),ji.position.y=i*.13*Math.sin(Qe*.82+.6),wx.rotation.y=es((yn-_n)*.03,-.5,.5)+.12,Ex.rotation.y=.5+(ks?0:Math.sin(Qe*9)*.05*(1-on)),ji.updateMatrixWorld();let c=ts*xn,h=Lt((ts-25)/50);lt.position.set(rn(lt.aspect<.8?-1.5:-1.75,-.35,h),rn(2.95,1.75,h),rn(lt.aspect<.8?6.9:6.3,-1.1,h)).applyMatrix4(ji.matrixWorld),sl.set(0,Math.sin(c-.02),-Math.cos(c-.02)).applyQuaternion(ji.quaternion),Id.set(0,Math.cos(c),Math.sin(c)).applyQuaternion(ji.quaternion),lt.up.copy(Id),lt.lookAt(lt.position.x+sl.x,lt.position.y+sl.y,lt.position.z+sl.z),lt.rotateZ(-o*.55),lt.zoom=1+.45*h*Lt(cn[vn].seen/3||0),lt.updateProjectionMatrix(),lt.updateMatrixWorld();let f=ks?1:.86+.1*Math.sin(Qe*11)*Math.sin(Qe*5.3)+.06*Math.sin(Qe*23);if(Ax.intensity=rn(4.6,.6,t)*f,Rx.material.color.setScalar(rn(1.1,.5,t)*f),Qc.intensity=rn(rn(.16,.05,e),1.15,t*t),Qc.color.setRGB(rn(.42,.75,t),rn(.58,.68,t),rn(.92,.85,t)),$c.intensity=3.2*t*t,$c.position.copy(st.sunward.value).multiplyScalar(20).add(new D(0,3.5,0)),an>=0&&cn[vn].name==="rise"){let _=Wc(an),[g,m]=[Math.atan2(_.y,_.x),Math.asin(_.z)],v=(g-Math.acos(es(-Math.tan(Wt*xn)*Math.tan(m),-1,1)))/xn/15,A=((ft-v)%24+24)%24;A>12&&(A=0);let T=Ui.geometry.attributes.position,w=new Ae;for(let S=0;S<=40;S++){let p=_.clone().applyMatrix3(el(w,Wt,ft-A*(1-S/40)));T.setXYZ(S,p.x,p.y,p.z)}T.needsUpdate=!0,Ui.material.uniforms.shown.value=al}else Ui.material.uniforms.shown.value=0;let u=cn[vn].name==="dawn"&&rt>3;if(Nd.visible=u,u){let _=(rt-3)/13%1.6;for(let{bird:g,wings:m,off:v}of Cx){let A=1-_*1.25+v*.05;g.position.set(-46*A,5.4+3*A+Math.sin(Qe*.9+v*2)*.5+v*.8,1.2+v*1.7-9*A*(v-.3)),g.rotation.set(0,-Math.PI/2,Math.sin(Qe*.7+v)*.2,"YXZ");let T=Math.sin(Qe*9.5+v*1.3)*(.35+.35*Math.sin(Qe*.8+v)**2);m[0].rotation.z=-T-.12,m[1].rotation.z=T+.12,g.visible=_<1.55}}let d=Nt.uniforms;d.inverse.value.copy(lt.projectionMatrixInverse).premultiply(new Ye().extractRotation(lt.matrixWorld)),d.eye.value.copy(lt.position),d.eye.value.y=Math.max(1.2,lt.position.y),d.bow.value=n,d.speed.value=zr,d.sum.value=Ud,d.swell.value=e,d.ember.value=f*(1-t),Nt.reflect(),pi.setRenderTarget(rl),pi.clear(),pi.render(Vs,lt);let x=rl.texture;for(let _=0;_<4;_++)Jc.uniforms.from.value=x,Jc.uniforms.by.value.set(_%2?0:1.5/Qi[_].width,_%2?1.5/Qi[_].height:0),wd(Jc,Qi[_]),x=Qi[_].texture;Li.uniforms.from.value=rl.texture,Li.uniforms.near.value=Qi[1].texture,Li.uniforms.wide.value=Qi[3].texture,Li.uniforms.time.value=ks?0:Qe,Li.uniforms.light.value=rn(2.5,1,Lt(t*1.6)),Li.uniforms.dark.value=Fd,wd(Li,null),ti.sail({speed:zr,right:on,heave:s*.5+.5,voices:Od})}var Pd=performance.now(),Br=0,nh=0,kd=!1;function sh(i){if(kd)return;let e=Math.min(.6,(i-Pd)/1e3);Pd=i,nh=rn(nh||e,e,.05),Br=e>.03?Br+e:Math.max(0,Br-e*2),Br>1.6&&$i>.6&&($i*=.8,Br=0,ol()),zd(Math.min(.1,e)),th(),requestAnimationFrame(sh)}requestAnimationFrame(sh);globalThis.canoe={go:i=>ll(cn.findIndex(e=>e.name===i)),run(i){for(let e=0;e<i;e+=1/30)zd(1/30)},look:()=>({chapter:cn[vn].name,since:rt,good:Dn,heading:_n,course:Jt,right:on,pitch:ts,latitude:Wt,hours:ft,island:st.island.value,dawn:st.dawn.value,long:Nt.trails.grown.value,pictures:Math.round(1/nh),sharp:$i}),where(i){let e=Wc(Pi[i],Nt.stars.century.value).applyMatrix3(el(new Ae,Wt,ft));return{height:Math.asin(e.y)/xn,way:(Math.atan2(e.x,-e.z)/xn+360)%360}},still(i){kd=!!i,i&&($i=i),ol(),th(),th(),i||requestAnimationFrame(sh)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
