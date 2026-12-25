await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var ap=0,Fu=1,lp=2;var _a=1,cp=2,fo=3,qs=0,Vn=1,bn=2,vr=0,po=1,gs=2,Ou=3,Bu=4,Xs=5;var _r=100,hp=101,up=102,dp=103,gc=104,fp=200,Hi=201,pp=202,mp=203,ku=204,ya=205,gp=206,xp=207,vp=208,_p=209,yp=210,bp=211,Mp=212,wp=213,Sp=214,Wl=0,ql=1,Xl=2,Qr=3,Yl=4,$l=5,Zl=6,Jl=7,zu=0,Ep=1,Tp=2,Vi=0,Hu=1,Vu=2,Gu=3,Wu=4,qu=5,Xu=6,Yu=7,Au="attached",Ap="detached",$u=300,xs=301,Ys=302,ba=303,Ma=304,hs=1e3,Ui=1001,Kl=1002,Je=1003,xc=1004;var Zu=1005;var Xe=1006,Rp=1007;var vs=1008;var Zn=1009,Ju=1010,Ku=1011,mo=1012,vc=1013,ni=1014,Nn=1015,cn=1016,_c=1017,yc=1018,yr=1020,ju=35902,Qu=35899,td=1021,ed=1022,Sn=1023,Oi=1026,Gi=1027,wa=1028,bc=1029,$s=1030,Mc=1031;var wc=1033,Sa=33776,Ea=33777,Ta=33778,Aa=33779,Sc=35840,Ec=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Ic=37496,Lc=37488,Pc=37489,Ra=37490,Dc=37491,Nc=37808,Uc=37809,Fc=37810,Oc=37811,Bc=37812,kc=37813,zc=37814,Hc=37815,Vc=37816,Gc=37817,Wc=37818,qc=37819,Xc=37820,Yc=37821,$c=36492,Zc=36494,Jc=36495,Kc=36283,jc=36284,Ca=36285,Qc=36286;var Zo=2300,jl=2301,Vl=2302,Ru=2303,Cu=2400,Iu=2401,Lu=2402;var Cp=3200;var th=0,Ip=1,_s="",Pn="srgb",mr="srgb-linear",Jo="linear",Ce="srgb";var Gl=7680;var Lp=519,Pp=512,Dp=513,Np=514,nd=515,Up=516,Fp=517,id=518,sd=519,rd=35044,go=35048;var Ia="300 es",hi=2e3,to=2001;function ig(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=Ko("canvas");return i.style.display="block",i}var Af={},eo=null;function jo(...i){let t="THREE."+i.shift();eo?eo("log",t,...i):console.log(t,...i)}function Bp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Bp(i);let t="THREE."+i.shift();if(eo)eo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Bp(i);let t="THREE."+i.shift();if(eo)eo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fi(...i){let t=i.join(" ");t in Af||(Af[t]=!0,kt(...i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zp={[Wl]:Wl,[Xl]:Zl,[Yl]:Yl,[Qr]:$l,[ql]:ql,[Zl]:Xl,[Jl]:Jl,[$l]:Qr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,Ql=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function og(i,t){return(i%t+t)%t}function eu(i,t,e){return(1-e)*i+e*t}function eh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],m=r[o+1],v=r[o+2],M=r[o+3];if(h!==M||l!==d||c!==m||u!==v){let p=l*d+c*m+u*v+h*M;p<0&&(d=-d,m=-m,v=-v,M=-M,p=-p);let f=1-a;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);f=Math.sin(f*y)/T,a=Math.sin(a*y)/T,l=l*f+d*a,c=c*f+m*a,u=u*f+v*a,h=h*f+M*a}else{l=l*f+d*a,c=c*f+m*a,u=u*f+v*a,h=h*f+M*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+u*h+l*m-c*d,t[e+1]=l*v+u*d+c*h-a*m,t[e+2]=c*v+u*m+a*d-l*h,t[e+3]=u*v-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"YXZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"ZXY":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"ZYX":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"YZX":this._x=d*u*h+c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h-d*m*v;break;case"XZY":this._x=d*u*h-c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h+d*m*v;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new V,Rf=new fn,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],v=n[8],M=s[0],p=s[3],f=s[6],y=s[1],T=s[4],_=s[7],S=s[2],w=s[5],g=s[8];return r[0]=o*M+a*y+l*S,r[3]=o*p+a*T+l*w,r[6]=o*f+a*_+l*g,r[1]=c*M+u*y+h*S,r[4]=c*p+u*T+h*w,r[7]=c*f+u*_+h*g,r[2]=d*M+m*y+v*S,r[5]=d*p+m*T+v*w,r[8]=d*f+m*_+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,v=e*h+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=h*M,t[1]=(s*c-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=d*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Xt,Cf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var de=ag();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=Ko("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,no=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var cg=0,ru=new V,Hn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Xe,o=vs,a=Sn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Zs(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=$u;Hn.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],v=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,_=(m+1)/2,S=(f+1)/2,w=(u+d)/4,g=(h+M)/4,E=(v+p)/4;return T>_&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=g/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-v)*(p-v)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(h-M)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,m,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,m,v,M,p)}set(t,e,n,s,r,o,a,l,c,u,h,d,m,v,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=v,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*h,v=a*u,M=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+v*c,e[5]=d-M*c,e[9]=-a*l,e[2]=M-d*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,v=c*u,M=c*h;e[0]=d+M*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-v,e[6]=M+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,v=c*u,M=c*h;e[0]=d-M*a,e[4]=-o*h,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*u,e[9]=M-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*h,v=a*u,M=a*h;e[0]=l*u,e[4]=v*c-m,e[8]=d*c+M,e[1]=l*h,e[5]=M*c+d,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,v=a*l,M=a*c;e[0]=l*u,e[4]=M-d*h,e[8]=v*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+v,e[10]=d-M*h}else if(t.order==="XZY"){let d=o*l,m=o*c,v=a*l,M=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+M,e[5]=o*u,e[9]=m*h-v,e[2]=v*h-m,e[6]=a*u,e[10]=M*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ds.crossVectors(n,Qn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ds.crossVectors(n,Qn)),Ds.normalize(),fl.crossVectors(Qn,Ds),s[0]=Ds.x,s[4]=fl.x,s[8]=Qn.x,s[1]=Ds.y,s[5]=fl.y,s[9]=Qn.y,s[2]=Ds.z,s[6]=fl.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],v=n[2],M=n[6],p=n[10],f=n[14],y=n[3],T=n[7],_=n[11],S=n[15],w=s[0],g=s[4],E=s[8],P=s[12],C=s[1],U=s[5],B=s[9],O=s[13],D=s[2],z=s[6],K=s[10],q=s[14],H=s[3],X=s[7],et=s[11],pt=s[15];return r[0]=o*w+a*C+l*D+c*H,r[4]=o*g+a*U+l*z+c*X,r[8]=o*E+a*B+l*K+c*et,r[12]=o*P+a*O+l*q+c*pt,r[1]=u*w+h*C+d*D+m*H,r[5]=u*g+h*U+d*z+m*X,r[9]=u*E+h*B+d*K+m*et,r[13]=u*P+h*O+d*q+m*pt,r[2]=v*w+M*C+p*D+f*H,r[6]=v*g+M*U+p*z+f*X,r[10]=v*E+M*B+p*K+f*et,r[14]=v*P+M*O+p*q+f*pt,r[3]=y*w+T*C+_*D+S*H,r[7]=y*g+T*U+_*z+S*X,r[11]=y*E+T*B+_*K+S*et,r[15]=y*P+T*O+_*q+S*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],v=t[3],M=t[7],p=t[11],f=t[15],y=l*m-c*d,T=a*m-c*h,_=a*d-l*h,S=o*m-c*u,w=o*d-l*u,g=o*h-a*u;return e*(M*y-p*T+f*_)-n*(v*y-p*S+f*w)+s*(v*T-M*S+f*g)-r*(v*_-M*w+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],v=t[12],M=t[13],p=t[14],f=t[15],y=e*a-n*o,T=e*l-s*o,_=e*c-r*o,S=n*l-s*a,w=n*c-r*a,g=s*c-r*l,E=u*M-h*v,P=u*p-d*v,C=u*f-m*v,U=h*p-d*M,B=h*f-m*M,O=d*f-m*p,D=y*O-T*B+_*U+S*C-w*P+g*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(a*O-l*B+c*U)*z,t[1]=(s*B-n*O-r*U)*z,t[2]=(M*g-p*w+f*S)*z,t[3]=(d*w-h*g-m*S)*z,t[4]=(l*C-o*O-c*P)*z,t[5]=(e*O-s*C+r*P)*z,t[6]=(p*_-v*g-f*T)*z,t[7]=(u*g-d*_+m*T)*z,t[8]=(o*B-a*C+c*E)*z,t[9]=(n*C-e*B-r*E)*z,t[10]=(v*w-M*_+f*y)*z,t[11]=(h*_-u*w-m*y)*z,t[12]=(a*P-o*U-l*E)*z,t[13]=(e*U-n*P+s*E)*z,t[14]=(M*T-v*S-p*y)*z,t[15]=(u*S-h*T+d*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,v=r*h,M=o*u,p=o*h,f=a*h,y=l*c,T=l*u,_=l*h,S=n.x,w=n.y,g=n.z;return s[0]=(1-(M+f))*S,s[1]=(m+_)*S,s[2]=(v-T)*S,s[3]=0,s[4]=(m-_)*w,s[5]=(1-(d+f))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(v+T)*g,s[9]=(p-y)*g,s[10]=(1-(d+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,u=1/a,h=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,e.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),v,M;if(l)v=r/(o-r),M=o*r/(o-r);else if(a===hi)v=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===to)v=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),v,M;if(l)v=1/(o-r),M=o/(o-r);else if(a===hi)v=-2/(o-r),M=-(o+r)/(o-r);else if(a===to)v=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new V,bi=new Gt,hg=new V(0,0,0),ug=new V(1,1,1),Ds=new V,fl=new V,Qn=new V,Lf=new Gt,Pf=new fn,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Df=new V,Or=new fn,is=new Gt,pl=new V,zo=new V,fg=new V,pg=new fn,Nf=new V(1,0,0),Uf=new V(0,1,0),Ff=new V(0,0,1),Of={type:"added"},mg={type:"removed"},Br={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,lu=!0,Dn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ui,n=new fn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Xt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pl.copy(t):pl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(zo,pl,this.up):is.lookAt(pl,zo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(is),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),Br.child=t,this.dispatchEvent(Br),Br.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=t}};Dn.DEFAULT_UP=new V(0,1,0);var De=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=og(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return de.workingToColorSpace(Ln.copy(this),t),Math.round(he(Ln.r*255,0,255))*65536+Math.round(he(Ln.g*255,0,255))*256+Math.round(he(Ln.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Pn){de.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(hr),Mi.s===0&&(Mi.h=hr.h),hr.s===0&&(hr.h=Mi.h);let n=eu(Mi.h,hr.h,e),s=eu(Mi.s,hr.s,e),r=eu(Mi.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Wt;Wt.NAMES=Gp;var ki=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new V,ss=new V,hu=new V,rs=new V,kr=new V,zr=new V,Bf=new V,uu=new V,du=new V,fu=new V,pu=new xe,mu=new xe,gu=new xe,so=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ss.subVectors(n,e),hu.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(ss),l=wi.dot(hu),c=ss.dot(ss),u=ss.dot(hu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*u)*d,v=(o*u-a*l)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,n),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ss.subVectors(t,e),wi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),zr.subVectors(r,n),uu.subVectors(t,n);let l=kr.dot(uu),c=zr.dot(uu);if(l<=0&&c<=0)return e.copy(n);du.subVectors(t,s);let u=kr.dot(du),h=zr.dot(du);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(kr,o);fu.subVectors(t,r);let m=kr.dot(fu),v=zr.dot(fu);if(v>=0&&m<=v)return e.copy(r);let M=m*c-l*v;if(M<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(zr,a);let p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return Bf.subVectors(r,s),a=(h-u)/(h-u+(m-v)),e.copy(s).addScaledVector(Bf,a);let f=1/(p+M+d);return o=M*f,a=d*f,e.copy(n).addScaledVector(kr,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ho),gl.subVectors(this.max,Ho),Hr.subVectors(t.a,Ho),Vr.subVectors(t.b,Ho),Gr.subVectors(t.c,Ho),!xu(xg,Hr,Vr,Gr,gl)))return!1;Ns.subVectors(Vr,Hr),Us.subVectors(Gr,Vr),ur.subVectors(Hr,Gr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ur.z,ur.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ur.z,0,-ur.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ur.y,ur.x,0];return xu(e,Hr,Vr,Gr,gl)?(xl.crossVectors(Ns,Us),e=[xl.x,xl.y,xl.z],xu(e,Hr,Vr,Gr,gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,ml=new us,Hr=new V,Vr=new V,Gr=new V,Ns=new V,Us=new V,ur=new V,Ho=new V,gl=new V,xl=new V,dr=new V,xg=[1,0,0,0,1,0,0,0,1];function xu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=t.dot(dr),c=e.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new V,vl=new At,vg=0,ke=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var ea=class extends ke{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var na=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},_g=new us,Vo=new V,vu=new V,Os=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_g.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(vu)),this.expandByPoint(Vo.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,ci=new Gt,_u=new Dn,Wr=new V,ti=new us,Go=new us,Di=new V,_l=new V,yl=new V,on=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?ia:na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,ti.min),yl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(_l.addVectors(ti.min,Go.min),yl.addVectors(ti.max,Go.max),ti.expandByPoint(_l),ti.expandByPoint(yl)):(ti.expandByPoint(Go.min),ti.expandByPoint(Go.max))}ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Di.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),Di.add(Wr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let u=new V,h=new V,d=new V,m=new At,v=new At,M=new At,p=new V,f=new V;function y(P,C,U){c[P]=c[C]=c[U]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),M.fromBufferAttribute(r,U),h.sub(u),d.sub(u),v.sub(m),M.sub(m);let B=1/(v.x*M.y-M.x*v.y);isFinite(B)&&(p.copy(h).multiplyScalar(M.y).addScaledVector(d,-v.y).multiplyScalar(B),f.copy(d).multiplyScalar(v.x).addScaledVector(h,-M.x).multiplyScalar(B),a[P].add(p),a[C].add(p),a[U].add(p),l[P].add(f),l[C].add(f),l[U].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let U=T[P],B=U.start,O=U.count;for(let D=B,z=Math.min(t.count,B+O);D<z;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new V,S=new V,w=new V,g=new V;function E(P){w.fromBufferAttribute(s,P),g.copy(w);let C=a[P];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),S.crossVectors(g,C);let B=S.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,B)}for(let P=0,C=n.count;P<C;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let v=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*u;for(let f=0;f<u;f++)d[v++]=c[m++]}return new ke(d,u,h)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new V,sa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?nh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.data.array)}},yu=new V,bg=new V,Mg=new Xt,Ei=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yu.subVectors(n,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,ds=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=po,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=ya,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xr=class extends ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,Wo=new V,Xr=new V,Yr=new V,$r=new At,qo=new At,Wp=new Gt,bl=new V,Xo=new V,Ml=new V,zf=new At,bu=new At,Hf=new At,ro=class extends Dn{constructor(t=new xr){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new on;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nc(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new sa(n,3,0,!1)),qr.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),Wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wl(bl.set(-.5,-.5,0),Yr,o,Xr,s,r),wl(Xo.set(.5,-.5,0),Yr,o,Xr,s,r),wl(Ml.set(.5,.5,0),Yr,o,Xr,s,r),zf.set(0,0),bu.set(1,0),Hf.set(1,1);let a=t.ray.intersectTriangle(bl,Xo,Ml,!1,Wo);if(a===null&&(wl(Xo.set(-.5,.5,0),Yr,o,Xr,s,r),bu.set(0,1),a=t.ray.intersectTriangle(bl,Ml,Xo,!1,Wo),a===null))return;let l=t.ray.origin.distanceTo(Wo);l<t.near||l>t.far||e.push({distance:l,point:Wo.clone(),uv:so.getInterpolation(Wo,bl,Xo,Ml,zf,bu,Hf,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function wl(i,t,e,n,s,r){$r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qo.x=r*$r.x-s*$r.y,qo.y=s*$r.x+r*$r.y):qo.copy($r),i.copy(t),i.x+=qo.x,i.y+=qo.y,i.applyMatrix4(Wp)}var as=new V,Mu=new V,Sl=new V,El=new V,ra=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mu.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),El.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=El.dot(this.direction),l=-El.dot(Sl),c=El.lengthSq(),u=Math.abs(1-o*o),h,d,m,v;if(u>0)if(h=o*l-a,d=o*a-l,v=r*u,h>=0)if(d>=-v)if(d<=v){let M=1/u;h*=M,d*=M,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mu).addScaledVector(Sl,d),m}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,m=t.z-o.z,v=e.x-o.x,M=e.y-o.y,p=e.z-o.z,f=n.x-o.x,y=n.y-o.y,T=n.z-o.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(u),g,E,P,C,U,B,O,D,z,K,q,H;if(_>=S&&_>=w?(P=l,B=h,z=v,H=f,l>=0?(g=c,E=u,C=d,U=m,O=M,D=p,K=y,q=T):(g=u,E=c,C=m,U=d,O=p,D=M,K=T,q=y)):S>=w?(P=c,B=d,z=M,H=y,c>=0?(g=u,E=l,C=m,U=h,O=p,D=v,K=T,q=f):(g=l,E=u,C=h,U=m,O=v,D=p,K=f,q=T)):(P=u,B=m,z=p,H=T,u>=0?(g=l,E=c,C=h,U=d,O=v,D=M,K=f,q=y):(g=c,E=l,C=d,U=h,O=M,D=v,K=y,q=f)),P===0)return null;let X=g/P,et=E/P,pt=1/P,_t=C-X*B,Ht=U-et*B,nt=O-X*z,gt=D-et*z,wt=K-X*H,Nt=q-et*H,Mt=wt*gt-Nt*nt,Yt=_t*Nt-Ht*wt,Qe=nt*Ht-gt*_t;if(s){if(Mt<0||Yt<0||Qe<0)return null}else if((Mt<0||Yt<0||Qe<0)&&(Mt>0||Yt>0||Qe>0))return null;let Ot=Mt+Yt+Qe;if(Ot===0)return null;let le=pt*(Mt*B+Yt*z+Qe*H);return(Ot>0?le<0:le>0)?null:this.at(le/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vf=new Gt,fr=new ra,Tl=new Os,Gf=new V,Al=new V,Rl=new V,Cl=new V,Wf=new V,qf=new V,Xf=new V,Il=new At,Ll=new At,Pl=new At,wu=new xe,Dl=new xe,Yf=new V,Nl=new V,me=class extends Dn{constructor(t=new on,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Dl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(wu.fromBufferAttribute(o[c],e),a?Dl.addScaledVector(wu,h):Dl.addScaledVector(wu.sub(n),h))}n.add(Dl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Tl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Tl,Gf)===null||fr.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let p=d[v],f=o[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,S=T;_<S;_+=3){let w=a.getX(_),g=a.getX(_+1),E=a.getX(_+2);s=Ul(this,f,t,n,c,u,h,w,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let p=v,f=M;p<f;p+=3){let y=a.getX(p),T=a.getX(p+1),_=a.getX(p+2);s=Ul(this,o,t,n,c,u,h,y,T,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=d.length;v<M;v++){let p=d[v],f=o[p.materialIndex],y=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,S=T;_<S;_+=3){let w=_,g=_+1,E=_+2;s=Ul(this,f,t,n,c,u,h,w,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=v,f=M;p<f;p+=3){let y=p,T=p+1,_=p+2;s=Ul(this,o,t,n,c,u,h,y,T,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,o,a){let l;if(t.side===Vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qs,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:i}}function Ul(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Al),i.getVertexAttribute("position",l,Rl),i.getVertexAttribute("position",c,Cl);let u=Sg(i,t,e,n,Al,Rl,Cl,Yf);if(u){let h=new V;so.getBarycoord(Yf,Al,Rl,Cl,h),s&&(i.getVertexAttribute("uv",a,Il),i.getVertexAttribute("uv",l,Ll),i.getVertexAttribute("uv",c,Pl),u.uv=new At().addScaledVector(Il,h.x).addScaledVector(Ll,h.y).addScaledVector(Pl,h.z)),r&&(i.getVertexAttribute("uv1",a,Il),i.getVertexAttribute("uv1",l,Ll),i.getVertexAttribute("uv1",c,Pl),u.uv1=new At().addScaledVector(Il,h.x).addScaledVector(Ll,h.y).addScaledVector(Pl,h.z)),o&&(i.getVertexAttribute("normal",a,Wf),i.getVertexAttribute("normal",l,qf),i.getVertexAttribute("normal",c,Xf),u.normal=new V().addScaledVector(Wf,h.x).addScaledVector(qf,h.y).addScaledVector(Xf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};so.getNormal(Al,Rl,Cl,d.normal),u.face=d,u.barycoord=h}return u}var Yo=new xe,$f=new xe,Zf=new xe,Jf=new xe,$o=new xe,Fl=new V,Su=new Os,Kf=new Gt,Eu=new ra,oa=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new us),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fl),this.boundingBox.expandByPoint(Fl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Os),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fl),this.boundingSphere.expandByPoint(Fl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),t.ray.intersectsSphere(Su)!==!1&&(Kf.copy(s).invert(),Eu.copy(t.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&($o.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,$o),n.x=$o.x,n.y=$o.y,n.z=$o.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$f.fromBufferAttribute(s.attributes.skinIndex,t),Zf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Yo.copy(e),e.set(0,0,0,0)):(Yo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Yo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zf.getComponent(r);if(o!==0){let a=$f.getComponent(r);Jf.copy(Yo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Jf,o)}}return e.isVector4&&(e.w=Yo.w),e.applyMatrix4(this.bindMatrixInverse)}},oo=class extends Dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends Hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Je,u=Je,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new Gt,Eg=new Gt,aa=class i{constructor(t=[],e=[]){this.uuid=Zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Eg;jf.multiplyMatrices(a,e[r]),jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xn(e,t,t,Sn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(kt("Skeleton: No bone found with UUID:",r),o=new oo),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},di=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var pr=new Os,Tg=new At(.5,.5),Ol=new V,Bs=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],v=r[8],M=r[9],p=r[10],f=r[11],y=r[12],T=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,m-u,f-v,S-y).normalize(),s[1].setComponents(c+o,m+u,f+v,S+y).normalize(),s[2].setComponents(c+a,m+h,f+M,S+T).normalize(),s[3].setComponents(c-a,m-h,f-M,S-T).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,m-d,f-p,S-_).normalize();else if(s[4].setComponents(c-l,m-d,f-p,S-_).normalize(),e===hi)s[5].setComponents(c+l,m+d,f+p,S+_).normalize();else if(e===to)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=Tg.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Gt,ic=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var la=class extends Hn{constructor(t=[],e=xs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ao=class extends Hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends Hn{constructor(t,e,n=ni,s,r,o,a=Je,l=Je,c,u=Oi,h=1){if(u!==Oi&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Ti{constructor(t,e=ni,n=xs,s,r,o=Je,a=Je,l,c=Oi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,m=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function v(M,p,f,y,T,_,S,w,g,E,P){let C=_/g,U=S/E,B=_/2,O=S/2,D=w/2,z=g+1,K=E+1,q=0,H=0,X=new V;for(let et=0;et<K;et++){let pt=et*U-O;for(let _t=0;_t<z;_t++){let Ht=_t*C-B;X[M]=Ht*y,X[p]=pt*T,X[f]=D,c.push(X.x,X.y,X.z),X[M]=0,X[p]=0,X[f]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(_t/g),h.push(1-et/E),q+=1}}for(let et=0;et<E;et++)for(let pt=0;pt<g;pt++){let _t=d+pt+z*et,Ht=d+pt+z*(et+1),nt=d+(pt+1)+z*(et+1),gt=d+(pt+1)+z*et;l.push(_t,Ht,gt),l.push(Ht,nt,gt),H+=6}a.addGroup(m,H,P),m+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class i extends on{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,u=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=n+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends on{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],v=0,M=[],p=n/2,f=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(m,2));function y(){let _=new V,S=new V,w=0,g=(e-t)/n;for(let E=0;E<=r;E++){let P=[],C=E/r,U=C*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,D=O*l+a,z=Math.sin(D),K=Math.cos(D);S.x=U*z,S.y=-C*n+p,S.z=U*K,h.push(S.x,S.y,S.z),_.set(z,g,K).normalize(),d.push(_.x,_.y,_.z),m.push(O,1-C),P.push(v++)}M.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let C=M[P][E],U=M[P+1][E],B=M[P+1][E+1],O=M[P][E+1];(t>0||P!==0)&&(u.push(C,U,O),w+=3),(e>0||P!==r-1)&&(u.push(U,B,O),w+=3)}c.addGroup(f,w,0),f+=w}function T(_){let S=v,w=new At,g=new V,E=0,P=_===!0?t:e,C=_===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,p*C,0),d.push(0,C,0),m.push(.5,.5),v++;let U=v;for(let B=0;B<=s;B++){let D=B/s*l+a,z=Math.cos(D),K=Math.sin(D);g.x=P*K,g.y=p*C,g.z=P*z,h.push(g.x,g.y,g.z),d.push(0,C,0),w.x=z*.5+.5,w.y=K*.5*C+.5,m.push(w.x,w.y),v++}for(let B=0;B<s;B++){let O=S+B,D=U+B;_===!0?u.push(D,D+1,O):u.push(D+1,D,O),E+=3}c.addGroup(f,E,_===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends Yn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fs=class i extends on{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new V,d=new At,m=new V,v=new V,M=new V,p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,v.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(v)}for(let y=0;y<=e;y++){let T=n+y*u*s,_=Math.sin(T),S=Math.cos(T);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*_,h.y=t[w].y,h.z=t[w].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let g=l[3*w+0]*_,E=l[3*w+1],P=l[3*w+0]*S;c.push(g,E,P)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let _=T+y*t.length,S=_,w=_+t.length,g=_+t.length+1,E=_+1;r.push(S,w,E),r.push(g,E,w)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fi=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,m=[],v=[],M=[],p=[];for(let f=0;f<u;f++){let y=f*d-o;for(let T=0;T<c;T++){let _=T*h-r;v.push(_,-y,0),M.push(0,0,1),p.push(T/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let T=y+c*f,_=y+c*(f+1),S=y+1+c*(f+1),w=y+1+c*f;m.push(T,_,w),m.push(_,S,w)}this.setIndex(m),this.setAttribute("position",new Kt(v,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zs=class i extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,m=[],v=[],M=[],p=[];for(let f=0;f<=n;f++){let y=[],T=f/n,_=o+T*a,S=t*Math.cos(_),w=Math.sqrt(t*t-S*S),g=0;f===0&&o===0?g=.5/e:f===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){let P=E/e,C=s+P*r;h.x=-w*Math.cos(C),h.y=S,h.z=w*Math.sin(C),v.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),p.push(P+g,1-T),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let T=u[f][y+1],_=u[f][y],S=u[f+1][y],w=u[f+1][y+1];(f!==0||o>0)&&m.push(T,_,w),(f!==n-1||l<Math.PI)&&m.push(_,S,w)}this.setIndex(m),this.setAttribute("position",new Kt(v,3)),this.setAttribute("normal",new Kt(M,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ps=class i extends on{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new V,m=new V,v=new V;for(let M=0;M<=n;M++){let p=o+M/n*a;for(let f=0;f<=s;f++){let y=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(y),m.y=(t+e*Math.cos(p))*Math.sin(y),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),v.subVectors(m,d).normalize(),u.push(v.x,v.y,v.z),h.push(f/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let f=(s+1)*M+p-1,y=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,_=(s+1)*M+p;l.push(f,y,_),l.push(y,T,_)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var La={clone:br,merge:Un},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sc=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,a=2*e-n;break;case Lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:o=t,l=2*n-e;break;case Lu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),M=v*v,p=M*v,f=-d*p+2*d*M-d*v,y=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*v+1,T=(-1-m)*p+(1.5+m)*M+.5*v,_=m*p-m*M;for(let S=0;S!==a;++S)r[S]=f*o[u+S]+y*o[c+S]+T*o[l+S]+_*o[h+S];return r}},oc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ac=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-e)/(s-e),M=1-v;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*v;return r}let d=a*2,m=t-1;for(let v=0;v!==a;++v){let M=o[c+v],p=o[l+v],f=m*d+v*2,y=h[f],T=h[f+1],_=t*d+v*2,S=u[_],w=u[_+1],g=Lg(n,e,y,S,s);r[v]=qp(g,M,T,w,p)}return r}};function qp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=qp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ig(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bl(t.settings)&&(n.settings={inTangents:Zr(t.settings.inTangents,Array),outTangents:Zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bl(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,m=h+n;for(let v=0;v!==n;++v){let M=e[h+v];if(M!==e[d+v]||M!==e[m+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=jl;var Vs=class extends ei{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Zo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ei{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Zo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new fc,pc=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new Gt,ip=new V,sp=new V,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===to||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kl=new V,zl=new fn,Ni=new V,va=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kl,zl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(kl,zl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,zl,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new V,rp=new At,op=new At,wn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pu=class extends xa{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ms=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Du=class extends xa{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $n=class extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jr=-90,Kr=1,ho=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Jr,Kr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Jr,Kr,t,e);r.layers=this.layers,this.add(r);let o=new wn(Jr,Kr,t,e);o.layers=this.layers,this.add(o);let a=new wn(Jr,Kr,t,e);a.layers=this.layers,this.add(a);let l=new wn(Jr,Kr,t,e);l.layers=this.layers,this.add(l);let c=new wn(Jr,Kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},mc=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ad="\\[\\]\\.:\\/",Pg=new RegExp("["+ad+"]","g"),ld="[^"+ad+"]",Dg="[^"+ad.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",ld),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),Bg=new RegExp("^"+Ng+Ug+Fg+Og+"$"),kg=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],Nu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(n)||Hl.includes(e.objectIndex)||Hl.includes(s)||Hl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Nu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var Uu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ls=zg();function zg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hg(i){Math.abs(i)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),i=he(i,-65504,65504),ls.floatView[0]=i;let t=ls.uint32View[0],e=t>>23&511;return ls.baseTable[e]+((t&8388607)>>ls.shiftTable[e])}function Vg(i){let t=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[t]+(i&1023)]+ls.exponentTable[t],ls.floatView[0]}var uo=class{static toHalfFloat(t){return Hg(t)}static fromHalfFloat(t){return Vg(t)}};function cd(i,t,e,n){let s=Gg(n);switch(e){case td:return i*t;case wa:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case $s:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Ac:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Cc:case Lc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Ra:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(i){switch(i){case Zn:case Ju:return{byteLength:1,components:1};case mo:case Ku:case cn:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case ni:case vc:case Nn:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function p0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let v=1;v<d.length;v++){let M=d[m],p=d[v];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++m,d[m]=p)}d.length=m+1;for(let v=0,M=d.length;v<M;v++){let p=d[v];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ANISOTROPY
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,t_=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,__=`#define TOON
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
}`,y_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Yg,alphahash_pars_fragment:$g,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:_x,emissivemap_fragment:yx,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:wx,envmap_fragment:Sx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Ix,fog_fragment:Lx,fog_pars_fragment:Px,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Wx,lights_fragment_begin:qx,lights_fragment_maps:Xx,lights_fragment_end:Yx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:_v,opaque_fragment:yv,packing:bv,premultiplied_alpha_fragment:Mv,project_vertex:wv,dithering_fragment:Sv,dithering_pars_fragment:Ev,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Pv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:Bv,tonemapping_pars_fragment:kv,transmission_fragment:zv,transmission_pars_fragment:Hv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:qv,background_vert:Xv,background_frag:Yv,backgroundCube_vert:$v,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:Kv,depth_vert:jv,depth_frag:Qv,distance_vert:t_,distance_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:o_,meshbasic_frag:a_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:d_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:v_,meshtoon_frag:__,points_vert:y_,points_frag:b_,shadow_vert:M_,shadow_frag:w_,sprite_vert:S_,sprite_frag:E_},Na=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:vr});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=Xe),new ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ho(1,10,null),this._boxMesh=new me(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(i,t,e){return new Na(i,{minFilter:vs,generateMipmaps:t,type:cn,colorSpace:mr,depthBuffer:e})}function vo(i,t,e){return new we({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Vn,blending:vr,depthTest:!1,depthWrite:!1})}function Yp(i){return vo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(i){return vo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T_=256,Zp=256,A_=512,dd=class{constructor(t){this._cubeMapGenerator=new rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(eh(6/r),16),T_),a=Math.min(2*o,Zp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=oh(o,!1,!1),n.texture.minFilter=Xe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(eh(s),Zp),A_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function R_(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},qi={basic:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Un([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Un([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Un([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Un([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Un([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Un([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Un([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Un([Et.lights,Et.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};qi.physical={uniforms:Un([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ih={r:0,b:0,g:0},C_=new Gt,m0=new Xt;m0.set(-1,0,0,0,1,0,0,0,1);function I_(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,m=new WeakMap,v=null;function M(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let g=w.mapping;(g===xs||g===Ys||g===ba||g===Ma)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(S):w=t.get(w)}return w}function p(S){let w=S.background,g=m.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(S,g));let E=S.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==E){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new dd(i)),g.renderTarget=v.fromTexture(w,E,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=E}return g.renderTarget.texture}function f(S){let w=!1,g=M(S);g===null?T(o,a):g&&g.isColor&&(T(g,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,w){let g=M(w);g&&g.isCubeTexture?(c===void 0&&(c=new me(new ks(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:br(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m0),c.material.toneMapped=de.getTransfer(g.colorSpace)!==Ce,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new me(new fi(2,2),new we({name:"BackgroundMaterial",uniforms:br(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==Ce,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,w){S.getRGB(ih,od(i)),e.buffers.color.setClear(ih.r,ih.g,ih.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:f,addToRenderList:y,dispose:_}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(U,B,O,D,z){let K=!1,q=h(U,D,O,B);r!==q&&(r=q,c(r.object)),K=m(U,D,O,z),K&&v(U,D,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(U,B,O,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,B,O,D){let z=D.wireframe===!0,K=n[B.id];K===void 0&&(K={},n[B.id]=K);let q=U.isInstancedMesh===!0?U.id:0,H=K[q];H===void 0&&(H={},K[q]=H);let X=H[O.id];X===void 0&&(X={},H[O.id]=X);let et=X[z];return et===void 0&&(et=d(l()),X[z]=et),et}function d(U){let B=[],O=[],D=[];for(let z=0;z<e;z++)B[z]=0,O[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:D,object:U,attributes:{},index:null}}function m(U,B,O,D){let z=r.attributes,K=B.attributes,q=0,H=O.getAttributes();for(let X in H)if(H[X].location>=0){let pt=z[X],_t=K[X];if(_t===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function v(U,B,O,D){let z={},K=B.attributes,q=0,H=O.getAttributes();for(let X in H)if(H[X].location>=0){let pt=K[X];pt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(pt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(pt=U.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),z[X]=_t,q++}r.attributes=z,r.attributesNum=q,r.index=D}function M(){let U=r.newAttributes;for(let B=0,O=U.length;B<O;B++)U[B]=0}function p(U){f(U,0)}function f(U,B){let O=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;O[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),z[U]!==B&&(i.vertexAttribDivisor(U,B),z[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let O=0,D=B.length;O<D;O++)B[O]!==U[O]&&(i.disableVertexAttribArray(O),B[O]=0)}function T(U,B,O,D,z,K,q){q===!0?i.vertexAttribIPointer(U,B,O,z,K):i.vertexAttribPointer(U,B,O,D,z,K)}function _(U,B,O,D){M();let z=D.attributes,K=O.getAttributes(),q=B.defaultAttributeValues;for(let H in K){let X=K[H];if(X.location>=0){let et=z[H];if(et===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let pt=et.normalized,_t=et.itemSize,Ht=t.get(et);if(Ht===void 0)continue;let nt=Ht.buffer,gt=Ht.type,wt=Ht.bytesPerElement,Nt=gt===i.INT||gt===i.UNSIGNED_INT||et.gpuType===vc;if(et.isInterleavedBufferAttribute){let Mt=et.data,Yt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Qe=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ot=0;Ot<X.locationSize;Ot++)f(X.location+Ot,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)p(X.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ot=0;Ot<X.locationSize;Ot++)T(X.location+Ot,_t/X.locationSize,gt,pt,Yt*wt,(Qe+_t/X.locationSize*Ot)*wt,Nt)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)f(X.location+Mt,et.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Mt=0;Mt<X.locationSize;Mt++)T(X.location+Mt,_t/X.locationSize,gt,pt,_t*wt,_t/X.locationSize*Mt*wt,Nt)}}else if(q!==void 0){let pt=q[H];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}y()}function S(){P();for(let U in n){let B=n[U];for(let O in B){let D=B[O];for(let z in D){let K=D[z];for(let q in K)u(K[q].object),delete K[q];delete D[z]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let O in B){let D=B[O];for(let z in D){let K=D[z];for(let q in K)u(K[q].object),delete K[q];delete D[z]}}delete n[U.id]}function g(U){for(let B in n){let O=n[B];for(let D in O){let z=O[D];if(z[U.id]===void 0)continue;let K=z[U.id];for(let q in K)u(K[q].object),delete K[q];delete z[U.id]}}}function E(U){for(let B in n){let O=n[B],D=U.isInstancedMesh===!0?U.id:0,z=O[D];if(z!==void 0){for(let K in z){let q=z[K];for(let H in q)u(q[H].object),delete q[H];delete z[K]}delete O[D],Object.keys(O).length===0&&delete n[B]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function P_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function D_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Sn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let E=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Zn&&g!==Nn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:S,samples:w}}function N_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){let v=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,f=i.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,T=y*4,_=f.clippingState||null;l.value=_,_=u(v,d,T,m);for(let S=0;S!==T;++S)_[S]=e[S];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,v){let M=h!==null?h.length:0,p=null;if(M!==0){if(p=l.value,v!==!0||p===null){let f=m+M*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,_=m;T!==M;++T,_+=4)o.copy(h[T]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Jp=256,U_=3,F_=20,g0=256,x0=16,O_=3,B_=new V,k_=new Wt,ah=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=B_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(k_));let p=new ho(n,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=v,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jp,eh(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Ys?this._setSize(t.image.length===0?Jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oh(t,!1,!1),n=Math.log2(t)-U_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z_(),this._integrationMaterial=H_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/x0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-O_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(g0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function z_(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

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
	`)}function H_(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x0}},`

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
	`)}function V_(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F_}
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
	`)}function G_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===ba||m===Ma)if(t.has(d)){let v=t.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let M=new Na(v.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,v=m===ba||m===Ma,M=m===xs||m===Ys;if(v||M){let p=e.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new ah(i)),p=v?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return v&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new ah(i)),p=v?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,m){return m===ba?d.mapping=xs:m===Ma&&(d.mapping=Ys),d}function l(d){let m=0,v=6;for(let M=0;M<v;M++)d[M]!==void 0&&m++;return m===v}function c(d){let m=d.target;m.removeEventListener("dispose",c);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function W_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let M=r.get(v);M&&(t.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(v){let M=v.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function h(v){let M=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let y=M!==null?M.count:p.count-1,T=p.count>=65535?ia:na,_=new T(Math.ceil(y/3)*6,1),S=_.array;if(M!==null){let g=M.array;f=M.version;for(let E=0,P=0;E<y;E+=3){let C=g[E+0],U=g[E+1],B=g[E+2];S[P++]=C,S[P++]=U,S[P++]=U,S[P++]=B,S[P++]=B,S[P++]=C}}else{f=p.version;for(let g=0,E=0;g<y;g+=3){let P=g+0,C=g+1,U=g+2;S[E++]=P,S[E++]=C,S[E++]=C,S[E++]=U,S[E++]=U,S[E++]=P}}_.version=f;let w=r.get(v);w&&t.remove(w),r.set(v,_)}function d(v){let M=r.get(v);if(M){let p=v.index;p!==null&&M.version<p.version&&h(v)}else h(v);return r.get(v)}function m(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function X_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*o,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let M=0;for(let p=0;p<m;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;m===!0&&(T=1),v===!0&&(T=2),M===!0&&(T=3);let _=a.attributes.position.count*T,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*h),g=new Qo(w,_,S,h);g.type=Nn,g.needsUpdate=!0;let E=T*4;for(let C=0;C<h;C++){let U=p[C],B=f[C],O=y[C],D=_*S*4*C;for(let z=0;z<U.count;z++){let K=z*E;m===!0&&(s.fromBufferAttribute(U,z),w[D+K+0]=s.x,w[D+K+1]=s.y,w[D+K+2]=s.z,w[D+K+3]=0),v===!0&&(s.fromBufferAttribute(B,z),w[D+K+4]=s.x,w[D+K+5]=s.y,w[D+K+6]=s.z,w[D+K+7]=0),M===!0&&(s.fromBufferAttribute(O,z),w[D+K+8]=s.x,w[D+K+9]=s.y,w[D+K+10]=s.z,w[D+K+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new At(_,S)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var J_={[Hu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function K_(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new on;u.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let h=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(u,h),m=new ms(-1,1,1,-1,0,1),v=null,M=null,p=!1,f,y=null,T=[],_=!1,S=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let E=0;E<T.length;E++){let P=T[E];P.setSize&&P.setSize(w,g)}},this.setEffects=function(w){T=w,_=T.length>0&&T[0].isRenderPass===!0;let g=o.width,E=o.height;T.length>0&&a===null&&(a=new pn(g,E,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(g,E,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ti(g,E),r===!0&&(c.format=Gi,c.type=yr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(g,E),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,g){if(p||w.toneMapping===Vi&&T.length===0)return!1;if(y=g,g!==null){let E=g.width,P=g.height;(o.width!==E||o.height!==P)&&this.setSize(E,P)}return _===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=f,p=!0;let g=performance.now(),E=(g-S)/1e3;S=g;let P=o,C=a;for(let U=0;U<T.length;U++){let B=T[U];B.enabled!==!1&&(B.render(w,C,P,E),B.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(v!==w.outputColorSpace||M!==w.toneMapping){v=w.outputColorSpace,M=w.toneMapping,h.defines={},de.getTransfer(v)===Ce&&(h.defines.SRGB_TRANSFER="");let U=J_[M];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var v0=new Hn,_0=new Ti(1,1),y0=new ca(1),b0=new Qo,M0=new gr,w0=new la,Kp=[],jp=[],Qp=new Float32Array(16),t0=new Float32Array(9),e0=new Float32Array(4);function _o(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ch(i,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;e0.set(n),i.uniformMatrix2fv(this.addr,!1,e0),gn(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;t0.set(n),i.uniformMatrix3fv(this.addr,!1,t0),gn(e,n)}}function s1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),gn(e,n)}}function r1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function hh(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hh(_0):r=v0,e.setTexture2D(t||r,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||M0,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hh(y0):r=w0,e.setTextureCube(t||r,s)}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||b0,s)}function x1(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function v1(i,t){i.uniform1fv(this.addr,t)}function _1(i,t){let e=_o(t,this.size,2);i.uniform2fv(this.addr,e)}function y1(i,t){let e=_o(t,this.size,3);i.uniform3fv(this.addr,e)}function b1(i,t){let e=_o(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){let e=_o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){let e=_o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S1(i,t){let e=_o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E1(i,t){i.uniform1iv(this.addr,t)}function T1(i,t){i.uniform2iv(this.addr,t)}function A1(i,t){i.uniform3iv(this.addr,t)}function R1(i,t){i.uniform4iv(this.addr,t)}function C1(i,t){i.uniform1uiv(this.addr,t)}function I1(i,t){i.uniform2uiv(this.addr,t)}function L1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function D1(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hh(_0):o=v0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N1(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||M0,r[o])}function U1(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hh(y0):o=w0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function F1(i,t,e){let n=this.cache,s=t.length,r=ch(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||b0,r[o])}function O1(i){switch(i){case 5126:return v1;case 35664:return _1;case 35665:return y1;case 35666:return b1;case 35674:return M1;case 35675:return w1;case 35676:return S1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return I1;case 36295:return L1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return F1}}var fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},pd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function n0(i,t){i.seq.push(t),i.map[t.id]=t}function B1(i,t,e){let n=i.name,s=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),o=hd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){n0(e,c===void 0?new fd(a,i,t):new pd(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new md(a),n0(e,h)),e=h}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function i0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k1=37297,z1=0;function H1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var s0=new Xt;function V1(i){de._getMatrix(s0,de.workingColorSpace,i);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function r0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H1(i.getShaderSource(t),a)}else return r}function G1(i,t){let e=V1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W1={[Hu]:"Linear",[Vu]:"Reinhard",[Gu]:"Cineon",[Wu]:"ACESFilmic",[Xu]:"AgX",[Yu]:"Neutral",[qu]:"Custom"};function q1(i,t){let e=W1[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new V;function X1(){de.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function $1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Da(i){return i!==""}function o0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(i){return i.replace(J1,K1)}function K1(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(j1,Q1)}function Q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ty={[_a]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Ys]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[zu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function oy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iy(e),h=ry(e),d=Y1(e),m=$1(r),v=s.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(M=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=gd(o),o=o0(o,e),o=a0(o,e),a=gd(a),a=o0(a,e),a=a0(a,e),o=l0(o),a=l0(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+M+o,T=f+p+a,_=i0(s,s.VERTEX_SHADER,y),S=i0(s,s.FRAGMENT_SHADER,T);s.attachShader(v,_),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",D=U.trim(),z=B.trim(),K=O.trim(),q=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,S);else{let X=r0(s,_,"vertex"),et=r0(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+X+`
`+et)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(z===""||K==="")&&(H=!1);H&&(C.diagnostics={runnable:q,programLog:D,vertexShader:{log:z,prefix:M},fragmentShader:{log:K,prefix:p}})}s.deleteShader(_),s.deleteShader(S),g=new xo(s,v),E=Z1(s,v)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,k1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}var ay=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vd(t),e.set(t,n)),n}},vd=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function ly(i){return i===$s||i===Ra||i===Ca}function cy(i,t,e,n,s,r){let o=new ta,a=new xd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,E,P,C,U,B){let O=C.fog,D=U.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=t.get(g.envMap||z,K),H=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let et=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,pt=et!==void 0?et.length:0,_t=0;D.morphAttributes.position!==void 0&&(_t=1),D.morphAttributes.normal!==void 0&&(_t=2),D.morphAttributes.color!==void 0&&(_t=3);let Ht,nt,gt,wt;if(H){let St=qi[H];Ht=St.vertexShader,nt=St.fragmentShader}else{Ht=g.vertexShader,nt=g.fragmentShader;let St=a.getVertexShaderStage(g),ne=a.getFragmentShaderStage(g);a.update(g,St,ne),gt=St.id,wt=ne.id}let Nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Yt=U.isInstancedMesh===!0,Qe=U.isBatchedMesh===!0,Ot=!!g.map,le=!!g.matcap,Re=!!q,oe=Re&&q.isPMREMTexture===!0,qe=!!g.aoMap,Pe=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,ge=!!g.normalMap,_e=!!g.displacementMap,ee=!!g.emissiveMap,Tn=!!g.metalnessMap,qn=!!g.roughnessMap,tn=g.anisotropy>0,Y=g.clearcoat>0,An=g.diffuseRoughness>0,Te=g.dispersion>0,Ue=g.retroreflectivity>0,vt=g.iridescence>0,Ze=g.sheen>0,Ut=g.transmission>0,F=tn&&!!g.anisotropyMap,b=Y&&!!g.clearcoatMap,x=Y&&!!g.clearcoatNormalMap,R=Y&&!!g.clearcoatRoughnessMap,L=An&&!!g.diffuseRoughnessMap,N=vt&&!!g.iridescenceMap,k=vt&&!!g.iridescenceThicknessMap,J=Ze&&!!g.sheenColorMap,G=Ze&&!!g.sheenRoughnessMap,Z=!!g.specularMap,st=!!g.specularColorMap,lt=!!g.specularIntensityMap,I=Ut&&!!g.transmissionMap,$=Ut&&!!g.thicknessMap,rt=!!g.gradientMap,ut=!!g.alphaMap,dt=g.alphaTest>0,ft=!!g.alphaHash,Ft=!!g.extensions,ct=Vi;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Zt=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Pt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:nt,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Qe,batchingColor:Qe&&U._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&U.instanceColor!==null,instancingMorph:Yt&&U.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:le,envMap:Re,envMapMode:Re&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?Zt.length-1:null,envMapSize:oe?Zt[0].width:null,aoMap:qe,lightMap:Pe,bumpMap:Vt,normalMap:ge,displacementMap:_e,emissiveMap:ee,normalMapObjectSpace:ge&&g.normalMapType===Ip,normalMapTangentSpace:ge&&g.normalMapType===th,packedNormalMap:ge&&g.normalMapType===th&&ly(g.normalMap.format),metalnessMap:Tn,roughnessMap:qn,anisotropy:tn,anisotropyMap:F,clearcoat:Y,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:An,diffuseRoughnessMap:L,dispersion:Te,retroreflection:Ue,iridescence:vt,iridescenceMap:N,iridescenceThicknessMap:k,sheen:Ze,sheenColorMap:J,sheenRoughnessMap:G,specularMap:Z,specularColorMap:st,specularIntensityMap:lt,transmission:Ut,transmissionMap:I,thicknessMap:$,gradientMap:rt,opaque:g.transparent===!1&&g.blending===po&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:g.combine,mapUv:Ot&&m(g.map.channel),aoMapUv:qe&&m(g.aoMap.channel),lightMapUv:Pe&&m(g.lightMap.channel),bumpMapUv:Vt&&m(g.bumpMap.channel),normalMapUv:ge&&m(g.normalMap.channel),displacementMapUv:_e&&m(g.displacementMap.channel),emissiveMapUv:ee&&m(g.emissiveMap.channel),metalnessMapUv:Tn&&m(g.metalnessMap.channel),roughnessMapUv:qn&&m(g.roughnessMap.channel),anisotropyMapUv:F&&m(g.anisotropyMap.channel),clearcoatMapUv:b&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:N&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:k&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:J&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:G&&m(g.sheenRoughnessMap.channel),specularMapUv:Z&&m(g.specularMap.channel),specularColorMapUv:st&&m(g.specularColorMap.channel),specularIntensityMapUv:lt&&m(g.specularIntensityMap.channel),transmissionMapUv:I&&m(g.transmissionMap.channel),thicknessMapUv:$&&m(g.thicknessMap.channel),alphaMapUv:ut&&m(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||tn),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ot||ut),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&ge===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Ce,decodeVideoTextureEmissive:ee&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===Vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ft&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&g.extensions.multiDraw===!0||Qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function M(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)E.push(P),E.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(p(E,g),f(E,g)),E.push(g.customProgramCacheKey),E.join()}function p(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function f(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let E=d[g.type],P;if(E){let C=qi[E];P=La.clone(C.uniforms)}else P=g.uniforms;return P}function T(g,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new oy(i,E,g,s),c.push(P),u.set(E,P)),P}function _(g){if(--g.usedTimes===0){let E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function hy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function h0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function u0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,v,M,p,f){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:v,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:f},i[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=v,y.materialVariant=o(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=p,y.group=f),t++,y}function l(d,m,v,M,p,f,y){y.reversedDepth===!0&&(p=-p);let T=a(d,m,v,M,p,f);v.transmission>0?n.push(T):v.transparent===!0?s.push(T):e.push(T)}function c(d,m,v,M,p,f){let y=a(d,m,v,M,p,f);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,m){e.length>1&&e.sort(d||uy),n.length>1&&n.sort(m||h0),s.length>1&&s.sort(m||h0)}function h(){for(let d=t,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new u0,i.set(n,[o])):s>=r.length?(o=new u0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Wt};break;case"SpotLight":e={position:new V,direction:new V,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new fy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Gt,o=new Gt;function a(c){let u=0,h=0,d=0,m=0,v=0,M=0,p=0,f=0,y=0,T=0,_=0,S=0,w=0,g=0,E=0,P=0;c.sort(gy);for(let U=0,B=c.length;U<B;U++){let O=c[U],D=O.color,z=O.intensity,K=O.distance,q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===$s?q=O.shadow.map.texture:q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=D.r*z,h+=D.g*z,d+=D.b*z;else if(O.isSunLight){let H=t.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,et=e.get(O);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=et,n.sunShadowMap[v]=q;let pt=X.getViewportCount();for(let _t=0;_t<pt;_t++)n.sunShadowMatrix[M+_t]=X.getMatrix(_t),n.sunShadowCascade[M+_t]=X._cascadeData[_t];M+=pt,v++}n.sun[m]=H,m++}else if(O.isDirectionalLight){let H=t.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,et=e.get(O);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=O.shadow.matrix,S++}n.directional[p]=H,p++}else if(O.isSpotLight){let H=t.get(O);H.position.setFromMatrixPosition(O.matrixWorld),H.color.copy(D).multiplyScalar(z),H.distance=K,H.coneCos=Math.cos(O.angle),H.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),H.decay=O.decay,n.spot[y]=H;let X=O.shadow;if(O.map&&(n.spotLightMap[E]=O.map,E++,X.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[y]=X.matrix,O.castShadow){let et=e.get(O);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=q,g++}y++}else if(O.isRectAreaLight){let H=t.get(O);H.color.copy(D).multiplyScalar(z),H.halfWidth.set(O.width*.5,0,0),H.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=H,T++}else if(O.isPointLight){let H=t.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),H.distance=O.distance,H.decay=O.decay,O.castShadow){let X=O.shadow,et=e.get(O);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[f]=et,n.pointShadowMap[f]=q,n.pointShadowMatrix[f]=O.shadow.matrix,w++}n.point[f]=H,f++}else if(O.isHemisphereLight){let H=t.get(O);H.skyColor.copy(O.color).multiplyScalar(z),H.groundColor.copy(O.groundColor).multiplyScalar(z),n.hemi[_]=H,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==f||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==_||C.numSunShadows!==v||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==g||C.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=f,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=p,C.pointLength=f,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=_,C.numSunShadows=v,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=g,C.numSpotMaps=E,n.version=my++)}function l(c,u){let h=0,d=0,m=0,v=0,M=0,p=0,f=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let _=c[y];if(_.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),h++}else if(_.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(_.isSpotLight){let S=n.spot[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),v++}else if(_.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),m++}else if(_.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),p++}}}return{setup:a,setupView:l,state:n}}function d0(i){let t=new xy(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new d0(i),t.set(s,[a])):r>=o.length?(a=new d0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`,by=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],My=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],f0=new Gt,Pa=new V,ud=new V;function wy(i,t,e){let n=new Bs,s=new At,r=new At,o=new xe,a=new fa,l=new pa,c={},u=e.maxTextureSize,h={[qs]:Vn,[Vn]:qs,[bn]:bn},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new on;v.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new me(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let f=this.type;this.render=function(w,g,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===cp&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(vr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=f!==this.type;O&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=w.length;D<z;D++){let K=w[D],q=K.shadow;if(q===void 0){kt("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let H=q.getFrameExtents();s.multiply(H),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,q.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===fo){if(K.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new pn(s.x,s.y,{format:$s,type:cn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new Ti(s.x,s.y,Nn),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=Oi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Je,q.map.depthTexture.magFilter=Je}else K.isPointLight?(q.map=new Na(s.x),q.map.depthTexture=new ca(s.x,ni)):(q.map=new pn(s.x,s.y),q.map.depthTexture=new Ti(s.x,s.y,ni)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=Oi,this.type===_a?(q.map.depthTexture.compareFunction=X?id:nd,q.map.depthTexture.minFilter=Xe,q.map.depthTexture.magFilter=Xe):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Je,q.map.depthTexture.magFilter=Je);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let et=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,E);let pt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let _t=0;_t<et;_t++){let Ht=q.getCamera(_t);if(K.isPointLight){let nt=q.camera,gt=q.matrix,wt=K.distance||nt.far;wt!==nt.far&&(nt.far=wt,nt.updateProjectionMatrix()),Pa.setFromMatrixPosition(K.matrixWorld),nt.position.copy(Pa),ud.copy(nt.position),ud.add(by[_t]),nt.up.copy(My[_t]),nt.lookAt(ud),nt.updateMatrixWorld(),gt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),f0.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(f0,nt.coordinateSystem,nt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(q.map),i.clear());let nt=q.getViewport(_t);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),B.viewport(o)}n=q.getFrustum(_t),_(g,E,Ht,K,pt,this.type)}q.isPointLightShadow!==!0&&this.type===fo&&y(q,E),q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,U)};function y(w,g){let E=t.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new pn(s.x,s.y,{format:$s,type:cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,E,d,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,E,m,M,null)}function T(w,g,E,P){let C=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=C.uuid,O=g.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let z=D[O];z===void 0&&(z=C.clone(),D[O]=z,g.addEventListener("dispose",S)),C=z}if(C.visible=g.visible,C.wireframe=g.wireframe,P===fo?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:h[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=E}return C}function _(w,g,E,P,C,U){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===fo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=t.update(w),z=w.material;if(Array.isArray(z)){let K=D.groups;for(let q=0,H=K.length;q<H;q++){let X=K[q],et=z[X.materialIndex];if(et&&et.visible){let pt=T(w,et,P,U);w.onBeforeShadow(i,w,g,E,D,pt,X),i.renderBufferDirect(E,null,D,pt,w,X),w.onAfterShadow(i,w,g,E,D,pt,X)}}}else if(z.visible){let K=T(w,z,P,U);w.onBeforeShadow(i,w,g,E,D,K,null),i.renderBufferDirect(E,null,D,K,w,null),w.onAfterShadow(i,w,g,E,D,K,null)}}let O=w.children;for(let D=0,z=O.length;D<z;D++)_(O[D],g,E,P,C,U)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Sy(i,t){function e(){let I=!1,$=new xe,rt=null,ut=new xe(0,0,0,0);return{setMask:function(dt){rt!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),rt=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ft,Ft,ct,Zt){Zt===!0&&(dt*=ct,ft*=ct,Ft*=ct),$.set(dt,ft,Ft,ct),ut.equals($)===!1&&(i.clearColor(dt,ft,Ft,ct),ut.copy($))},reset:function(){I=!1,rt=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,rt=null,ut=null,dt=null;return{setReversed:function(ft){if($!==ft){let Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),$=ft;let ct=dt;dt=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(ft){ft?Mt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(ft){rt!==ft&&!I&&(i.depthMask(ft),rt=ft)},setFunc:function(ft){if($&&(ft=zp[ft]),ut!==ft){switch(ft){case Wl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=ft}},setLocked:function(ft){I=ft},setClear:function(ft){dt!==ft&&(dt=ft,$&&(ft=1-ft),i.clearDepth(ft))},reset:function(){I=!1,rt=null,ut=null,dt=null,$=!1}}}function s(){let I=!1,$=null,rt=null,ut=null,dt=null,ft=null,Ft=null,ct=null,Zt=null;return{setTest:function(Pt){I||(Pt?Mt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Pt){$!==Pt&&!I&&(i.stencilMask(Pt),$=Pt)},setFunc:function(Pt,St,ne){(rt!==Pt||ut!==St||dt!==ne)&&(i.stencilFunc(Pt,St,ne),rt=Pt,ut=St,dt=ne)},setOp:function(Pt,St,ne){(ft!==Pt||Ft!==St||ct!==ne)&&(i.stencilOp(Pt,St,ne),ft=Pt,Ft=St,ct=ne)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Zt!==Pt&&(i.clearStencil(Pt),Zt=Pt)},reset:function(){I=!1,$=null,rt=null,ut=null,dt=null,ft=null,Ft=null,ct=null,Zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},m=new WeakMap,v=[],M=null,p=!1,f=null,y=null,T=null,_=null,S=null,w=null,g=null,E=new Wt(0,0,0),P=0,C=!1,U=null,B=null,O=null,D=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=H>=2);let et=null,pt={},_t=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),nt=new xe().fromArray(_t),gt=new xe().fromArray(Ht);function wt(I,$,rt,ut){let dt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(I,ft),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<rt;Ft++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D($+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ft}let Nt={};Nt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Qr),ge(!1),_e(Fu),Mt(i.CULL_FACE),Pe(vr);function Mt(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Yt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Qe(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function Ot(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function le(I,$){let rt=v,ut=!1;if(I){rt=m.get($),rt===void 0&&(rt=[],m.set($,rt));let dt=I.textures;if(rt.length!==dt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ft=dt.length;ft<Ft;ft++)rt[ft]=i.COLOR_ATTACHMENT0+ft;rt.length=dt.length,ut=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(rt)}function Re(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let oe={[_r]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};oe[dp]=i.MIN,oe[gc]=i.MAX;let qe={[fp]:i.ZERO,[Hi]:i.ONE,[pp]:i.SRC_COLOR,[ku]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(I,$,rt,ut,dt,ft,Ft,ct,Zt,Pt){if(I===vr){p===!0&&(Yt(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),I!==Xs){if(I!==f||Pt!==C){if((y!==_r||S!==_r)&&(i.blendEquation(i.FUNC_ADD),y=_r,S=_r),Pt)switch(I){case po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}T=null,_=null,w=null,g=null,E.set(0,0,0),P=0,f=I,C=Pt}return}dt=dt||$,ft=ft||rt,Ft=Ft||ut,($!==y||dt!==S)&&(i.blendEquationSeparate(oe[$],oe[dt]),y=$,S=dt),(rt!==T||ut!==_||ft!==w||Ft!==g)&&(i.blendFuncSeparate(qe[rt],qe[ut],qe[ft],qe[Ft]),T=rt,_=ut,w=ft,g=Ft),(ct.equals(E)===!1||Zt!==P)&&(i.blendColor(ct.r,ct.g,ct.b,Zt),E.copy(ct),P=Zt),f=I,C=!1}function Vt(I,$){I.side===bn?Yt(i.CULL_FACE):Mt(i.CULL_FACE);let rt=I.side===Vn;$&&(rt=!rt),ge(rt),I.blending===po&&I.transparent===!1?Pe(vr):Pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;a.setTest(ut),ut&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Tn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function _e(I){I!==ap?(Mt(i.CULL_FACE),I!==B&&(I===Fu?i.cullFace(i.BACK):I===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),B=I}function ee(I){I!==O&&(q&&i.lineWidth(I),O=I)}function Tn(I,$,rt){I?(Mt(i.POLYGON_OFFSET_FILL),(D!==$||z!==rt)&&(D=$,z=rt,o.getReversed()&&($=-$,rt=-rt),i.polygonOffset($,rt))):Yt(i.POLYGON_OFFSET_FILL)}function qn(I){I?Mt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function tn(I){I===void 0&&(I=i.TEXTURE0+K-1),et!==I&&(i.activeTexture(I),et=I)}function Y(I,$,rt){rt===void 0&&(et===null?rt=i.TEXTURE0+K-1:rt=et);let ut=pt[rt];ut===void 0&&(ut={type:void 0,texture:void 0},pt[rt]=ut),(ut.type!==I||ut.texture!==$)&&(et!==rt&&(i.activeTexture(rt),et=rt),i.bindTexture(I,$||Nt[I]),ut.type=I,ut.texture=$)}function An(){let I=pt[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function vt(){try{i.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function b(){try{i.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function R(){try{i.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function L(){try{i.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function N(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function k(I,$){h[I]!==$&&(i.pixelStorei(I,$),h[I]=$)}function J(I){nt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),nt.copy(I))}function G(I){gt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function Z(I,$){let rt=c.get($);rt===void 0&&(rt=new WeakMap,c.set($,rt));let ut=rt.get(I);ut===void 0&&(ut=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ut,ut),rt.set(I,ut))}function st(I,$,rt){let dt=c.get($).get(I);l[dt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,rt),l[dt]=rt)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},et=null,pt={},d={},l={},m=new WeakMap,v=[],M=null,p=!1,f=null,y=null,T=null,_=null,S=null,w=null,g=null,E=new Wt(0,0,0),P=0,C=!1,U=null,B=null,O=null,D=null,z=null,nt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Yt,bindFramebuffer:Qe,getBoundFramebuffer:Ot,drawBuffers:le,useProgram:Re,setBlending:Pe,setMaterial:Vt,setFlipSided:ge,setCullFace:_e,setLineWidth:ee,setPolygonOffset:Tn,setScissorTest:qn,activeTexture:tn,bindTexture:Y,unbindTexture:An,compressedTexImage2D:Te,compressedTexImage3D:Ue,texImage2D:R,texImage3D:L,pixelStorei:k,getParameter:N,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:b,texStorage3D:x,texSubImage2D:vt,texSubImage3D:Ze,compressedTexSubImage2D:Ut,compressedTexSubImage3D:F,scissor:J,viewport:G,reset:lt}}function Ey(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,h=new Set,d,m=new WeakMap,v=new Set,M=new FinalizationRegistry(b=>v.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return p?new OffscreenCanvas(b,x):Ko("canvas")}function y(b,x,R){let L=1,N=F(b);if((N.width>R||N.height>R)&&(L=R/Math.max(N.width,N.height)),L<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let k=Math.floor(L*N.width),J=Math.floor(L*N.height);d===void 0&&(d=f(k,J));let G=x?f(k,J):d;return G.width=k,G.height=J,G.getContext("2d").drawImage(b,0,0,k,J),kt("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+k+"x"+J+")."),G}else return"data"in b&&kt("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),b;return b}function T(b){return b.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function _(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,x,R,L,N,k=!1){if(b!==null){if(i[b]!==void 0)return i[b];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let J;L&&(J=t.get("EXT_texture_norm16"),J||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=x;if(x===i.RED&&(R===i.FLOAT&&(G=i.R32F),R===i.HALF_FLOAT&&(G=i.R16F),R===i.UNSIGNED_BYTE&&(G=i.R8),R===i.UNSIGNED_SHORT&&J&&(G=J.R16_EXT),R===i.SHORT&&J&&(G=J.R16_SNORM_EXT)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.R8UI),R===i.UNSIGNED_SHORT&&(G=i.R16UI),R===i.UNSIGNED_INT&&(G=i.R32UI),R===i.BYTE&&(G=i.R8I),R===i.SHORT&&(G=i.R16I),R===i.INT&&(G=i.R32I)),x===i.RG&&(R===i.FLOAT&&(G=i.RG32F),R===i.HALF_FLOAT&&(G=i.RG16F),R===i.UNSIGNED_BYTE&&(G=i.RG8),R===i.UNSIGNED_SHORT&&J&&(G=J.RG16_EXT),R===i.SHORT&&J&&(G=J.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RG8UI),R===i.UNSIGNED_SHORT&&(G=i.RG16UI),R===i.UNSIGNED_INT&&(G=i.RG32UI),R===i.BYTE&&(G=i.RG8I),R===i.SHORT&&(G=i.RG16I),R===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RGB8UI),R===i.UNSIGNED_SHORT&&(G=i.RGB16UI),R===i.UNSIGNED_INT&&(G=i.RGB32UI),R===i.BYTE&&(G=i.RGB8I),R===i.SHORT&&(G=i.RGB16I),R===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),R===i.UNSIGNED_INT&&(G=i.RGBA32UI),R===i.BYTE&&(G=i.RGBA8I),R===i.SHORT&&(G=i.RGBA16I),R===i.INT&&(G=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_SHORT&&J&&(G=J.RGB16_EXT),R===i.SHORT&&J&&(G=J.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),x===i.RGBA){let Z=k?Jo:de.getTransfer(N);R===i.FLOAT&&(G=i.RGBA32F),R===i.HALF_FLOAT&&(G=i.RGBA16F),R===i.UNSIGNED_BYTE&&(G=Z===Ce?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&J&&(G=J.RGBA16_EXT),R===i.SHORT&&J&&(G=J.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function g(b,x){let R;return b?x===null||x===ni||x===yr?R=i.DEPTH24_STENCIL8:x===Nn?R=i.DEPTH32F_STENCIL8:x===mo&&(R=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===yr?R=i.DEPTH_COMPONENT24:x===Nn?R=i.DEPTH_COMPONENT32F:x===mo&&(R=i.DEPTH_COMPONENT16),R}function E(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Je&&b.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function P(b){let x=new WeakRef(b);n.get(b).__ref=x,v.add(x),M.register(b,x,x)}function C(b){let x=n.get(b).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function U(b){O(b.target)}function B(b){D(b.target)}function O(b){b.removeEventListener("dispose",U),C(b),K(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function D(b){b.removeEventListener("dispose",B),C(b),H(b)}function z(){for(let b of v){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):O(x))}v.clear(),h.clear()}function K(b){let x=n.get(b);if(x.__webglInit===void 0)return;let R=b.source,L=m.get(R);if(L){let N=L[x.__cacheKey];N.usedTimes--,N.usedTimes===0&&q(b),Object.keys(L).length===0&&m.delete(R)}n.remove(b)}function q(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let R=b.source,L=m.get(R);delete L[x.__cacheKey],o.memory.textures--}function H(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=b.depthTexture;if(R&&R.renderTarget===b&&O(R),b.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(x.__webglFramebuffer[N]))for(let k=0;k<x.__webglFramebuffer[N].length;k++)i.deleteFramebuffer(x.__webglFramebuffer[N][k]);else i.deleteFramebuffer(x.__webglFramebuffer[N]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[N])}else{if(Array.isArray(x.__webglFramebuffer))for(let N=0;N<x.__webglFramebuffer.length;N++)i.deleteFramebuffer(x.__webglFramebuffer[N]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let N=0;N<x.__webglColorRenderbuffer.length;N++)x.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[N]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=b.textures;for(let N=0,k=L.length;N<k;N++){let J=n.get(L[N]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(L[N])}n.remove(b)}let X=0;function et(){X=0}function pt(){return X}function _t(b){X=b}function Ht(){let b=X;return b>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,b}function nt(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function gt(b,x){let R=n.get(b);if(b.isVideoTexture&&Ze(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&R.__version!==b.version){let L=b.image;if(L===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(R,b,x);return}}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function wt(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Pe(R,b,x);return}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function Nt(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Pe(R,b,x);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function Mt(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){Vt(R,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let Yt={[hs]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},Qe={[Je]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[Rp]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Ot={[Pp]:i.NEVER,[sd]:i.ALWAYS,[Dp]:i.LESS,[nd]:i.LEQUAL,[Np]:i.EQUAL,[id]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function le(b,x){let R=x.magFilter,L=x.minFilter;if(x.type===Nn&&x.format!==Oi&&x.format!==Gi&&t.has("OES_texture_float_linear")===!1&&((R!==Je||L!==Je&&L!==xc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=Je,L=L!==Je&&L!==Xe&&x.mipmaps.length>0?xc:Je),i.texParameteri(b,i.TEXTURE_WRAP_S,Yt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Yt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Yt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Qe[R]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Qe[L]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Je||x.minFilter!==Zu&&x.minFilter!==vs||x.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Re(b,x){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",U),P(x));let L=x.source,N=m.get(L);N===void 0&&(N={},m.set(L,N));let k=nt(x);if(k!==b.__cacheKey){N[k]===void 0&&(N[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),N[k].usedTimes++;let J=N[b.__cacheKey];J!==void 0&&(N[b.__cacheKey].usedTimes--,J.usedTimes===0&&q(x)),b.__cacheKey=k,b.__webglTexture=N[k].texture}return R}function oe(b,x,R){return Math.floor(Math.floor(b/R)/x)}function qe(b,x,R,L){let k=b.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,L,x.data);else{k.sort((lt,I)=>lt.start-I.start);let J=0;for(let lt=1;lt<k.length;lt++){let I=k[J],$=k[lt],rt=I.start+I.count,ut=oe($.start,x.width,4),dt=oe(I.start,x.width,4);$.start<=rt+1&&ut===dt&&oe($.start+$.count-1,x.width,4)===ut?I.count=Math.max(I.count,$.start+$.count-I.start):(++J,k[J]=$)}k.length=J+1;let G=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let lt=0,I=k.length;lt<I;lt++){let $=k[lt],rt=Math.floor($.start/4),ut=Math.ceil($.count/4),dt=rt%x.width,ft=Math.floor(rt/x.width),Ft=ut,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,dt,ft,Ft,ct,R,L,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,G),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Pe(b,x,R){let L=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(L=i.TEXTURE_3D);let N=Re(b,x),k=x.source;e.bindTexture(L,b.__webglTexture,i.TEXTURE0+R);let J=n.get(k);if(k.version!==J.__version||N===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ct=de.getPrimaries(de.workingColorSpace),Zt=x.colorSpace===_s?null:de.getPrimaries(x.colorSpace),Pt=x.colorSpace===_s||ct===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=y(x.image,!1,s.maxTextureSize);Z=Ut(x,Z);let st=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),I=w(x.internalFormat,st,lt,x.normalized,x.colorSpace,x.isVideoTexture);le(L,x);let $,rt=x.mipmaps,ut=x.isVideoTexture!==!0,dt=J.__version===void 0||N===!0,ft=k.dataReady,Ft=E(x,Z);if(x.isDepthTexture)I=g(x.format===Gi,x.type),dt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,st,lt,null));else if(x.isDataTexture)if(rt.length>0){ut&&dt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,rt[0].width,rt[0].height);for(let ct=0,Zt=rt.length;ct<Zt;ct++)$=rt[ct],ut?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,st,lt,$.data):e.texImage2D(i.TEXTURE_2D,ct,I,$.width,$.height,0,st,lt,$.data);x.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,Z.width,Z.height),ft&&qe(x,Z,st,lt)):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,st,lt,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,I,rt[0].width,rt[0].height,Z.depth);for(let ct=0,Zt=rt.length;ct<Zt;ct++)if($=rt[ct],x.format!==Sn)if(st!==null)if(ut){if(ft)if(x.layerUpdates.size>0){let Pt=cd($.width,$.height,x.format,x.type);for(let St of x.layerUpdates){let ne=$.data.subarray(St*Pt/$.data.BYTES_PER_ELEMENT,(St+1)*Pt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,St,$.width,$.height,1,st,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Z.depth,st,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,I,$.width,$.height,Z.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Z.depth,st,lt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,I,$.width,$.height,Z.depth,0,st,lt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,rt[0].width,rt[0].height);for(let ct=0,Zt=rt.length;ct<Zt;ct++)$=rt[ct],x.format!==Sn?st!==null?ut?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,st,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,I,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,$.width,$.height,st,lt,$.data):e.texImage2D(i.TEXTURE_2D,ct,I,$.width,$.height,0,st,lt,$.data)}else if(x.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,I,Z.width,Z.height,Z.depth),ft)if(x.layerUpdates.size>0){let ct=cd(Z.width,Z.height,x.format,x.type);for(let Zt of x.layerUpdates){let Pt=Z.data.subarray(Zt*ct/Z.data.BYTES_PER_ELEMENT,(Zt+1)*ct/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,Z.width,Z.height,1,st,lt,Pt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,lt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,st,lt,Z.data);else if(x.isData3DTexture)ut?(dt&&e.texStorage3D(i.TEXTURE_3D,Ft,I,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,lt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,st,lt,Z.data);else if(x.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(i.TEXTURE_2D,Ft,I,Z.width,Z.height);else{let ct=Z.width,Zt=Z.height;for(let Pt=0;Pt<Ft;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,I,ct,Zt,0,st,lt,null),ct>>=1,Zt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ct){ct.appendChild(Z),h.add(x),ct.onpaint=ne=>{let an=ne.changedElements;for(let _i of h)an.includes(_i.image)&&(_i.needsUpdate=!0)},ct.requestPaint();return}let Zt;try{Zt=ct.getElementImageDefaultSize(Z)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ct.requestPaint();return}let Pt=Math.ceil(Zt.width),St=Math.ceil(Zt.height);if(Pt===0||St===0)return;(dt||b.__width!==Pt||b.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Pt,b.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Pt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&dt){let ct=F(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,I,ct.width,ct.height)}for(let ct=0,Zt=rt.length;ct<Zt;ct++)$=rt[ct],ut?ft&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,st,lt,$):e.texImage2D(i.TEXTURE_2D,ct,I,st,lt,$);x.generateMipmaps=!1}else if(ut){if(dt){let ct=F(Z);e.texStorage2D(i.TEXTURE_2D,Ft,I,ct.width,ct.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,lt,Z)}else e.texImage2D(i.TEXTURE_2D,0,I,st,lt,Z);T(x)&&x.mipmapsAutoUpdate===!0&&_(L),J.__version=k.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Vt(b,x,R){if(x.image.length!==6)return;let L=Re(b,x),N=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let k=n.get(N);if(N.version!==k.__version||L===!0){e.activeTexture(i.TEXTURE0+R);let J=de.getPrimaries(de.workingColorSpace),G=x.colorSpace===_s?null:de.getPrimaries(x.colorSpace),Z=x.colorSpace===_s||J===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let St=0;St<6;St++)!st&&!lt?I[St]=y(x.image[St],!0,s.maxCubemapSize):I[St]=lt?x.image[St].image:x.image[St],I[St]=Ut(x,I[St]);let $=I[0],rt=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),dt=w(x.internalFormat,rt,ut,x.normalized,x.colorSpace),ft=x.isVideoTexture!==!0,Ft=k.__version===void 0||L===!0,ct=N.dataReady,Zt=E(x,$);le(i.TEXTURE_CUBE_MAP,x);let Pt;if(x.isDepthTexture){if(dt=g(x.format===Gi,x.type),Ft)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,$.width,$.height,0,rt,ut,null)}else if(st){ft&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,dt,$.width,$.height);for(let St=0;St<6;St++){Pt=I[St].mipmaps;for(let ne=0;ne<Pt.length;ne++){let an=Pt[ne];x.format!==Sn?rt!==null?ft?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,an.width,an.height,rt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,dt,an.width,an.height,0,an.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,an.width,an.height,rt,ut,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,dt,an.width,an.height,0,rt,ut,an.data)}}}else{if(Pt=x.mipmaps,ft&&Ft){Pt.length>0&&Zt++;let St=F(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,dt,St.width,St.height)}for(let St=0;St<6;St++)if(lt){ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,I[St].width,I[St].height,rt,ut,I[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,I[St].width,I[St].height,0,rt,ut,I[St].data);for(let ne=0;ne<Pt.length;ne++){let _i=Pt[ne].image[St].image;ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,_i.width,_i.height,rt,ut,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,dt,_i.width,_i.height,0,rt,ut,_i.data)}}else{ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ut,I[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,rt,ut,I[St]);for(let ne=0;ne<Pt.length;ne++){let an=Pt[ne];ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,rt,ut,an.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,dt,rt,ut,an.image[St])}}}T(x)&&x.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),k.__version=N.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ge(b,x,R,L,N,k){let J=r.convert(R.format,R.colorSpace),G=r.convert(R.type),Z=w(R.internalFormat,J,G,R.normalized,R.colorSpace),st=n.get(x),lt=n.get(R);if(lt.__renderTarget=x,!st.__hasExternalTextures){let I=Math.max(1,x.width>>k),$=Math.max(1,x.height>>k);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,k,Z,I,$,x.depth,0,J,G,null):e.texImage2D(N,k,Z,I,$,0,J,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,N,lt.__webglTexture,0,Ue(x)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,N,lt.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(b,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let L=x.depthTexture,N=L&&L.isDepthTexture?L.type:null,k=g(x.stencilBuffer,N),J=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(x),k,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(x),k,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,k,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,b)}else{let L=x.textures;for(let N=0;N<L.length;N++){let k=L[N],J=r.convert(k.format,k.colorSpace),G=r.convert(k.type),Z=w(k.internalFormat,J,G,k.normalized,k.colorSpace);vt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(x),Z,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(b,x,R){let L=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(x.depthTexture);N.__renderTarget=x;let k=L?x.depthTexture.image[0]:x.depthTexture.image;(!N.__webglTexture||k.width!==x.width||k.height!==x.height)&&(k.width=x.width,k.height=x.height,x.depthTexture.needsUpdate=!0),L?Mt(x.depthTexture,0):gt(x.depthTexture,0);let J=N.__webglTexture,G=Ue(x),Z=L?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,st=x.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Oi)vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,J,0);else if(x.depthTexture.format===Gi)vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Z,J,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,st,Z,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(b){let x=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let L=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),L){let N=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,L.removeEventListener("dispose",N)};L.addEventListener("dispose",N),x.__depthDisposeCallback=N}x.__boundDepthTexture=L}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let L=0;L<6;L++)ee(x.__webglFramebuffer[L],b,L);else b.texture.mipmaps.length>0?ee(x.__webglFramebuffer[0],b,0):ee(x.__webglFramebuffer,b,0);else if(R){x.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[L]),x.__webglDepthbuffer[L]===void 0)x.__webglDepthbuffer[L]=i.createRenderbuffer(),_e(x.__webglDepthbuffer[L],b,!1);else{let N=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=x.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,k)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),_e(x.__webglDepthbuffer,b,!1);else{let N=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(b,x,R){let L=n.get(b);x!==void 0&&ge(L.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Tn(b)}function tn(b){let x=b.texture,R=n.get(b),L=n.get(x);b.addEventListener("dispose",B),P(b);let N=b.textures,k=b.isWebGLCubeRenderTarget===!0,J=N.length>1;if(J||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=x.version,o.memory.textures++),k){R.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps.length>0){R.__webglFramebuffer[G]=[];for(let Z=0;Z<x.mipmaps.length;Z++)R.__webglFramebuffer[G][Z]=i.createFramebuffer()}else R.__webglFramebuffer[G]=i.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)R.__webglFramebuffer[G]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(J)for(let G=0,Z=N.length;G<Z;G++){let st=n.get(N[G]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&vt(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let G=0;G<N.length;G++){let Z=N[G];R.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[G]);let st=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),I=w(Z.internalFormat,st,lt,Z.normalized,Z.colorSpace,b.isXRRenderTarget===!0),$=Ue(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,R.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(R.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),le(i.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ge(R.__webglFramebuffer[G][Z],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z);else ge(R.__webglFramebuffer[G],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);T(x)?_(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(J){for(let G=0,Z=N.length;G<Z;G++){let st=N[G],lt=n.get(st),I=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,lt.__webglTexture),le(I,st),ge(R.__webglFramebuffer,b,st,i.COLOR_ATTACHMENT0+G,I,0),T(st)&&_(I)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(G=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,L.__webglTexture),le(G,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ge(R.__webglFramebuffer[Z],b,x,i.COLOR_ATTACHMENT0,G,Z);else ge(R.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,G,0);T(x)?_(G):x.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Tn(b)}function Y(b){let x=b.textures;for(let R=0,L=x.length;R<L;R++){let N=x[R];if(T(N)&&N.mipmapsAutoUpdate===!0){let k=S(b),J=n.get(N).__webglTexture;e.bindTexture(k,J),_(k),e.unbindTexture()}}}let An=[];function Te(b){if(b.samples>0){if(vt(b)===!1){let x=b.textures,R=b.width,L=b.height,N=i.COLOR_BUFFER_BIT,k=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(b),G=x.length>1;if(G)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let st=0;st<x.length;st++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,R,L,0,0,R,L,N,i.NEAREST),l===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+st),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&An.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ue(b){return Math.min(s.maxSamples,b.samples)}function vt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ze(b){let x=o.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Ut(b,x){let R=b.colorSpace,L=b.format,N=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==mr&&R!==_s&&(de.getTransfer(R)===Ce?(L!==Sn||N!==Zn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",R)),x}function F(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=et,this.getTextureUnits=pt,this.setTextureUnits=_t,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=qn,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=vt,this.dispose=z}function Ty(i,t){function e(n,s=_s){let r,o=de.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===Sn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Sa||n===Ea||n===Ta||n===Aa)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Ic||n===Lc||n===Pc||n===Ra||n===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Zc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===jc||n===Ca||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,v=null,M=typeof XRWebGLBinding<"u",p=new _d,f={},y=e.getContextAttributes(),T=null,_=null,S=[],w=[],g=new At,E=null,P=null,C=new wn;C.viewport=new xe;let U=new wn;U.viewport=new xe;let B=[C,U],O=new mc,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let gt=S[nt];return gt===void 0&&(gt=new io,S[nt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(nt){let gt=S[nt];return gt===void 0&&(gt=new io,S[nt]=gt),gt.getGripSpace()},this.getHand=function(nt){let gt=S[nt];return gt===void 0&&(gt=new io,S[nt]=gt),gt.getHandSpace()};function K(nt){let gt=w.indexOf(nt.inputSource);if(gt===-1)return;let wt=S[gt];wt!==void 0&&(wt.update(nt.inputSource,nt.frame,c||o),wt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",H);for(let nt=0;nt<S.length;nt++){let gt=w[nt];gt!==null&&(w[nt]=null,S[nt].disconnect(gt))}D=null,z=null,p.reset();for(let nt in f)delete f[nt];if(t.setRenderTarget(T),m=null,d=null,h=null,s=null,_=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),P!==null){let nt=P.camera;nt.fov=P.fov,nt.zoom=P.zoom,nt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?Gi:Oi,Nt=y.stencil?yr:ni);let Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:Sn,type:Zn,depthTexture:new Ti(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new pn(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(nt){for(let gt=0;gt<nt.removed.length;gt++){let wt=nt.removed[gt],Nt=w.indexOf(wt);Nt>=0&&(w[Nt]=null,S[Nt].disconnect(wt))}for(let gt=0;gt<nt.added.length;gt++){let wt=nt.added[gt],Nt=w.indexOf(wt);if(Nt===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=w.length){w.push(wt),Nt=Yt;break}else if(w[Yt]===null){w[Yt]=wt,Nt=Yt;break}if(Nt===-1)break}let Mt=S[Nt];Mt&&Mt.connect(wt)}}function X(nt,gt){gt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(gt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let gt=nt.near,wt=nt.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),O.near=U.near=C.near=gt,O.far=U.far=C.far=wt,(D!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,z=O.far),O.layers.mask=nt.layers.mask|6,C.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let Nt=nt.parent,Mt=O.cameras;X(O,Nt);for(let Yt=0;Yt<Mt.length;Yt++)X(Mt[Yt],Nt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&nt.isPerspectiveCamera&&(P={camera:nt,fov:nt.fov,zoom:nt.zoom}),et(nt,O,Nt)};function et(nt,gt,wt){wt===null?nt.matrix.copy(gt.matrixWorld):(nt.matrix.copy(wt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(gt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(gt.projectionMatrix),nt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Ql*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(nt){return f[nt]};let pt=null;function _t(nt,gt){if(u=gt.getViewerPose(c||o),v=gt,u!==null){let wt=u.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let Nt=!1;wt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let Ot=0;Ot<wt.length;Ot++){let le=wt[Ot],Re=null;if(m!==null)Re=m.getViewport(le);else{let qe=h.getViewSubImage(d,le);Re=qe.viewport,Ot===0&&(t.setRenderTargetTextures(_,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(_))}let oe=B[Ot];oe===void 0&&(oe=new wn,oe.layers.enable(Ot),oe.viewport=new xe,B[Ot]=oe),oe.matrix.fromArray(le.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(le.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Re.x,Re.y,Re.width,Re.height),Ot===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(oe)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let Ot=h.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(Mt&&Mt.includes("camera-access")&&M){t.state.unbindTexture(),h=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let le=wt[Ot].camera;if(le){let Re=f[le];Re||(Re=new ha,f[le]=Re);let oe=h.getCameraImage(le);Re.sourceTexture=oe}}}}for(let wt=0;wt<S.length;wt++){let Nt=w[wt],Mt=S[wt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,gt,c||o)}pt&&pt(nt,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),v=null}let Ht=new p0;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(nt){pt=nt},this.dispose=function(){}}},Cy=new Gt,S0=new Xt;S0.set(-1,0,0,0,1,0,0,0,1);function Iy(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,od(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,T,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,T):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Vn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Vn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),T=y.envMap,_=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(S0),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=T*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ly(i,t,e,n){let s={},r={};function o(y,T){let _=T.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,T){let _=s[y.id];_===void 0&&(v(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let S=T.program;n.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let T=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,g=_.length;w<g;w++){let E=_[w];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)u(E[P],w,P,S);else u(E,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,_,S){if(d(y,T,_,S)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let E=0;for(let P=0;P<g.length;P++){let C=g[P],U=M(C,!0);h(C,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,T,_){typeof y=="number"||typeof y=="boolean"?T[_]=y:y.isMatrix3?(T[_]=y.elements[0],T[_+1]=y.elements[1],T[_+2]=y.elements[2],T[_+3]=0,T[_+4]=y.elements[3],T[_+5]=y.elements[4],T[_+6]=y.elements[5],T[_+7]=0,T[_+8]=y.elements[6],T[_+9]=y.elements[7],T[_+10]=y.elements[8],T[_+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-_),_):y.toArray(T,_)}function d(y,T,_,S){let w=y.value,g=T+"_"+_;if(Array.isArray(w)){S[g]===void 0&&(S[g]=[]);let E=S[g],P=!1;for(let C=0;C<w.length;C++)m(w[C],E,C)===!0&&(P=!0);return P}return m(w,S,g)}function m(y,T,_){if(T[_]===void 0)return typeof y=="number"||typeof y=="boolean"?T[_]=y:ArrayBuffer.isView(y)?T[_]=y.slice():T[_]=y.clone(),!0;{let S=T[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return T[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function v(y){let T=y.uniforms,_=0,S=16;for(let g=0,E=T.length;g<E;g++){let P=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,U=P.length;C<U;C++){let B=P[C],O=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(T[g])||Array.isArray(B.value),z=_;for(let q=0,H=O.length;q<H;q++){let X=O[q],et=M(X,D),pt=_%S,_t=pt%et.boundary,Ht=pt+_t;_+=_t,Ht!==0&&S-Ht<et.storage&&(_+=S-Ht),q===0&&(z=_),_+=et.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((_-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function M(y,T){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let T=y.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function Dy(){return Wi===null&&(Wi=new Xn(Py,16,16,$s,cn),Wi.name="DFG_LUT",Wi.minFilter=Xe,Wi.magFilter=Xe,Wi.wrapS=Ui,Wi.wrapT=Ui,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var lh=class{constructor(t={}){let{canvas:e=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Zn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let M=m,p=new Set([wc,Mc,bc]),f=new Set([Zn,ni,mo,yr,_c,yc]),y=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,g=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,B=null,O=null,D=null,z=null;this._outputColorSpace=Pn;let K=0,q=0,H=null,X=-1,et=null,pt=new xe,_t=new xe,Ht=null,nt=new Wt(0),gt=0,wt=e.width,Nt=e.height,Mt=1,Yt=null,Qe=null,Ot=new xe(0,0,wt,Nt),le=new xe(0,0,wt,Nt),Re=!1,oe=new Bs,qe=new ic,Pe=!1,Vt=!1,ge=new Gt,_e=new V,ee=new xe,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function tn(){return H===null?Mt:1}let Y=n;function An(A,W){return e.getContext(A,W)}let Te,Ue,vt,Ze,Ut,F,b,x,R,L,N,k,J,G,Z,st,lt,I,$,rt,ut,dt,ft;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",St,!1),Y===null){let W="webgl2";if(Y=An(W,A),Y===null)throw An(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),zt("WebGLRenderer: "+A.message),A}function Ft(){Te=new W_(Y),Te.init(),ut=new Ty(Y,Te),Ue=new D_(Y,Te,t,ut),vt=new Sy(Y,Te),Ue.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),O=Y.createFramebuffer(),D=Y.createFramebuffer(),z=Y.createFramebuffer(),Ze=new Y_(Y),Ut=new hy,F=new Ey(Y,Te,vt,Ut,Ue,ut,Ze),b=new G_(C),x=new Xg(Y),dt=new L_(Y,x),R=new q_(Y,x,Ze,dt),L=new Z_(Y,R,x,dt,Ze),I=new $_(Y,Ue,F),Z=new N_(Ut),N=new cy(C,b,Te,Ue,dt,Z),k=new Iy(C,Ut),J=new dy,G=new vy(Te),lt=new I_(C,b,vt,L,v,l),st=new wy(C,L,Ue),ft=new Ly(Y,Ze,Ue,vt),$=new P_(Y,Te,Ze),rt=new X_(Y,Te,Ze),Ze.programs=N.programs,C.capabilities=Ue,C.extensions=Te,C.properties=Ut,C.renderLists=J,C.shadowMap=st,C.state=vt,C.info=Ze}M!==Zn&&(P=new K_(M,e.width,e.height,a,s,r));let ct=new yd(C,Y);this.xr=ct,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(A){A===void 0||A===Mt||(Mt=A,this.setSize(wt,Nt,!1))},this.getSize=function(A){return A.set(wt,Nt)},this.setSize=function(A,W,it=!0){if(ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Nt=W,e.width=Math.floor(A*Mt),e.height=Math.floor(W*Mt),it===!0&&(e.style.width=A+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(wt*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(A,W,it){wt=A,Nt=W,Mt=it,e.width=Math.floor(A*it),e.height=Math.floor(W*it),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(M===Zn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pt)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,W,it,Q){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,W,it,Q),vt.viewport(pt.copy(Ot).multiplyScalar(tn()).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,W,it,Q){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,W,it,Q),vt.scissor(_t.copy(le).multiplyScalar(tn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){vt.setScissorTest(Re=A)},this.setOpaqueSort=function(A){Yt=A},this.setTransparentSort=function(A){Qe=A},this.getClearColor=function(A){return A.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,it=!0){let Q=0;if(A){let tt=!1;if(H!==null){let yt=H.texture.format;tt=p.has(yt)}if(tt){let yt=H.texture.type,Rt=f.has(yt),bt=lt.getClearColor(),Tt=lt.getClearAlpha(),Bt=bt.r,qt=bt.g,ue=bt.b;Rt?(y[0]=Bt,y[1]=qt,y[2]=ue,y[3]=Tt,Y.clearBufferuiv(Y.COLOR,0,y)):(T[0]=Bt,T[1]=qt,T[2]=ue,T[3]=Tt,Y.clearBufferiv(Y.COLOR,0,T))}else Q|=Y.COLOR_BUFFER_BIT}W&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),lt.dispose(),J.dispose(),G.dispose(),F.dispose(),Ut.dispose(),b.dispose(),L.dispose(),R.dispose(),dt.dispose(),ft.dispose(),N.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",xf),ct.removeEventListener("sessionend",vf),ar.stop()};function Zt(A){A.preventDefault(),jo("WebGLRenderer: Context Lost."),U=!0}function Pt(){jo("WebGLRenderer: Context Restored."),U=!1;let A=Ze.autoReset,W=st.enabled,it=st.autoUpdate,Q=st.needsUpdate,tt=st.type;Ft(),Ze.autoReset=A,st.enabled=W,st.autoUpdate=it,st.needsUpdate=Q,st.type=tt}function St(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let W=A.target;W.removeEventListener("dispose",ne),an(W)}function an(A){_i(A),Ut.remove(A)}function _i(A){let W=Ut.get(A).programs;W!==void 0&&(W.forEach(function(it){N.releaseProgram(it)}),(A.isShaderMaterial||A.isNodeMaterial)&&N.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,it,Q,tt,yt){W===null&&(W=Tn);let Rt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,bt=tg(A,W,it,Q,tt);vt.setMaterial(Q,Rt);let Tt=it.index,Bt=1;if(Q.wireframe===!0){if(Tt=R.getWireframeAttribute(it),Tt===void 0)return;Bt=2}let qt=it.drawRange,ue=it.attributes.position,Lt=qt.start*Bt,ce=(qt.start+qt.count)*Bt;yt!==null&&(Lt=Math.max(Lt,yt.start*Bt),ce=Math.min(ce,(yt.start+yt.count)*Bt)),Tt!==null?(Lt=Math.max(Lt,0),ce=Math.min(ce,Tt.count)):ue!=null&&(Lt=Math.max(Lt,0),ce=Math.min(ce,ue.count));let en=ce-Lt;if(en<0||en===1/0)return;dt.setup(tt,Q,bt,it,Tt);let Be,Fe=$;if(Tt!==null&&(Be=x.get(Tt),Fe=rt,Fe.setIndex(Be)),tt.isMesh)Q.wireframe===!0?(vt.setLineWidth(Q.wireframeLinewidth*tn()),Fe.setMode(Y.LINES)):Fe.setMode(Y.TRIANGLES);else if(tt.isLine){let Rn=Q.linewidth;Rn===void 0&&(Rn=1),vt.setLineWidth(Rn*tn()),tt.isLineSegments?Fe.setMode(Y.LINES):tt.isLineLoop?Fe.setMode(Y.LINE_LOOP):Fe.setMode(Y.LINE_STRIP)}else tt.isPoints?Fe.setMode(Y.POINTS):tt.isSprite&&Fe.setMode(Y.TRIANGLES);if(tt.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Fe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Rn=tt._multiDrawStarts,Ct=tt._multiDrawCounts,kn=tt._multiDrawCount,Ae=Tt?x.get(Tt).bytesPerElement:1,lr=Ut.get(Q).currentProgram.getUniforms();for(let Cn=0;Cn<kn;Cn++)lr.setValue(Y,"_gl_DrawID",Cn),Fe.render(Rn[Cn]/Ae,Ct[Cn])}else if(tt.isInstancedMesh)Fe.renderInstances(Lt,en,tt.count);else if(it.isInstancedBufferGeometry){let Rn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ct=Math.min(it.instanceCount,Rn);Fe.renderInstances(Lt,en,Ct)}else Fe.render(Lt,en)};function gf(A,W,it,Q){B!==null&&A.isNodeMaterial&&B.setObject(Q,A),Pe===!0&&Z.setState(A,it,!1),A.transparent===!0&&A.side===bn&&A.forceSinglePass===!1?(A.side=Vn,A.needsUpdate=!0,ko(A,W,Q),A.side=qs,A.needsUpdate=!0,ko(A,W,Q),A.side=bn):ko(A,W,Q)}this.compile=function(A,W,it=null){it===null&&(it=A),B!==null&&B.renderStart(A,W,it),w=G.get(it),w.init(W),E.push(w),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),A!==it&&A.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Vt=this.localClippingEnabled,Pe=Z.init(this.clippingPlanes,Vt),Pe===!0&&Z.setGlobalState(this.clippingPlanes,W),B!==null&&st.render(w.state.shadowsArray,it,W);let Q=new Set;return A.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let yt=tt.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let bt=yt[Rt];gf(bt,it,W,tt),Q.add(bt)}else gf(yt,it,W,tt),Q.add(yt)}),w=E.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(A,W,it=null){let Q=this.compile(A,W,it);return new Promise(tt=>{function yt(){if(Q.forEach(function(Rt){let Tt=Ut.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&Q.delete(Rt)}),Q.size===0){tt(A);return}setTimeout(yt,10)}Te.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let jh=null;function jm(A){jh&&jh(A)}function xf(){ar.stop()}function vf(){ar.start()}let ar=new p0;ar.setAnimationLoop(jm),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(A){jh=A,ct.setAnimationLoop(A),A===null?ar.stop():ar.start()},ct.addEventListener("sessionstart",xf),ct.addEventListener("sessionend",vf),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(A,W);let it=ct.enabled===!0&&ct.isPresenting===!0,Q=P!==null&&(H===null||it)&&P.begin(C,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,W,H),w=G.get(A,E.length),w.init(W),w.state.textureUnits=F.getTextureUnits(),E.push(w),ge.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?qe.setFromArrayCamera(W):oe.setFromProjectionMatrix(ge,hi,W.reversedDepth),Vt=this.localClippingEnabled,Pe=Z.init(this.clippingPlanes,Vt),S=J.get(A,g.length),S.init(),g.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&Qh(Rt,W,-1/0,C.sortObjects)}Qh(A,W,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(Yt,Qe),qn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,qn&&lt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Z.beginShadows();let tt=w.state.shadowsArray;if(st.render(tt,A,W),Pe===!0&&Z.endShadows(),(Q&&P.hasRenderPass())===!1){let Rt=S.opaque,bt=S.transmissive;if(w.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(bt.length>0)for(let Bt=0,qt=Tt.length;Bt<qt;Bt++){let ue=Tt[Bt];yf(Rt,bt,A,ue)}qn&&lt.render(A);for(let Bt=0,qt=Tt.length;Bt<qt;Bt++){let ue=Tt[Bt];_f(S,A,ue,ue.viewport)}}else bt.length>0&&yf(Rt,bt,A,W),qn&&lt.render(A),_f(S,A,W)}H!==null&&q===0&&(F.updateMultisampleRenderTarget(H),F.updateRenderTargetMipmap(H)),Q&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,W),dt.resetDefaultState(),X=-1,et=null,E.pop(),E.length>0?(w=E[E.length-1],F.setTextureUnits(w.state.textureUnits),Pe===!0&&Z.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,B!==null&&B.renderEnd()};function Qh(A,W,it,Q){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)it=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Rt=W.isArrayCamera?qe:oe;if(!A.frustumCulled||A.intersectsFrustum(Rt)){Q&&ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let bt=L.update(A),Tt=A.material;Tt.visible&&S.push(A,bt,Tt,it,ee.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Rt=W.isArrayCamera?qe:oe;if(!A.frustumCulled||A.intersectsFrustum(Rt)){let bt=L.update(A),Tt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ee.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ee.copy(bt.boundingSphere.center)),ee.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Tt)){let Bt=bt.groups;for(let qt=0,ue=Bt.length;qt<ue;qt++){let Lt=Bt[qt],ce=Tt[Lt.materialIndex];ce&&ce.visible&&S.push(A,bt,ce,it,ee.z,Lt,W)}}else Tt.visible&&S.push(A,bt,Tt,it,ee.z,null,W)}}}let yt=A.children;for(let Rt=0,bt=yt.length;Rt<bt;Rt++)Qh(yt[Rt],W,it,Q)}function _f(A,W,it,Q){let{opaque:tt,transmissive:yt,transparent:Rt}=A;w.setupLightsView(it),Pe===!0&&Z.setGlobalState(C.clippingPlanes,it),Q&&vt.viewport(pt.copy(Q)),tt.length>0&&ul(tt,W,it),yt.length>0&&ul(yt,W,it),Rt.length>0&&ul(Rt,W,it),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function yf(A,W,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Lt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new pn(1,1,{generateMipmaps:!0,type:Lt?cn:Zn,minFilter:vs,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let yt=w.state.transmissionRenderTarget[Q.id],Rt=Q.viewport||pt;yt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let bt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(nt),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),qn&&lt.render(it);let qt=C.toneMapping;C.toneMapping=Vi;let ue=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),Pe===!0&&Z.setGlobalState(C.clippingPlanes,Q),ul(A,it,Q),F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ce=0,en=W.length;ce<en;ce++){let Be=W[ce],{object:Fe,geometry:Rn,material:Ct,group:kn}=Be;if(Ct.side===bn&&Fe.layers.test(Q.layers)){let Ae=Ct.side;Ct.side=Vn,Ct.needsUpdate=!0,bf(Fe,it,Q,Rn,Ct,kn),Ct.side=Ae,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt))}C.setRenderTarget(bt,Tt,Bt),C.setClearColor(nt,gt),ue!==void 0&&(Q.viewport=ue),C.toneMapping=qt}function ul(A,W,it){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,yt=A.length;tt<yt;tt++){let Rt=A[tt],{object:bt,geometry:Tt,group:Bt}=Rt,qt=Rt.material;qt.allowOverride===!0&&Q!==null&&(qt=Q),bt.layers.test(it.layers)&&bf(bt,W,it,Tt,qt,Bt)}}function bf(A,W,it,Q,tt,yt){B!==null&&tt.isNodeMaterial&&B.setObject(A,tt),A.onBeforeRender(C,W,it,Q,tt,yt),A.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),tt.onBeforeRender(C,W,it,Q,A,yt),tt.transparent===!0&&tt.side===bn&&tt.forceSinglePass===!1?(tt.side=Vn,tt.needsUpdate=!0,C.renderBufferDirect(it,W,Q,tt,A,yt),tt.side=qs,tt.needsUpdate=!0,C.renderBufferDirect(it,W,Q,tt,A,yt),tt.side=bn):C.renderBufferDirect(it,W,Q,tt,A,yt),A.onAfterRender(C,W,it,Q,tt,yt)}function Mf(A){let W=0;for(let it of A)it.texture!==null&&W++;return W}function ko(A,W,it){W.isScene!==!0&&(W=Tn);let Q=Ut.get(A),tt=w.state.lights,yt=w.state.shadowsArray,Rt=tt.state.version,bt=N.getParameters(A,tt.state,yt,W,it,w.state.lightProbeGridArray),Tt=N.getProgramCacheKey(bt),Bt=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=b.get(A.envMap||Q.environment,qt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",ne),Bt=new Map,Q.programs=Bt,Q.programVariants=new Map);let ue=Bt.get(Tt);if(ue!==void 0){if(Q.currentProgram===ue&&Q.lightsStateVersion===Rt)return Sf(A,bt),ue}else bt.uniforms=N.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,it,bt),A.onBeforeCompile(bt,C),ue=N.acquireProgram(bt,Tt),Bt.set(Tt,ue),Q.uniforms=bt.uniforms;let Lt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=Z.uniform),Sf(A,bt),Q.needsLights=ng(A),Q.lightsStateVersion=Rt,Q.needsLights&&(Lt.ambientLightColor.value=tt.state.ambient,Lt.sunLights.value=tt.state.sun,Lt.sunLightShadows.value=tt.state.sunShadow,Lt.directionalLights.value=tt.state.directional,Lt.directionalLightShadows.value=tt.state.directionalShadow,Lt.spotLights.value=tt.state.spot,Lt.spotLightShadows.value=tt.state.spotShadow,Lt.rectAreaLights.value=tt.state.rectArea,Lt.ltc_1.value=tt.state.rectAreaLTC1,Lt.ltc_2.value=tt.state.rectAreaLTC2,Lt.pointLights.value=tt.state.point,Lt.pointLightShadows.value=tt.state.pointShadow,Lt.hemisphereLights.value=tt.state.hemi,Lt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Lt.sunShadowCascade.value=tt.state.sunShadowCascade,Lt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Lt.spotLightMatrix.value=tt.state.spotLightMatrix,Lt.spotLightMap.value=tt.state.spotLightMap,Lt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Mf(w.state.lightProbeGridArray),Q.currentProgram=ue,Q.uniformsList=null,ue}function Qm(A,W,it,Q,tt){let yt=Ut.get(A),Rt=yt.currentProgram.id+","+Q+","+tt,bt=yt.programVariants.get(Rt);return bt===void 0?(bt=ko(A,W,it),yt.programVariants.set(Rt,bt)):(yt.currentProgram=bt,yt.uniformsList=null,yt.outputColorSpace=Q,yt.toneMapping=tt),bt}function wf(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=xo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Sf(A,W){let it=Ut.get(A);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function tg(A,W,it,Q,tt){W.isScene!==!0&&(W=Tn),F.resetTextureUnits();let yt=W.fog,Rt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,bt=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:de.workingColorSpace,Tt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Bt=b.get(Q.envMap||Rt,Tt),qt=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ue=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Lt=!!it.morphAttributes.position,ce=!!it.morphAttributes.normal,en=!!it.morphAttributes.color,Be=Vi;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=C.toneMapping);let Fe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Rn=Fe!==void 0?Fe.length:0,Ct=Ut.get(Q),kn=w.state.lights;if(Pe===!0&&(Vt===!0||A!==et)){let Ve=A===et&&Q.id===X;Z.setState(Q,A,Ve)}let Ae=!1,lr=!1;Q.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==kn.state.version||tt.isBatchedMesh&&Ct.batching===!1||!tt.isBatchedMesh&&Ct.batching===!0||tt.isBatchedMesh&&Ct.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ct.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ct.instancing===!1||!tt.isInstancedMesh&&Ct.instancing===!0||tt.isSkinnedMesh&&Ct.skinning===!1||!tt.isSkinnedMesh&&Ct.skinning===!0||tt.isInstancedMesh&&Ct.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ct.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ct.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ct.instancingMorph===!1&&tt.morphTexture!==null||Ct.envMap!==Bt||Q.fog===!0&&Ct.fog!==yt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==qt||Ct.vertexTangents!==ue||Ct.morphTargets!==Lt||Ct.morphNormals!==ce||Ct.morphColors!==en||Ct.morphTargetsCount!==Rn||Ct.numLightProbeGrids!==Mf(w.state.lightProbeGridArray)?Ae=!0:(Ct.outputColorSpace!==bt||Ct.toneMapping!==Be)&&(lr=!0):(Ae=!0,Ct.__version=Q.version);let Cn=Ct.currentProgram;(Ae===!0||lr===!0)&&(Cn=lr===!0?Qm(Q,W,tt,bt,Be):ko(Q,W,tt),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,Cn,Ct));let dl=!1,Ps=!1,cr=!1,ye=Cn.getUniforms(),yn=Ct.uniforms;if(vt.useProgram(Cn.program)&&(dl=!0,Ps=!0,cr=!0),Q.id!==X&&(X=Q.id,Ps=!0),dl||et!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(Y,"projectionMatrix",A.projectionMatrix),ye.setValue(Y,"viewMatrix",A.matrixWorldInverse);let dn=ye.map.cameraPosition;dn!==void 0&&dn.setValue(Y,_e.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&ye.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ye.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,Ps=!0,cr=!0)}if(Ct.needsLights&&(kn.state.sunShadowMap.length>0&&ye.setValue(Y,"sunShadowMap",kn.state.sunShadowMap,F),kn.state.directionalShadowMap.length>0&&ye.setValue(Y,"directionalShadowMap",kn.state.directionalShadowMap,F),kn.state.spotShadowMap.length>0&&ye.setValue(Y,"spotShadowMap",kn.state.spotShadowMap,F),kn.state.pointShadowMap.length>0&&ye.setValue(Y,"pointShadowMap",kn.state.pointShadowMap,F)),tt.isSkinnedMesh){ye.setOptional(Y,tt,"bindMatrix"),ye.setOptional(Y,tt,"bindMatrixInverse");let Ve=tt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ye.setValue(Y,"boneTexture",Ve.boneTexture,F))}tt.isBatchedMesh&&(ye.setOptional(Y,tt,"batchingTexture"),ye.setValue(Y,"batchingTexture",tt._matricesTexture,F),ye.setOptional(Y,tt,"batchingIdTexture"),ye.setValue(Y,"batchingIdTexture",tt._indirectTexture,F),ye.setOptional(Y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ye.setValue(Y,"batchingColorTexture",tt._colorsTexture,F));let yi=it.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&I.update(tt,it,Cn),(Ps||Ct.receiveShadow!==tt.receiveShadow)&&(Ct.receiveShadow=tt.receiveShadow,ye.setValue(Y,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(yn.envMapIntensity.value=W.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Dy()),Ps){if(ye.setValue(Y,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&eg(yn,cr),yt&&Q.fog===!0&&k.refreshFogUniforms(yn,yt),k.refreshMaterialUniforms(yn,Q,Mt,Nt,w.state.transmissionRenderTarget[A.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ve=_,dn=0;for(let Pi of w.state.lightProbeGridArray)Pi.texture!==null&&(Ve.textures[dn]=Pi.texture,Ve.min[dn]=Pi.boundingBox.min,Ve.max[dn]=Pi.boundingBox.max,Ve.resolution[dn]=Pi.resolution,Ve.intensity[dn]=Pi.intensity,dn++);for(let Pi in Ve)Ve[Pi].length=dn;yn.probesSH.value=Ve.textures,yn.probesMin.value=Ve.min,yn.probesMax.value=Ve.max,yn.probesResolution.value=Ve.resolution,yn.probesIntensity.value=Ve.intensity}xo.upload(Y,wf(Ct),yn,F)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xo.upload(Y,wf(Ct),yn,F),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ye.setValue(Y,"center",tt.center),ye.setValue(Y,"modelViewMatrix",tt.modelViewMatrix),ye.setValue(Y,"normalMatrix",tt.normalMatrix),ye.setValue(Y,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Ve=Q.uniformsGroups;for(let dn=0,Pi=Ve.length;dn<Pi;dn++){let Tf=Ve[dn];ft.update(Tf,Cn),ft.bind(Tf,Cn)}}return Cn}function eg(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function ng(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,W,it){let Q=Ut.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ut.get(A.texture).__webglTexture=W,Ut.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let it=Ut.get(A);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,it=0){H=A,K=W,q=it;let Q=null,tt=!1,yt=!1;if(A){let bt=Ut.get(A);if(bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(Y.FRAMEBUFFER,bt.__webglFramebuffer),pt.copy(A.viewport),_t.copy(A.scissor),Ht=A.scissorTest,vt.viewport(pt),vt.scissor(_t),vt.setScissorTest(Ht),X=-1;return}else if(bt.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(bt.__hasExternalTextures)F.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qt=A.depthTexture;if(bt.__boundDepthTexture!==qt){if(qt!==null&&Ut.has(qt)&&(A.width!==qt.image.width||A.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Bt=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[W])?Q=Bt[W][it]:Q=Bt[W],tt=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?Q=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?Q=Bt[it]:Q=Bt,pt.copy(A.viewport),_t.copy(A.scissor),Ht=A.scissorTest}else pt.copy(Ot).multiplyScalar(Mt).round(),_t.copy(le).multiplyScalar(Mt).round(),Ht=Re;if(it!==0&&(Q=O),vt.bindFramebuffer(Y.FRAMEBUFFER,Q)&&vt.drawBuffers(A,Q),vt.viewport(pt),vt.scissor(_t),vt.setScissorTest(Ht),tt){let bt=Ut.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,it)}else if(yt){let bt=W;for(let Tt=0;Tt<A.textures.length;Tt++){let Bt=Ut.get(A.textures[Tt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,it,bt)}}else if(A!==null&&it!==0){let bt=Ut.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bt.__webglTexture,it)}X=-1};function Ef(A){let W=Ut.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Ue.textureFormatReadable(A.format),W.__typeReadable=Ue.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,it,Q,tt,yt,Rt,bt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=vt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Tt);try{let qt=A.textures[bt],ue=qt.format,Lt=qt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+bt);let ce=Ef(qt);if(ce.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Q&&it>=0&&it<=A.height-tt&&Y.readPixels(W,it,Q,tt,ut.convert(ue),ut.convert(Lt),yt)}finally{vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,W,it,Q,tt,yt,Rt,bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(W>=0&&W<=A.width-Q&&it>=0&&it<=A.height-tt){let Bt=vt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Tt);let qt=A.textures[bt],ue=qt.format,Lt=qt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+bt);let ce=Ef(qt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,en),Y.bufferData(Y.PIXEL_PACK_BUFFER,yt.byteLength,Y.STREAM_READ),Y.readPixels(W,it,Q,tt,ut.convert(ue),ut.convert(Lt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Bt);let Be=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await kp(Y,Be,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,en),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,yt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(en),Y.deleteSync(Be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(A.image.width*Q),yt=Math.floor(A.image.height*Q),Rt=W!==null?W.x:0,bt=W!==null?W.y:0;F.setTexture2D(A,0),vt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,it,0,0,Rt,bt,tt,yt),vt.unbindTexture()},this.copyTextureToTexture=function(A,W,it=null,Q=null,tt=0,yt=0){let Rt,bt,Tt,Bt,qt,ue,Lt,ce,en,Be=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(it!==null)Rt=it.max.x-it.min.x,bt=it.max.y-it.min.y,Tt=it.isBox3?it.max.z-it.min.z:1,Bt=it.min.x,qt=it.min.y,ue=it.isBox3?it.min.z:0;else{let ye=Math.pow(2,-tt);Rt=Math.floor(A.width*ye),bt=Math.floor(A.height*ye),A.isDataArrayTexture?Tt=Be.depth:A.isData3DTexture?Tt=Math.floor(Be.depth*ye):Tt=1,Bt=0,qt=0,ue=0}Q!==null?(Lt=Q.x,ce=Q.y,en=Q.z):(Lt=0,ce=0,en=0);let Fe=ut.convert(W.format),Rn=ut.convert(W.type),Ct;W.isData3DTexture?(F.setTexture3D(W,0),Ct=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(F.setTexture2DArray(W,0),Ct=Y.TEXTURE_2D_ARRAY):(F.setTexture2D(W,0),Ct=Y.TEXTURE_2D),vt.activeTexture(Y.TEXTURE0),vt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),vt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),vt.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);let kn=vt.getParameter(Y.UNPACK_ROW_LENGTH),Ae=vt.getParameter(Y.UNPACK_IMAGE_HEIGHT),lr=vt.getParameter(Y.UNPACK_SKIP_PIXELS),Cn=vt.getParameter(Y.UNPACK_SKIP_ROWS),dl=vt.getParameter(Y.UNPACK_SKIP_IMAGES);vt.pixelStorei(Y.UNPACK_ROW_LENGTH,Be.width),vt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Be.height),vt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Bt),vt.pixelStorei(Y.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ue);let Ps=A.isDataArrayTexture||A.isData3DTexture,cr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let ye=Ut.get(A),yn=Ut.get(W),yi=Ut.get(ye.__renderTarget),Ve=Ut.get(yn.__renderTarget);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,yi.__webglFramebuffer),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let dn=0;dn<Tt;dn++)Ps&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,tt,ue+dn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.get(W).__webglTexture,yt,en+dn)),Y.blitFramebuffer(Bt,qt,Bt+Rt,qt+bt,Lt,ce,Lt+Rt,ce+bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||A.isRenderTargetTexture||Ut.has(A)){let ye=Ut.get(A),yn=Ut.get(W);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,D),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let yi=0;yi<Tt;yi++)Ps?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ye.__webglTexture,tt,ue+yi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ye.__webglTexture,tt),cr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,yn.__webglTexture,yt,en+yi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,yn.__webglTexture,yt),tt!==0?Y.blitFramebuffer(Bt,qt,Bt+Rt,qt+bt,Lt,ce,Lt+Rt,ce+bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):cr?Y.copyTexSubImage3D(Ct,yt,Lt,ce,en+yi,Bt,qt,Rt,bt):Y.copyTexSubImage2D(Ct,yt,Lt,ce,Bt,qt,Rt,bt);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else cr?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Ct,yt,Lt,ce,en,Rt,bt,Tt,Fe,Rn,Be.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ct,yt,Lt,ce,en,Be.width,Be.height,Tt,Fe,Be.data):Y.texSubImage3D(Ct,yt,Lt,ce,en,Rt,bt,Tt,Fe,Rn,Be):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,yt,Lt,ce,Rt,bt,Fe,Rn,Be.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,yt,Lt,ce,Be.width,Be.height,Fe,Be.data):Y.texSubImage2D(Y.TEXTURE_2D,yt,Lt,ce,Rt,bt,Fe,Rn,Be);vt.pixelStorei(Y.UNPACK_ROW_LENGTH,kn),vt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ae),vt.pixelStorei(Y.UNPACK_SKIP_PIXELS,lr),vt.pixelStorei(Y.UNPACK_SKIP_ROWS,Cn),vt.pixelStorei(Y.UNPACK_SKIP_IMAGES,dl),yt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ct),vt.unbindTexture()},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){K=0,q=0,H=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var ze=matchMedia("(prefers-reduced-motion: reduce)").matches,fe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ie=(i,t,e)=>i+(t-i)*e,nn=i=>(i=fe(i))*i*(3-2*i),Fn=i=>(i=fe(i))*i*i*(i*(i*6-15)+10);var Ke=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),bd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Ny(){bd>=3||(location.replace(`#gently-${bd+1}`),location.reload())}function E0({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**bd),o=[],a=!1,l,c=[],u=0,h,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(y,T=()=>{}){return new Promise(_=>o.push({t:0,seconds:y,fn:T,done:_}))},wait:y=>d.during(y),until(y,T=1/0){return new Promise(_=>o.push({t:0,seconds:T,test:y,done:_}))},async run(y,T=1/30){for(let _=0;_<y;_+=T){M(T);for(let S=0;S<4;S++)await null}t(T)},sharpen(y=2){a=!0,r=y,m()},async start(y){m(),addEventListener("resize",m),addEventListener("webglcontextlost",Ny,{capture:!0});for(let T of["pointerdown","pointermove","keydown","wheel"])addEventListener(T,_=>(T!=="pointermove"||_.buttons||_.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});y&&await v(y),requestAnimationFrame(f)}};function m(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}async function v(y){let{render:T,debug:_}=y;_.checkShaderErrors=!1,y.render=(w,g)=>y.compile(w,g);try{t(0)}finally{y.render=T,y.setRenderTarget(null)}let S=performance.now()+6e3;for(;performance.now()<S&&!y.info.programs.every(w=>w.isReady());)await new Promise(w=>setTimeout(w,30))}function M(y){d.time+=y,d.idle+=y;let T=o;o=[];for(let _ of T){if(_.t+=y,_.test){let S=!!_.test();S||_.t>=_.seconds?_.done(S):o.push(_);continue}_.fn(_.seconds>0?fe(_.t/_.seconds):1,_.t),_.t>=_.seconds?_.done():o.push(_)}i(y,d.time)}function p(y){if(a||y>.4||(u+=y,c.push(y)<30&&(c.length<9||u<.8)))return;let T=c.sort((_,S)=>_-S)[c.length>>1];c=[],u=0,h&&T>h.usual*.9?(h.isAgain||r<=s?(r=h.ratio,a=!0):(h.isAgain=!0,r=Math.max(s,r*.65)),m()):T>.026&&r>s?(h={ratio:r,usual:T},r=Math.max(s,r*fe(Math.sqrt(.018/T),.5,.85)),m()):h=void 0}function f(y){let T=l===void 0?0:(y-l)/1e3;l=y,T>0&&p(T);let _=Math.ceil(Math.min(.4,T)/.05)||1;for(let S=0;S<_;S++)M(Math.min(.4,T)/_);t(Math.min(.05,T)),requestAnimationFrame(f)}return d}var Ua=Object.assign(document.createElement("div"),{id:"together-night"}),uh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Ua,uh);var Yi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Md=document.querySelector("#together-wait");function Uy(){let i=Md;Md=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ys={...Yi(),light:0,turn:0};function Js(i){ys={...ys,...i},uh.style.transform=`translate(${ys.x}px, ${ys.y}px) rotate(${ys.turn}rad) scale(${Math.max(1e-4,ys.size/86)})`,uh.style.opacity=ys.light,uh.style.visibility=ys.light>.003?"visible":"hidden",Md&&ys.light>.97&&Uy()}Js({});var T0=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:ie(i.x,t.x,e)+s*(t.y-i.y)*.35,y:ie(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function A0(i,{to:t=Yi,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>Js({...Yi(),light:a,turn:0,size:Yi().size*ie(.86,1,Fn(a))})),await i.during(e,a=>Js({...Yi(),light:1,size:Yi().size*(1+Math.sin(a*Math.PI)*(ze?0:.05))})),await i.during(ze?.9:n,a=>{let l=Fn(a);Js({...T0(Yi(),o(),ze?a<.5?0:1:l,s),light:ze?Math.abs(a*2-1):1,turn:ze?0:l*Math.PI*.5}),Ua.style.opacity=1-Fn(fe((a-.25)/.75))}),Ua.style.opacity=0,r||await i.during(.5,a=>Js({...o(),light:1-a}))}async function R0(i,{from:t=Yi,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>Js({...s,light:Fn(r),turn:0})),await i.during(ze?1:e,r=>{let o=Fn(r);Js({...T0(s,Yi(),ze?r<.5?0:1:o,n),light:ze?Math.abs(r*2-1):1,turn:ze?0:o*Math.PI*.5}),Ua.style.opacity=Fn(fe(r/.8))}),Js({...Yi(),light:1,turn:0}),Ua.style.opacity=1}function C0(i,t,e,n){let s=new Map,r,o=0,a=(h,d)=>{let m=`voice/${h}/${d}.mp3`;return s.has(m)||s.set(m,(async()=>{let v=await fetch(m);if(!v.ok)throw new Error(`${m} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await v.arrayBuffer())})().catch(v=>console.warn(v.message))),s.get(m)},l=()=>{r?.stop(),r=void 0};async function c(h){let d=++o;l();let m=await a(e.language,h);if(d!==o||!m||!t.isAwake)return;let{audio:v,out:M,gain:p}=t.inside;r=new AudioBufferSourceNode(v,{buffer:m}),r.connect(p(.55,M)),r.start(),t.duck(!0),r.onended=()=>d===o&&t.duck(!1)}let u=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(u),document.getElementById("together-line").classList.add("told"),{ready:(...h)=>h.forEach(d=>{a(e.language,d)}),async tell(h,{at:d,rest:m=.25,fill:v,isShown:M=!0}={}){let p=n[e.language]?.[h];if(!p)throw new Error(`Nobody has spoken the line ${h}`);c(h),await(M?e.say(h,{seconds:p+m,at:d,fill:v}):i.wait(p+m))},steps(h,d){u.hidden=!1,u.replaceChildren(...h.map((m,v)=>{let M=Object.assign(document.createElement("li"),{textContent:e.of(m)});return v+1===d?M.setAttribute("aria-current","step"):v+1<d&&(M.className="done"),M})),requestAnimationFrame(()=>u.classList.add("shown"))},noSteps(){u.classList.remove("shown")},stop(){o++,l(),t.duck(!1)}}}var I0={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Mr=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function L0(i,t,e,n=()=>{}){let s=Mr("p","together-line");s.setAttribute("aria-live","polite");let r=Mr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...I0.en,...e.en},l,c=0,u=!0,h=()=>{r.setAttribute("aria-label",u?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(u))},d=setInterval(()=>{!t.isAwake&&u&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),u=t.toggle(),h()};function m(M){let[p]=M.map(f=>f.slice(0,2).toLowerCase()).filter(f=>e[f]);o=p??"en",a={...I0[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](v.fill):a[l]),h(),n(o,a)}let v={fill:{},get language(){return o},of:M=>a[M],async say(M,{seconds:p,at:f="low",fill:y={}}={}){let T=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),T!==c))return;if(!(M in a))throw new Error(`No line is called ${M}`);l=M,v.fill=y;let _=typeof a[M]=="function"?a[M](y):a[M];s.dataset.at=f,s.textContent=_,s.classList.add("shown");let S=p??Math.max(3.2,1.6+_.length*.062);S!==1/0&&(await i.wait(S),T===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:M,again:p=()=>location.reload()}={}){v.hush(),t.rest?.(),await R0(i,{from:M});let f=Mr("div","together-end"),y=Mr("button","together-ask",{type:"button",textContent:a.truth}),T=Mr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),_=Mr("dialog","together-truth"),S=Mr("button","together-back",{type:"button",textContent:a.back}),w=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});_.append(w,...a.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),S),_.setAttribute("aria-label",a.truth),f.append(y,T),document.body.append(f,_),requestAnimationFrame(()=>f.classList.add("shown"));let g=!0;y.onclick=()=>{g=!1,_.showModal(),w.focus({preventScroll:!0}),_.scrollTop=0},S.onclick=()=>_.close(),_.oncancel=E=>E.stopPropagation(),_.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),_.close())),_.onclose=()=>g=!0,T.onclick=p,await i.wait(6.5),await i.until(()=>g),v.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),T.hidden=!1}};for(let M of Object.values(e))M.truth_??=M.truth,delete M.truth;return globalThis.ascent?ascent.onLanguages(m):m(navigator.languages),v}var ph=[62,69,71,66],Fy=[67,69,64,62],gh=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],Oy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},bs=i=>440*2**((i-69)/12),D0=1.8,Sd=.55,It,mh,dh,Ba,ka,yo,Oa=!1,N0=[],Ri={chord:"alone",loud:0,open:500},wd=new Map,Ye=(i,t)=>{let e=new GainNode(It,{gain:i});return t&&e.connect(t),e};function By(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(It,{curve:t});return e.connect(i),Ye(.5,e)}function ky(){It=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(It,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(By(It.destination)),mh=Ye(Oa?0:D0,i),dh=Ye(Sd,mh),Ba=Ye(1,dh);let t=Math.floor(It.sampleRate*4.6),e=It.createBuffer(2,t,It.sampleRate);yo=It.createBuffer(1,It.sampleRate*3,It.sampleRate);let n=yo.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=e.getChannelData(r),a=0;for(let l=0;l<t;l++){let c=l/It.sampleRate;c<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-c*1.5)),o[l]=a*Math.exp(-c*1.35)*(1-l/t))}}let s=new ConvolverNode(It,{buffer:e});ka=Ye(1,s),s.connect(Ye(.9,dh));for(let r=0;r<7;r++){let o=Ye(0,Ba);o.connect(Ye(.6,ka));let a=new BiquadFilterNode(It,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let l=[-6,5].map((c,u)=>{let h=new OscillatorNode(It,{type:u?"triangle":"sawtooth",frequency:110,detune:c});return h.connect(Ye(u?.9:.42,a)),h.start(),h});N0.push({loud:o,filter:a,tones:l})}fh(.05)}function fh(i){if(!It)return;let t=Array.isArray(Ri.chord)?Ri.chord:Oy[Ri.chord];N0.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:Ri.loud*.055/(1+n*.28),It.currentTime,i),e.filter.frequency.setTargetAtTime(Ri.open,It.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(bs(s),It.currentTime,.35)})}function zy(i,t){let e=`${i}:${t}`;if(wd.has(e))return wd.get(e);let n=It.sampleRate,s=Math.round(n/bs(i)),r=It.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-t);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return wd.set(e,r),r}var P0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Hy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Vy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Fa(i,t,e,n){let s=Ye(t),r=new StereoPannerNode(It,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(Ba),r.connect(Ye(n,ka)),s}var Dt={wake(){It||ky(),It.state!=="running"&&!document.hidden&&It.resume()},get isAwake(){return!!It&&It.state==="running"},get inside(){return It?{audio:It,out:mh,dry:Ba,hall:ka,noise:yo,gain:Ye}:void 0},toggle(){return Oa=!Oa,mh?.gain.setTargetAtTime(Oa?0:D0,It.currentTime,.08),!Oa},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){Ri={chord:i,loud:t,open:e},fh(n)},duck(i){dh?.gain.setTargetAtTime(i?Sd*.35:Sd,It.currentTime,i?.12:.6)},hush(i=.25){Ri={...Ri,loud:0},fh(i)},rest(){Ri={...Ri,loud:Ri.loud*.35},fh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!It||It.state!=="running")return;let l=It.currentTime+s;if(i in P0){let{partials:c,attack:u}=P0[i],h=Fa(l,e,n,o);for(let[d,m,v]of c){let M=bs(t)*d;if(M>15e3)continue;let p=new OscillatorNode(It,{frequency:M}),f=Ye(0,h),y=v*Math.min(1.4,(440/bs(t))**.35);f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(m,l+u),f.gain.exponentialRampToValueAtTime(1e-4,l+u+y),p.connect(f),p.start(l),p.stop(l+u+y+.05)}}else if(i==="pluck"||i==="paper"){let c=Fa(l,e*1.5,n,o),u=new AudioBufferSourceNode(It,{buffer:zy(t,i==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=i==="voice",{waves:u,cut:h,attack:d,shake:m,air:v}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Hy[i],M=Fa(l,e*(c?1.4:1),n,o),p=Ye(0);p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(1,l+d),p.gain.setValueAtTime(1,l+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let f=new BiquadFilterNode(It,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[T,_,S]of Vy[a])f.connect(new BiquadFilterNode(It,{type:"bandpass",frequency:T,Q:S})).connect(Ye(_,p));else f.connect(p);p.connect(M);let y=l+r+1.4;for(let[T,_,S]of u){let w=new OscillatorNode(It,{type:T,frequency:bs(t)*_});if(w.connect(Ye(S,f)),m){let g=new OscillatorNode(It,{frequency:m}),E=Ye(0,w.detune);E.gain.setValueAtTime(0,l),E.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),g.connect(E),g.start(l),g.stop(y)}w.start(l),w.stop(y)}if(v){let T=new AudioBufferSourceNode(It,{buffer:yo,loop:!0});T.connect(new BiquadFilterNode(It,{type:"bandpass",frequency:bs(t)*2,Q:4})).connect(Ye(v,p)),T.start(l),T.stop(y)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...ph,...Fy]:ph,c=l.map((u,h)=>h*t+(h>=4?t*.5:0));return l.forEach((u,h)=>Dt.note(i,u+s,{loud:e,pan:o,wet:a,late:r+c[h],long:h%4===3?t*2.2:t*1.05})),r+c.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!It||It.state!=="running")return;let u=It.currentTime+r,h=Ye(0,Fa(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(n,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+e);let d=new BiquadFilterNode(It,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(t,u+a+e);let m=new AudioBufferSourceNode(It,{buffer:yo,loop:!0});m.connect(d).connect(h),m.start(u,Math.random()*2),m.stop(u+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!It||It.state!=="running")return;let s=It.currentTime+n,r=Ye(0,Fa(s,ze?t*.5:t,0,.3)),o=new OscillatorNode(It,{frequency:bs(i)*2.4});o.frequency.setValueAtTime(bs(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(bs(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},l,c=()=>{if(l||!It)return;let u=new StereoPannerNode(It,{pan:o});u.connect(Ba),u.connect(Ye(r,ka));let h=Ye(0,u),d=new BiquadFilterNode(It,{type:n,frequency:i,Q:e}),m=new AudioBufferSourceNode(It,{buffer:yo,loop:!0});if(m.connect(d).connect(h),m.start(0,Math.random()*2),s){let v=new OscillatorNode(It,{frequency:s}),M=Ye(1,u);h.disconnect(),h.connect(M),v.connect(Ye(.45,M.gain)),v.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,It.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,It.currentTime,h),l.side.pan.setTargetAtTime(a.pan,It.currentTime,h))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Dt.wake(),{capture:!0});Dt.wake();document.addEventListener("visibilitychange",()=>It&&void(document.hidden?It.suspend():It.resume()));var Gy=Dt.bed({frequency:2400,loud:0,q:.3,breath:.09,wet:.1}),Wy=Dt.bed({frequency:210,loud:0,q:.7,breath:.06,wet:.3}),qy=Dt.bed({frequency:420,loud:0,q:.4,breath:.13,wet:.2}),sn=i=>fe(i*2-1,-.9,.9),U0=0,F0=-1,Se={weather(i,t,e=.12){let n=fe(Math.abs(i))**.5,s=Math.round(n*40)+Math.round(t*40)*100+(Dt.isAwake?1e6:0);s!==F0&&(F0=s,Gy.set({frequency:ie(190,2900,n),loud:t*ie(.1,.075,n)},e),Wy.set({loud:.05+.07*t,frequency:ie(90,230,n)},e),qy.set({loud:.035+.02*n,frequency:ie(120,460,n)},e))},step(i,t,e){e-U0<.045||(U0=e,Dt.note("grain",gh[gh.length-1-Math.round(fe(t)*11)],{loud:.05+Math.random()*.05,pan:sn(i),wet:.7}),Dt.air({from:5200-t*2600,to:2400,seconds:.03,loud:.05,pan:sn(i),q:3,attack:.002}))},thunder(i,t=0,e=1){ze&&(i*=.5),e>.5&&(Dt.air({from:2600,to:240,seconds:.55,loud:.5*i,late:t,q:.4,attack:.004,wet:.7}),Dt.air({from:900,to:130,seconds:.9,loud:.45*i,late:t+.09,q:.5,attack:.01,wet:.7}),Dt.thump({note:26,loud:.9*i,seconds:2.2,late:t}),Dt.thump({note:31,loud:.5*i,seconds:1.4,late:t+.31}));for(let n=0,s=t+.05;n<11;n++,s+=.22+Math.random()*.4)Dt.air({from:60+Math.random()*120,to:42,seconds:.7+Math.random()*1.4,loud:i*1.3*.86**n*(.5+Math.random()*.6),late:s,q:.6,type:"lowpass",attack:.09,wet:.5,pan:Math.random()*1.2-.6})},rise(i=1.4,t=.16){Dt.air({from:160,to:5200,seconds:i,loud:t,attack:i*.7,q:1.4,wet:.6})},rewind(){Dt.air({from:4200,to:180,seconds:1.3,loud:.13,attack:.5,q:2.2,wet:.6}),[81,78,74,69,66].forEach((i,t)=>Dt.note("glass",i,{loud:.05,late:t*.16,wet:.9}))},hop(i,t){Dt.note("pluck",[62,64,66,69,71,74,76,78,81][i%9],{loud:.13,pan:sn(t),wet:.6}),Dt.note("wood",50+i%3*2,{loud:.2,pan:sn(t),late:.05,wet:.3})},back(i,t){Dt.note("pluck",[78,74,71,69,66,64,62][i%7],{loud:.08,pan:sn(t),wet:.8})},paper(i){Dt.air({from:3600,to:1500,seconds:.16,loud:.12,pan:sn(i),q:1.2,attack:.02}),Dt.air({from:2200,to:4200,seconds:.1,loud:.06,late:.12,pan:sn(i),q:1.6,attack:.02})},scratch(i){Dt.air({from:4300+i%3*500,to:3e3,seconds:.07,loud:.05,q:4,attack:.01,pan:(i%5-2)*.1})},stamp(){Dt.note("wood",45,{loud:.6}),Dt.thump({note:36,loud:.45,seconds:.5})},no(i){Dt.note("wood",40,{loud:.4,pan:sn(i)}),Dt.note("gong",49,{loud:.14,pan:sn(i)})},coin(i,t,e=0){Dt.note("ice",86+i*2%7,{loud:.13,pan:sn(t),late:e,wet:.35}),Dt.note("grain",93,{loud:.1,pan:sn(t),late:e+.01,wet:.2})},snap(i){Dt.note("wood",57,{loud:.35,pan:sn(i)}),Dt.note("ice",74,{loud:.16,pan:sn(i),late:.03,wet:.2})},click(i){Dt.note("wood",64,{loud:.4,pan:sn(i)}),Dt.note("ice",81,{loud:.2,pan:sn(i),late:.05,wet:.3}),Dt.note("wood",48,{loud:.28,pan:sn(i),late:.18})},rattle(i){for(let t=0;t<5;t++)Dt.note("wood",52+t%2*3,{loud:.22,pan:sn(i),late:t*.085})},word(i){[74,78,81].forEach((t,e)=>Dt.note("glass",t,{loud:.09,pan:sn(i),late:e*.07,wet:.8}))},right(i,t){let e=ph[i%4];Dt.note("string",e,{loud:.32,pan:sn(t)*.6,long:.7,wet:.8}),Dt.note("pluck",e+12,{loud:.22,pan:sn(t),wet:.7})},paid(i,t,e=.12){let n=gh[5+Math.round(fe(i)*13)];Dt.note("pluck",n,{loud:e,pan:sn(t),wet:.55}),Math.random()<.25&&Dt.note("string",n-12,{loud:e*.7,pan:sn(t),long:.7,wet:.8})}};function Xy(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Ed(i,t,e=""){let n=Xy(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",l=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return i}function Td(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function O0(i,t){Ed(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function za(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function xh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ci(i,t){return i<<32-t|i>>>t}function B0(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}var k0=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function z0(i,t,e){return i&t^~i&e}function H0(i,t,e){return i&t^i&e^t&e}var vh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=xh(this.buffer)}update(t){Td(this),Ed(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=xh(t);for(;s<=r-o;o+=s)this.process(l,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){Td(this),O0(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,za(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let h=o;h<s;h++)e[h]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=xh(t),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},Ms=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Yy=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ks=new Uint32Array(64),Ad=class extends vh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:l}=this;return[t,e,n,s,r,o,a,l]}set(t,e,n,s,r,o,a,l){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(t,e){for(let h=0;h<16;h++,e+=4)Ks[h]=t.getUint32(e,!1);for(let h=16;h<64;h++){let d=Ks[h-15],m=Ks[h-2],v=Ci(d,7)^Ci(d,18)^d>>>3,M=Ci(m,17)^Ci(m,19)^m>>>10;Ks[h]=M+Ks[h-7]+v+Ks[h-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=Ci(a,6)^Ci(a,11)^Ci(a,25),m=u+d+z0(a,l,c)+Yy[h]+Ks[h]|0,M=(Ci(n,2)^Ci(n,13)^Ci(n,22))+H0(n,s,r)|0;u=c,c=l,l=a,a=o+m|0,o=r,r=s,s=n,n=m+M|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(n,s,r,o,a,l,c,u)}roundClean(){za(Ks)}destroy(){this.set(0,0,0,0,0,0,0,0),za(this.buffer)}},Rd=class extends Ad{A=Ms[0]|0;B=Ms[1]|0;C=Ms[2]|0;D=Ms[3]|0;E=Ms[4]|0;F=Ms[5]|0;G=Ms[6]|0;H=Ms[7]|0;constructor(){super(32)}};var Ha=B0(()=>new Rd,k0(1));var $y=document.querySelector("#papers"),_h=new Set,yh=Object.assign(document.createElement("canvas"),{width:290,height:290});function V0(i){let t=yh.getContext("2d"),[e,n,s]=[25,10,20],r=[0,1,2].flatMap(l=>[...Ha(Uint8Array.of(l,...i))]);t.fillStyle="#fbf4e4",t.fillRect(0,0,290,290),t.fillStyle="#15172a";let o=(l,c,u=1,h=u)=>t.fillRect(s+l*n,s+c*n,u*n,h*n),a=(l,c)=>l<8&&c<8||l>e-9&&c<8||l<8&&c>e-9;for(let l=0;l<e*e;l++){let[c,u]=[l%e,Math.floor(l/e)];!a(c,u)&&r[(l>>3)%r.length]>>(l&7)&1&&o(c,u)}for(let[l,c]of[[0,0],[e-7,0],[0,e-7]])o(l,c,7),t.fillStyle="#fbf4e4",o(l+1,c+1,5),t.fillStyle="#15172a",o(l+2,c+2,3)}var Cd=Object.assign(document.createElement("canvas"),{width:256,height:256});function G0(i){let t=Cd.getContext("2d"),e=5+i[0]%4,[n,s]=[["#3b2a86","#e8663c"],["#8c1f3f","#2f7f8f"],["#17577a","#e0912c"],["#26603f","#b8417c"]][i[1]%4],[r,o]=[22+i[2]%12,.35+i[3]/255*.4];t.fillStyle="#fbf1da",t.fillRect(0,0,256,256),t.translate(128,128);for(let a=0;a<e;a++)t.rotate(Math.PI*2/e),t.fillStyle=n,t.beginPath(),t.moveTo(0,-16),t.bezierCurveTo(r*1.6,-100*o,r,-98,0,-106),t.bezierCurveTo(-r,-98,-r*1.6,-100*o,0,-16),t.fill();t.fillStyle="#fbf1da",t.beginPath(),t.arc(0,0,38,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(0,0,27,0,7),t.fill(),t.setTransform(1,0,0,1,0,0)}var Mn=(i,t,e="")=>Object.assign(document.createElement(i),{className:t,textContent:e});function js(i,t,{text:e,build:n,lean:s=0,late:r=0}={}){let o=Mn("div",`paper ${i}`),a=Mn("div","in");a.style.setProperty("--lean",`${s}deg`),o.append(a);let l={box:o,inner:a,at:t,filled:[],isName:i==="name"},c=(u,h)=>(l.filled.push(()=>u.textContent=h()),u.textContent=h(),u);return e&&c(a,e),n?.(a,c),$y.append(o),_h.add(l),setTimeout(()=>o.classList.add("shown"),30+r*1e3),l}function ii(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),_h.delete(t)),500))}function W0(){for(let i of _h)for(let t of i.filled)t()}function q0(i,t,e){for(let{box:n,at:s,isName:r}of _h){let{x:o,y:a,k:l=1}=s();n.style.visibility=o<-30||o>i+30||r&&a>e?"hidden":"";let c=n.offsetWidth*l/2+6,u=c*2>i?i/2:fe(o,c,i-c);n.style.transform=`translate(${u.toFixed(1)}px, ${fe(a,6,t).toFixed(1)}px) scale(${l.toFixed(3)}) translate(-50%, -50%)`}}function Id(i,t,{isLater:e=!1}={}){let n=[],s=js(e?"page later":"page",i,{lean:-1.5,build(r,o){o(r.appendChild(Mn("b","")),()=>t.of(e?"book":"page"));let a=r.appendChild(Mn("p","clock"));a.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10"/><path class="hand" d="M0 0V-7.5"/><path d="M0 0V-4.5" transform="rotate(130)"/></svg>',o(a.appendChild(Mn("span","")),()=>t.of("minutes"));let l=r.appendChild(Mn("div","rows"));for(let c=0;c<72;c++)n.push(l.appendChild(Mn("i","")));o(r.appendChild(Mn("strong","full")),()=>t.of("full"))}});return s.fillUp=r=>{n.forEach((o,a)=>o.classList.toggle("on",a<r*n.length)),s.box.classList.toggle("isFull",r>=1)},s}function X0(i,t,e){return js("press",i,{build(n,s){let r=s(n.appendChild(Mn("button","")),t);r.type="button",r.onclick=e}})}function Y0(i,t,e){let n=js("card",i,{lean:-1.5,build(s,r){r(s.appendChild(Mn("small","")),()=>t.of("secret")),r(s.appendChild(Mn("b","")),e)}});return n.show=s=>n.box.classList.toggle("shown",s),n.brief=()=>n.box.classList.add("brief"),n}function $0(i,t){let e="scans",n=js("phone",i,{lean:2,build(s,r){let o=s.appendChild(Mn("div","screen")),a=o.appendChild(Mn("div","frame"));a.appendChild(Object.assign(document.createElement("canvas"),{width:290,height:290})).getContext("2d").drawImage(yh,0,0),a.append(Mn("i","beam"));let c=o.appendChild(Mn("div","dots"));for(let u=0;u<3;u++)c.append(Mn("i",""));o.appendChild(Mn("div","tick")).innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.4"/></svg>',r(o.appendChild(Mn("p","")),()=>t.of({scans:"scan",waits:"wait",done:"done"}[e]))}});return n.show=s=>{n.box.dataset.is=e=s;for(let r of n.filled)r()},n.show("scans"),n}var Ld=()=>crypto.getRandomValues(new Uint8Array(32)),Pd=i=>Ha(i),Zy=(i,t)=>Ha(i).every((e,n)=>e===t[n]),Va=class{constructor(t,e,n){this.channels=e.map(([s,r],o)=>{let a=2e8*(.6+n()),l=a*(.25+n()*.5);return{id:o,a:s,b:r,money:{[s]:Math.round(l),[r]:Math.round(a-l)}}}),this.at=Array.from({length:t},()=>[]);for(let s of this.channels)for(let r of[s.a,s.b])this.at[r].push(s);this.fee=Array.from({length:t},()=>({base:1e3,part:20+Math.round(n()*180)})),this.dark=new Set}between(t,e){return this.at[t].find(n=>n.a===e||n.b===e)}neighbours(t){return this.at[t].map(e=>e.a===t?e.b:e.a).filter(e=>!this.dark.has(e))}toll(t,e){return this.fee[t].base+Math.ceil(e*this.fee[t].part/1e6)}search(t,e,n,{avoid:s=new Set,dear:r=()=>0}={}){let o=new Map([[e,{cost:0,amount:n,next:void 0}]]),a=new Set([e]),l=[];for(;a.size>0;){let u;for(let d of a)(u===void 0||o.get(d).cost<o.get(u).cost)&&(u=d);if(a.delete(u),l.push(u),u===t)break;let h=o.get(u);for(let d of this.at[u]){let m=d.a===u?d.b:d.a;if(this.dark.has(m)||s.has(m)||d.money[m]<h.amount)continue;let v=m===t?0:this.toll(m,h.amount),M=h.cost+v+400+r(m,u);o.has(m)&&o.get(m).cost<=M||(o.set(m,{cost:M,amount:h.amount+v,next:u,channel:d,moves:h.amount}),a.add(m))}}if(!o.has(t))return{steps:void 0,seen:l};let c=[];for(let u=t;u!==e;){let{next:h,channel:d,moves:m}=o.get(u);c.push({from:u,to:h,channel:d,amount:m}),u=h}return{steps:this.withDeadlines(c),seen:l}}withDeadlines(t){return t.map((e,n)=>({...e,until:40*(t.length-n)}))}along(t,e){let n=[],s=e;for(let r=t.length-1;r>0;r--)n.unshift({from:t[r-1],to:t[r],channel:this.between(t[r-1],t[r]),amount:s}),r>1&&(s+=this.toll(t[r-1],s));return this.withDeadlines(n)}lock(t,e){return t.channel.money[t.from]<t.amount?!1:(t.channel.money[t.from]-=t.amount,t.box={lock:e,state:"shut"},!0)}open(t,e){return t.box?.state!=="shut"||!Zy(e,t.box.lock)?!1:(t.box.state="open",t.channel.money[t.to]+=t.amount,!0)}giveBack(t){return t.box?.state!=="shut"?!1:(t.box.state="returned",t.channel.money[t.from]+=t.amount,!0)}owns(t){return this.at[t].reduce((e,{money:n})=>e+n[t],0)}get all(){return this.channels.reduce((t,{money:e,a:n,b:s})=>t+e[n]+e[s],0)}};function hn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var bh=(i,t)=>{let e=Math.imul(i,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Z0=i=>i*i*i*(i*(i*6-15)+10);function xn(i,t){let[e,n]=[Math.floor(i),Math.floor(t)],[s,r]=[Z0(i-e),Z0(t-n)];return(bh(e,n)*(1-s)+bh(e+1,n)*s)*(1-r)+(bh(e,n+1)*(1-s)+bh(e+1,n+1)*s)*r}function J0(i,t,e=5){let n=0,s=.5;for(let r=0;r<e;r++)n+=s*xn(i,t),[i,t]=[i*1.62+t*1.17+5.2,t*1.62-i*1.17+1.3],s*=.5;return n}function bo(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(xn(i,t)*2-1);n+=s*a*a*r,r=a,[i,t]=[i*1.62+t*1.17+5.2,t*1.62-i*1.17+1.3],s*=.5}return n}var K0=[];for(let i=-1;i<=1;i++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(e||t||i)&&K0.push([e,t,i]);var Ga=class{constructor({from:t,to:e,cell:n,seed:s=1,pull:r=.5,sharp:o=2.2,most:a=2e3}){Object.assign(this,{from:t,to:{...e},cell:n,pull:r,sharp:o,most:a}),this.random=hn(s),this.sites=[],this.taken=new Set,this.edge=new Map,this.nearest=0,this.add(0,0,0,-1)}distance(t){return Math.hypot(t.x-this.to.x,t.y-this.to.y,t.z-this.to.z)}add(t,e,n,s){let{cell:r,from:o,sites:a,random:l}=this,c=s<0?0:r*.92,u={i:t,j:e,k:n,parent:s,x:o.x+t*r+(l()-.5)*c,y:o.y+e*r+(l()-.5)*c,z:o.z+n*r+(l()-.5)*c,depth:s<0?0:a[s].depth+1},h=a.push(u)-1,d=`${t},${e},${n}`;this.taken.add(d),this.edge.delete(d);for(let m of this.edge.values())m.field+=1-.5/Math.hypot(m.i-t,m.j-e,m.k-n);for(let[m,v,M]of K0){let[p,f,y]=[t+m,e+v,n+M],T=`${p},${f},${y}`;if(this.taken.has(T))continue;let _=this.edge.get(T);if(_){l()<.4&&(_.parent=h);continue}let S=0;for(let w of a)S+=1-.5/Math.hypot(w.i-p,w.j-f,w.k-y);this.edge.set(T,{i:p,j:f,k:y,name:T,field:S,parent:h,weak:Math.exp((l()-.5)*2.6),x:o.x+p*r,y:o.y+f*r,z:o.z+y*r})}return this.distance(u)<this.distance(a[this.nearest])&&(this.nearest=h),h}step(){if(this.sites.length>=this.most)return;let t=1/0,e=-1/0,n=1/0;for(let a of this.edge.values())t=Math.min(t,a.field),e=Math.max(e,a.field),a.far=this.distance(a),n=Math.min(n,a.far);let s=e-t||1,r=0;for(let a of this.edge.values()){let l=(a.far-n)/this.cell;a.chance=l>26?0:(.02+(a.field-t)/s)**this.sharp*a.weak*Math.exp(-l*this.pull)*(a.far>this.distance(this.sites[a.parent])?.1:1),r+=a.chance}let o=this.random()*r;for(let a of this.edge.values())if(o-=a.chance,o<=0&&a.chance>0)return this.sites[this.add(a.i,a.j,a.k,a.parent)]}reach(t=1.6){for(;this.distance(this.sites[this.nearest])>this.cell*t&&this.step(););return this}chain(t=this.nearest){let e=[];for(let n=t;n>=0;n=this.sites[n].parent)e.push(n);return e}};function Wa(i,t,e,n,s,r,o=0,a=1){if(e===0)return r(i,t,o,a);let l=Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z)*n,c={x:(i.x+t.x)/2+(s()-.5)*l,y:(i.y+t.y)/2+(s()-.5)*l,z:(i.z+t.z)/2+(s()-.5)*l},u=(o+a)/2;Wa(i,c,e-1,n,s,r,o,u),Wa(c,t,e-1,n,s,r,u,a)}var Jn=10,vn={x:-1e3,z:-440,wide:2e3,deep:1160,nx:128,nz:80},Jy=(()=>{let t=new Uint8Array(262144),e=hn(11);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.55){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[m,v]=[d/256*l,h/256*l],[M,p]=[Math.floor(m),Math.floor(v)],[f,y]=[m-M,v-p].map(_=>_*_*(3-2*_)),T=(_,S)=>u[S%l*l+_%l];r[h*256+d]+=c*((T(M,p)*(1-f)+T(M+1,p)*f)*(1-y)+(T(M,p+1)*(1-f)+T(M+1,p+1)*f)*y)}}let o=9,a=-9;for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let n=new Xn(t,256,256);return n.wrapS=n.wrapT=hs,n.magFilter=Xe,n.minFilter=vs,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n})(),Ne={time:{value:0},noise:{value:Jy},eye:{value:new V},lampAt:{value:Array.from({length:Jn},()=>new xe(0,700,0,40))},lampIs:{value:Array.from({length:Jn},()=>new V)},lampCount:{value:0},glow:{value:new V},wet:{value:1},laid:{value:void 0}},Mh=new Float32Array(vn.nx*vn.nz),qa=new Xn(new Uint8Array(vn.nx*vn.nz*4),vn.nx,vn.nz);qa.magFilter=qa.minFilter=Xe;Ne.laid.value=qa;var wh={begin:()=>Mh.fill(0),put({x:i,z:t},e){let n=(i-vn.x)/vn.wide*vn.nx-.5,s=(t-vn.z)/vn.deep*vn.nz-.5,[r,o]=[Math.round(n),Math.round(s)];for(let a=Math.max(0,o-3);a<=Math.min(vn.nz-1,o+3);a++)for(let l=Math.max(0,r-3);l<=Math.min(vn.nx-1,r+3);l++){let c=(l-n)**2+(a-s)**2;Mh[a*vn.nx+l]+=e*Math.exp(-c*.42)}},end(){let{data:i}=qa.image;for(let t=0;t<Mh.length;t++)i[t*4]=255*Math.sqrt(Math.min(1,Mh[t]/3));qa.needsUpdate=!0}},Ii=`
uniform float time, wet;
uniform sampler2D noise;
uniform vec3 eye, glow;
uniform int lampCount;
uniform vec4 lampAt[${Jn}];
uniform vec3 lampIs[${Jn}];
uniform sampler2D laid;
const vec3 VIOLET = vec3(.50, .36, 1.);
vec3 fallsOn(vec3 p, vec3 n, float wrap){
  vec3 c = mix(vec3(.009,.011,.024), vec3(.030,.038,.070), n.y * .5 + .5);
  c += glow * (.30 + .70 * max(n.y * .6 + .4, 0.));
  for (int i = 0; i < ${Jn}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    c += lampIs[i] * max((dot(n, v) / sqrt(d2) + wrap) / (1. + wrap), 0.) * 19000. / d2;
  }
  float l = texture2D(laid, (p.xz - vec2(${vn.x}., ${vn.z}.)) / vec2(${vn.wide}., ${vn.deep}.)).r;
  c += vec3(.74,.62,1.) * l * l * 2.6 * (.45 + .55 * max(n.y, 0.));
  return c;
}
/** The wet shine. */
vec3 shines(vec3 p, vec3 n, float sharp){
  vec3 to = normalize(eye - p), c = vec3(0.);
  for (int i = 0; i < ${Jn}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    vec3 half_ = normalize(normalize(v) + to);
    c += lampIs[i] * pow(max(dot(n, half_), 0.), sharp) * 10000. / d2;
  }
  return c;
}`;var ws=560;function Ky(){let t=new Uint8Array(1048576),e=hn(5),n=d=>d*d*(3-2*d),s=new Float32Array(64**3);for(let d=4,m=1;d<=32;d*=2,m*=.5){let v=Float32Array.from({length:d**3},e),M=(f,y,T)=>v[(T%d*d+y%d)*d+f%d],p=d/64;for(let f=0,y=0;f<64;f++){let T=Math.floor(f*p),_=n(f*p-T);for(let S=0;S<64;S++){let w=Math.floor(S*p),g=n(S*p-w);for(let E=0;E<64;E++,y++){let P=Math.floor(E*p),C=n(E*p-P),U=(M(P,w,T)*(1-C)+M(P+1,w,T)*C)*(1-g)+(M(P,w+1,T)*(1-C)+M(P+1,w+1,T)*C)*g,B=(M(P,w,T+1)*(1-C)+M(P+1,w,T+1)*C)*(1-g)+(M(P,w+1,T+1)*(1-C)+M(P+1,w+1,T+1)*C)*g;s[y]+=m*(U*(1-_)+B*_)}}}}let r=d=>{let m=Array.from({length:d**3},()=>[e(),e(),e()]),v=new Float32Array(64**3),M=d/64;for(let p=0,f=0;p<64;p++)for(let y=0;y<64;y++)for(let T=0;T<64;T++,f++){let[_,S,w]=[T*M,y*M,p*M],[g,E,P]=[Math.floor(_),Math.floor(S),Math.floor(w)],C=9;for(let U=-1;U<=1;U++)for(let B=-1;B<=1;B++)for(let O=-1;O<=1;O++){let D=m[((P+U+d)%d*d+(E+B+d)%d)*d+(g+O+d)%d],[z,K,q]=[g+O+D[0]-_,E+B+D[1]-S,P+U+D[2]-w];C=Math.min(C,z*z+K*K+q*q)}v[f]=1-Math.min(1,Math.sqrt(C))}return v},[o,a,l]=[4,8,16].map(r),c=9,u=0;for(let d of s)c=Math.min(c,d),u=Math.max(u,d);for(let d=0;d<s.length;d++)t[d*4]=255*(s[d]-c)/(u-c),t[d*4+1]=255*(o[d]*.62+a[d]*.38),t[d*4+2]=255*(a[d]*.45+l[d]*.55),t[d*4+3]=255;let h=new gr(t,64,64,64);return h.format=Sn,h.wrapS=h.wrapT=h.wrapR=hs,h.magFilter=h.minFilter=Xe,h.unpackAlignment=1,h.needsUpdate=!0,h}var Xa=new we({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...Ne,block:{value:Ky()},back:{value:new Gt},calmer:{value:0},frame:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D;
varying vec2 uv_;
uniform sampler3D block; uniform mat4 back; uniform float calmer, frame;
${Ii}
const float BASE = ${ws}., TOP = 1900.;
float thick(vec3 p, bool fine){
  vec3 q = p + vec3(time * 9., 0., time * 2.);
  float big = texture(block, q / 2900.).r;
  vec3 warp = q + 90. * (texture(block, q / 1300.).rgb - .5);
  float lump = texture(block, warp * vec3(1., 1.25, 1.) / 1500.).g;
  float under = BASE + 60. - 210. * (big - .34) - 240. * (lump - .30);
  float low = smoothstep(under - 10., under + 90., p.y);
  float shape = lump * .62 + big * .55;
  float d = low * smoothstep(.28 + calmer * .16, .60 + calmer * .10, shape);
  if (d < .001) return 0.;
  // Billows are cut into its edges, large ones and small ones on them.
  float cut = 1. - texture(block, warp / 640.).g;
  if (fine) cut = cut * .52 + (1. - texture(block, warp / 250. + .3).b) * .30 + (1. - texture(block, q / 105.).b) * .20;
  cut *= .82;
  return clamp((d - cut) / (1. - cut), 0., 1.);
}
float curtain(vec3 p, float seed){
  float x = p.x * .0011 + seed + time * .0035;
  float a = texture2D(noise, vec2(x, seed + p.y * .00004)).r;
  float b = texture2D(noise, vec2(x * 7. + p.y * .0007, seed * 3. + p.y * .00016)).g;
  return smoothstep(.40, .92, a) * (.45 + .8 * b);
}
void main(){
  vec4 at = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 ray = normalize(at.xyz / at.w - eye);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(frame, 32.), vec2(.06711056, .00583715))));
  float y = max(ray.y, 0.);
  // The strip of far sky between the sea and the storm.
  vec3 c = mix(vec3(.066,.080,.130), vec3(.018,.022,.048), smoothstep(0., .24, y));
  float along = texture2D(noise, vec2(ray.x / max(-ray.z, .1) * .23 + .1, .37)).r;
  c *= mix(.42 + .9 * along, 1., smoothstep(.0, .3, y));
  c = mix(vec3(.030,.036,.062) + glow * .5 * VIOLET, c, smoothstep(-.004, .035, ray.y + along * .012));
  c += glow * VIOLET * .5 * exp(-y * 5.);

  float clear = 1.; vec3 lay = vec3(0.);
  // Rain, in four curtains one behind the other.
  if (wet > .01) for (int i = 0; i < 4; i++) {
    float z = -640. - 560. * float(i) * (1. + .3 * float(i));
    if (ray.z > -.02) break;
    float t = (z - eye.z) / ray.z; vec3 p = eye + ray * t;
    if (p.y > BASE || p.y < -20.) continue;
    float a = curtain(p, 1.7 + float(i) * 2.31) * (.17 + .06 * float(i)) * wet * smoothstep(BASE + 60., BASE - 240., p.y);
    vec3 l = vec3(.026,.030,.054) + glow * .55 * mix(vec3(1.), VIOLET, .6);
    for (int k = 0; k < ${Jn}; k++) {
      if (k >= lampCount) break;
      vec3 v = lampAt[k].xyz - p; float d = length(v);
      l += lampIs[k] * mix(vec3(1.), VIOLET, .7) * 16000. / (d * d + 90000.) * exp(-d * .0006);
    }
    lay += clear * a * l; clear *= 1. - a;
  }
  if (ray.y > .012) {
    float t0 = max((BASE - 170. - eye.y) / ray.y, 0.), t1 = min((TOP - eye.y) / ray.y, t0 + 3400.);
    t0 = min(t0, 6500.);
    float far = 1., dt = (t1 - t0) / 34., through = 1.; vec3 sum = vec3(0.);
    for (int i = 0; i < 34; i++) {
      float t = t0 + (float(i) + j) * dt;
      vec3 p = eye + ray * t;
      float d = thick(p, true);
      if (d < .004) continue;
      float h = clamp((p.y - BASE) / (TOP - BASE), 0., 1.);
      vec3 l = mix(vec3(.018,.020,.042), vec3(.070,.078,.135), h);
      l *= 1.25 - d * .75;
      l += glow * mix(VIOLET, vec3(1.), .25) * .16;
      for (int k = 0; k < ${Jn}; k++) {
        if (k >= lampCount) break;
        vec3 lamp = lampIs[k];
        vec3 v = lampAt[k].xyz - p; float r = length(v); v /= r;
        // Billows between the light and here take some of it, and that gives them their form.
        float seen = k < 2 && r < 1300. ? .07 + 1.9 * exp(-1.9 * (thick(p + v * min(34., r * .5), true) + thick(p + v * min(95., r * .7), false))) : .6;
        vec3 tint = mix(vec3(1.05, 1., 1.02), VIOLET, clamp(1. - exp(-r / 330.), 0., .92));
        l += lamp * tint * seen * 8200. / (r * r + 14000. + lampAt[k].w * lampAt[k].w) * exp(-r * .0021);
      }
      float a = 1. - exp(-d * dt * .045);
      float haze = exp(-t * .00022);
      l = mix(vec3(.022,.026,.048) + glow * .25 * VIOLET, l, haze);
      sum += through * a * l; through *= 1. - a;
      if (through < .02) break;
    }
    lay += clear * sum; clear *= mix(through, 1., 0.);
  }
  // Every picture is laid over the ones before, which takes the grain out of it.
  gl_FragColor = vec4(lay + clear * c, .38);
}`});var Nd=1024,Dd=new Float32Array(Nd*2*4),Ud=new Xn(Dd,Nd,2,Sn,Nn);Ud.needsUpdate=!0;var Qs={time:Ne.time,telling:{value:Ud},shape:{value:new At(1280,800)},depth:{value:null},isMirror:{value:0},thin:{value:1},near:{value:1}},jy=new we({uniforms:Qs,transparent:!0,depthTest:!1,depthWrite:!1,side:bn,blending:Xs,blendEquation:gc,blendSrc:Hi,blendDst:Hi,vertexShader:`
in vec3 a, b; in vec4 along; in vec4 kind; // along: out at a, out at b, back at a, back at b. kind: way, strength, luck, is it the main channel
uniform sampler2D telling; uniform vec2 shape; uniform float thin, near, time;
out vec2 at; out float long_, wide, side_; flat out vec2 lit; out float deep; flat out float warm;
float outs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .20 + 1.5 * exp(-d / (tail * .10)) + .30 * exp(-d / (tail * .8));
}
float backs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .30 + .9 * exp(-d / (tail * .22)) + .55 * exp(-d / tail);
}
void main(){
  int way = int(kind.x + .5);
  vec4 one = texelFetch(telling, ivec2(way, 0), 0), two = texelFetch(telling, ivec2(way, 1), 0);
  vec4 s = two.x > .5 ? along.zwxy : along;
  float faint = max(outs(s.x, one.x, two.z), outs(s.y, one.x, two.z)) * one.z * (.35 + .65 * max(kind.w, kind.y));
  float bright = max(backs(s.z, one.y, two.z), backs(s.w, one.y, two.z)) * one.w * kind.y;
  lit = vec2(faint, bright);
  warm = two.w;
  vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.);
  if (faint + bright < .004 || A.w < 1. || B.w < 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec2 p = A.xy / A.w * shape * .5, q = B.xy / B.w * shape * .5;
  float w = mix(A.w, B.w, .5);
  // Thickness follows the distance, but a flash is never thinner than what a lens makes of it.
  wide = thin * clamp(near * shape.y / w * (.20 + 1.05 * kind.y) * (.55 + min(bright, 1.6) * .75) / thin, .85, 3.4);
  float reach = wide * 3. + min(bright, 3.) * shape.y * .028 + faint * 3. * thin;
  vec2 d = q - p; float l = max(length(d), .001); d /= l;
  vec2 n = vec2(-d.y, d.x);
  float u = position.x, v = position.y;
  vec2 to = mix(p, q, u) + d * (u * 2. - 1.) * reach + n * v * reach;
  at = vec2(u * l + (u * 2. - 1.) * reach, v * reach);
  long_ = l;
  float W = mix(A.w, B.w, u);
  deep = mix(A.z / A.w, B.z / B.w, u) * .5 + .5;
  side_ = mix(a.y, b.y, u);
  gl_Position = vec4(to / (shape * .5) * W, mix(A.z, B.z, u), W);
}`,fragmentShader:`
in vec2 at; in float long_, wide, side_, deep; flat in vec2 lit; flat in float warm;
uniform sampler2D depth; uniform vec2 shape; uniform float isMirror;
out vec4 to;
void main(){
  float x = at.x - clamp(at.x, 0., long_), r = length(vec2(x, at.y)) / wide;
  float seen = 1.;
  if (isMirror < .5) { float z = texture(depth, gl_FragCoord.xy / shape).r; seen = smoothstep(-.00035, .00005, z - deep); }
  // In the cloud the channel itself is veiled, and only its light comes out.
  seen *= 1. - .985 * smoothstep(${ws-130}., ${ws+90}., side_);
  float core = exp(-r * r * 1.6), skin = exp(-r * 1.15), air = 1. / (1. + r * r * .55) * smoothstep(1., .0, length(vec2(x, at.y)) / (wide * 3. + min(lit.y, 3.) * shape.y * .028 + lit.x * 3.));
  vec3 cold = mix(vec3(.50, .42, 1.), vec3(1., .72, .36), warm);
  vec3 c = lit.x * (mix(cold, vec3(1.), .45) * core * 1.1 + cold * skin * .35);
  float e = lit.y;
  // The brighter it is, the whiter. A small one keeps its colour.
  vec3 tint = mix(vec3(.58, .44, 1.), vec3(1., .62, .24), warm);
  c += e * (mix(tint * 1.1, vec3(1., .97, 1.), smoothstep(.25, .95, e)) * core * mix(4., 6.5, smoothstep(.3, 1., e)) + tint * (skin * 1.5 + air * .13));
  to = vec4(c * seen, 0.);
}`,glslVersion:Ia}),Qy=()=>{let i=new $n;return i.setAttribute("position",new ke(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i},Sh=class{constructor(t){this.most=t,this.count=0,this.geometry=Qy();for(let[e,n]of[["a",3],["b",3],["along",4],["kind",4]])this[e]=new Float32Array(t*n),this.geometry.setAttribute(e,new di(this[e],n).setUsage(go));this.geometry.instanceCount=0,this.mesh=new me(this.geometry,jy),this.mesh.frustumCulled=!1}put(t,e,n,s,r,o,a){let l=this.count;return l>=this.most?-1:(this.a.set([t.x,t.y,t.z],l*3),this.b.set([e.x,e.y,e.z],l*3),this.along.set(n,l*4),this.kind.set([s,r,o,a],l*4),this.count++,l)}sent(t=["a","b","along","kind"]){for(let e of t)this.geometry.attributes[e].needsUpdate=!0;this.geometry.instanceCount=this.count}};function j0(i,{out:t=0,back:e=0,faint:n=0,bright:s=0,isTurned:r=0,long:o=1,tail:a=200,warm:l=0}){Dd.set([t,e,n,s],i*4),Dd.set([r,o,a,l],(Nd+i)*4),Ud.needsUpdate=!0}function Q0(i,t=i.nearest){let{sites:e}=i,n=i.chain(t),s=new Uint8Array(e.length);for(let h of n)s[h]=1;let r=new Float32Array(e.length),o=new Float32Array(e.length),a=new Float32Array(e.length).fill(1);for(let h=e.length-1;h>0;h--)a[e[h].parent]+=a[h];let l=h=>Math.hypot(e[h].x-e[e[h].parent].x,e[h].y-e[e[h].parent].y,e[h].z-e[e[h].parent].z);for(let h=1;h<n.length;h++)r[n[h]]=r[n[h-1]]+l(n[h-1]);for(let h=1;h<e.length;h++)o[h]=o[e[h].parent]+l(h),s[h]||(r[h]=r[e[h].parent]+l(h));let c=Math.max(1,...e.map((h,d)=>!s[d]&&h.parent>=0&&s[h.parent]?a[d]:0));return{main:n,isMain:s,back:r,out:o,strong:h=>s[h]?1:.05+.38*fe(a[h]/c)**.55,long:r[0]}}var Eh=class{constructor(t,e=1500){this.way=t,this.fine=4,this.bundle=new Sh(e*this.fine),this.mesh=this.bundle.mesh,this.state={out:0,back:0,faint:0,bright:0,long:1,tail:260}}begin(t){return this.growth=new Ga(t),this.random=hn((t.seed??1)+99),this.bundle.count=0,this.drawn=1,this.length=0,this.isMet=!1,Object.assign(this.state,{out:0,back:0,faint:1,bright:0}),this}get tip(){return this.growth.sites[this.growth.nearest]}grow(t){let{growth:e,bundle:n}=this,s=0;for(let r=0;r<t;r++)e.step()&&s++;for(;this.drawn<e.sites.length;this.drawn++){let r=e.sites[this.drawn],o=e.sites[r.parent];this.length+=e.cell*.34,Wa(o,r,2,.34,this.random,(a,l)=>n.put(a,l,[this.length,this.length,1e6,1e6],this.way,.5,this.random(),0))}return this.state.out=this.length,this.glint(),n.sent(),s}glint(){let{bundle:t,growth:e,fine:n}=this;for(let s=0;s<t.count;s++)t.kind[s*4+3]*=.86;for(let s of e.chain())if(s>0)for(let r=0;r<n;r++)t.kind[((s-1)*n+r)*4+3]=Math.min(1,t.kind[((s-1)*n+r)*4+3]+.3)}meet(){let{bundle:t,growth:e,fine:n}=this,{back:s,strong:r,isMain:o,long:a,main:l}=Q0(e);this.state.long=a,this.path=l.map(c=>({...e.sites[c],back:s[c]}));for(let c=1;c<e.sites.length;c++){let u=e.sites[c].parent;for(let h=0;h<n;h++){let d=(c-1)*n+h;t.along[d*4+2]=s[u]+(s[c]-s[u])*h/n,t.along[d*4+3]=s[u]+(s[c]-s[u])*(h+1)/n,t.kind[d*4+1]=r(c),t.kind[d*4+3]=o[c]}}return this.isMet=!0,t.sent(["along","kind"]),a}place(t){let{path:e}=this,n=1;for(;n<e.length-1&&e[n].back<t;)n++;let[s,r]=[e[n-1],e[n]],o=fe((t-s.back)/(r.back-s.back||1));return{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o,z:s.z+(r.z-s.z)*o}}show(){j0(this.way,this.state)}},Th=class{constructor(t,e){this.first=t,this.bundle=new Sh(e.length*160),this.mesh=this.bundle.mesh,this.long=[],this.paths=[];let n=Array.from({length:26},(s,r)=>{let o=new Ga({from:{x:0,y:0,z:0},to:{x:1,y:0,z:0},cell:1/(r<20?13:30),seed:40+r,pull:.85,sharp:1.6,most:260}).reach(1.2);return{growth:o,...Q0(o)}});e.forEach(([s,r],o)=>{let a=hn(o+700),l=Math.hypot(r.x-s.x,r.y-s.y,r.z-s.z),c=l>190?n[20+o%6]:n[o*7%20],u=new V(r.x-s.x,r.y-s.y,r.z-s.z).normalize(),h=new V().crossVectors(u,new V(0,1,0)).normalize(),d=new V().crossVectors(h,u),m=a()*Math.PI*2,[v]=c.main,M=c.growth.sites[v],p=c.growth.sites.map(y=>{let T=y.x/M.x,[_,S]=[y.y-M.y*T,y.z-M.z*T],[w,g]=[_*Math.cos(m)-S*Math.sin(m),(_*Math.sin(m)+S*Math.cos(m))*.7],E=4*T*(1-T)*Math.min(l*.17,60);return{x:s.x+(u.x*T+d.x*w+h.x*g)*l,y:s.y+(u.y*T+d.y*w+h.y*g)*l+(T>0&&T<1?E:0),z:s.z+(u.z*T+d.z*w+h.z*g)*l}}),f=l/c.long;for(let y=1;y<p.length;y++){let{parent:T}=c.growth.sites[y],[_,S,w,g]=[c.out[T],c.out[y],c.back[T],c.back[y]].map(E=>E*f);Wa(p[T],p[y],l>190?2:1,.3,a,(E,P,C,U)=>this.bundle.put(E,P,[_+(S-_)*C,_+(S-_)*U,w+(g-w)*C,w+(g-w)*U],t+o,c.strong(y),a(),c.isMain[y]))}this.long.push(l),this.paths.push(c.main.map(y=>p[y]).reverse())}),this.bundle.sent()}place(t,e){let n=this.paths[t],s=fe(e)*(n.length-1),r=Math.min(n.length-2,Math.floor(s)),[o,a,l]=[n[r],n[r+1],s-r];return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,z:o.z+(a.z-o.z)*l}}tell(t,e){j0(this.first+t,{long:this.long[t],tail:this.long[t],...e})}};var tm=(i,t,e)=>{let n=fe(.5+(t-i)/(2*e));return ie(t,i,n)-e*n*(1-n)},em=i=>nn((-i-170)/120)*(120*(xn(i*.013+4,1.3)-.5)+60*(xn(i*.041,7.7)-.5));function nm(i,t){let e=9e-4*i*i+46*(xn(i*.011+3.1,.5)-.5)+16*(xn(i*.043,8.2)-.5)-t,n=i+205+em(t)+.1*t+90*(xn(t*.008+1.7,4.4)-.5)+30*(xn(t*.03,2.2)-.5)+nn((-t-190)/110)*(110*(xn(i*.021+5,t*.012)-.5)+60*(xn(i*.06+2,t*.03)-.5))-170*nn((-t-340)/220);return tm(e,n,60)}function im(i,t){let e=-i-470+.3*Math.max(0,t-200)+120*(xn(t*.007+8,1.1)-.5)+34*(xn(t*.026,5.7)-.5);return tm(e,t+190+60*(xn(i*.01,3.3)-.5),70)}var Ya=(i,t)=>Math.max(nm(i,t),im(i,t));function Ss(i,t){let[e,n]=[nm(i,t),im(i,t)],s=Math.max(e,n);if(s<-90)return-40;let r=nn((s-8)/150),o;if(e>=n){let a=nn((i-190)/420);o=ie(315*nn((e+6)/330)**1.02,170*nn(e/300),a);let l=nn((e-40)/330);o+=760*Math.exp(-(((i+em(t)*.8-300)/235)**2)-((t+640)/230)**2)*l,o+=340*Math.exp(-(((i-620)/230)**2)-((t+520)/260)**2)*l;let c=nn((i+230)/80)*nn((290-i)/120)*nn((t+420)/90);o+=(bo(i*.0052+4,t*.0052+7,6)-.3)*ie(230,46,c)*r+(bo(i*.013+1,t*.013+2,5)-.3)*ie(60,170,nn((-t-330)/150))*(1-c)*r}else o=105*nn(n/260)*(.55+.9*xn(i*.004+9,t*.004))+(bo(i*.007+4,t*.007+7,5)-.3)*70*r;return o+=(J0(i*.019,t*.019,5)-.47)*ie(6,30,r),s<0?s*.42+o*.18:Math.max(o,.35+s*.05)}function $a(i,t,e=3){return new V(Ss(i-e,t)-Ss(i+e,t),e*2,Ss(i,t-e)-Ss(i,t+e)).normalize()}var Fd={x:1500,near:660,far:-1050};function sm(i){let[t,e]=[430,330],n=new Float32Array(t*e*3),s=new Float32Array(t*e);for(let l=0,c=0;l<e;l++)for(let u=0;u<t;u++,c++){let h=u/(t-1)*2-1,d=Math.sign(h)*(.42*Math.abs(h)+.58*Math.abs(h)**2.4)*Fd.x,m=l/(e-1),v=m<.62?ie(Fd.far,-330,m/.24>1?1:m/.24)+(m>.24?(m-.24)/.38*350:0):ie(20,Fd.near,(m-.62)/.38);n[c*3]=d,n[c*3+1]=Ss(d,v),n[c*3+2]=v}for(let l of i){let[c,u]=[6.2*l.size,11.5*l.size],h=46,d=Math.max(h+8,u+1.6*l.size),m=[];for(let v=0;v<e;v++)if(!(Math.abs(n[v*t*3+2]-l.z)>d))for(let M=0;M<t;M++)Math.abs(n[M*3]-l.x)<=d&&m.push(v*t+M);for(let v of m){let M=Math.hypot(n[v*3]-l.x,n[v*3+2]-l.z-1.6*l.size);M<u&&(n[v*3+1]=ie(l.y+.1*l.size,n[v*3+1],nn((M-c)/(u-c))))}for(let v of m){let[M,p,f]=[n[v*3]-l.x,n[v*3+1]-l.y-5,n[v*3+2]-l.z-8];if(Math.abs(M)>h||Math.abs(f)>h)continue;let y=M*M+p*p+f*f;s[v]+=80/(y+130)*Math.max(0,1-Math.sqrt(y)/h)}}let r=new Uint32Array((t-1)*(e-1)*6);for(let l=0,c=0;l<e-1;l++)for(let u=0;u<t-1;u++){let h=l*t+u;for(let d of[h,h+t,h+1,h+1,h+t,h+t+1])r[c++]=d}let o=new on;o.setAttribute("position",new ke(n,3)),o.setAttribute("warm",new ke(s,1)),o.setIndex(new ke(r,1)),o.computeVertexNormals();let a=new me(o,new we({uniforms:{...Ne},vertexShader:"attribute float warm; varying vec3 p, n; varying float w; void main(){ p = position; n = normal; w = warm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p, n; varying float w; ${Ii}
void main(){
  vec3 N = normalize(n);
  float near = 1. / (1. + length(eye - p) * .0016);
  vec2 g = mat2(.80, .60, -.60, .80) * p.xz;
  vec4 a = texture2D(noise, g * .0031), b = texture2D(noise, g * .0193 + p.y * .011), c = texture2D(noise, vec2(p.x * .9 + p.z * .5, p.y * 1.9 + p.x * .3) * .0137);
  float steep = 1. - N.y;
  float rock = smoothstep(.20, .42, steep + (a.r - .5) * .30);
  vec3 bump = vec3(b.r - .5, 0., b.g - .5) * .85 + vec3(c.r - .5, (c.g - .5) * .9, c.b - .5) * rock * 1.1 + vec3(a.g - .5, 0., a.b - .5) * .5;
  N = normalize(N + bump * (.5 + near) * 1.1);
  vec3 grass = mix(vec3(.050,.066,.046), vec3(.095,.105,.070), b.b) * (.6 + .8 * a.r);
  vec3 stone = mix(vec3(.050,.051,.060), vec3(.150,.146,.155), c.r * .7 + b.r * .3) * (.45 + .5 * c.a);
  vec3 col = mix(grass, stone, rock);
  float shore = smoothstep(7., 1., p.y + (a.r - .5) * 6.);
  col = mix(col, vec3(.115,.105,.095), shore * .8);
  vec3 l = col * fallsOn(p, N, .12) * 1.35;
  l += shines(p, N, 26.) * (.05 + .16 * shore + .07 * rock) * (b.a * .8 + .3);
  l += col * vec3(.72,.60,1.) * pow(texture2D(laid, (p.xz - vec2(-1000., -440.)) / vec2(2000., 1160.)).r, 2.) * 6. * (.35 + .65 * max(dot(N, normalize(vec3(.1,.7,.7))), 0.));
  l += (col + .02) * vec3(1., .50, .17) * w * 1.7 * (.45 + .55 * max(N.y * .5 + N.z * .7, 0.));
  gl_FragColor = vec4(l, 1.);
}`}));return a.frustumCulled=!1,a}function rm(i,t=7500){let e=[],n=[],s=[],r=hn(77);for(let h=0;h<5;h++){let[d,m,v]=[.1+h*.17,.42+h*.155,.235*(1-h*.175)],M=9,p=Array.from({length:M},(f,y)=>{let T=(y+h%2*.5)/M*Math.PI*2,_=v*(y%2?.68:1.1)*(.85+r()*.3);return[Math.cos(T)*_,d-(y%2?0:.035)+r()*.02,Math.sin(T)*_]});for(let f=0;f<M;f++){let[y,T]=[p[f],p[(f+1)%M]];e.push(...y,0,m,0,...T);for(let _ of[y,[(y[0]+T[0])/2,0,(y[2]+T[2])/2],T]){let S=Math.hypot(_[0],_[2])||1;n.push(_[0]/S*.85,.5,_[2]/S*.85)}s.push(.5,1,.5)}}let o=new $n;o.setAttribute("position",new Kt(e,3)),o.setAttribute("normal",new Kt(n,3)),o.setAttribute("tone",new Kt(s,1));let a=[],l=hn(31);for(let h=0;a.length<t&&h<t*14;h++){let d=l()*2-1,m=Math.sign(d)*Math.abs(d)**1.2*1e3,v=ie(640,-760,l()**.9);if(Ya(m,v)<6)continue;let M=Ss(m,v);M<7||M>560||xn(m*.013+40,v*.013)<.4+l()*.16||$a(m,v).y<.45||i.some(p=>Math.hypot(p.x-m,(p.z-v)*(v>p.z?.55:1))<24)||a.push(m,M-1.2,v,9+l()**2*15)}o.setAttribute("spot",new di(new Float32Array(a),4)),o.instanceCount=a.length/4;let c=o.instanceCount,u=new me(o,new we({uniforms:{...Ne},side:bn,vertexShader:`attribute vec4 spot; attribute float tone; varying vec3 p, n; varying float t; uniform float time;
void main(){
  float a = fract(sin(spot.x * 12.98 + spot.z * 4.1) * 43758.5) * 6.283, c = cos(a), s = sin(a);
  vec3 q = position; q.xz = mat2(c, -s, s, c) * q.xz; n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  q *= vec3(spot.w * 1.05, spot.w, spot.w * 1.05);
  q.x += q.y * q.y * .0016 * (1.6 + sin(time * 1.7 + spot.x * .02) + .5 * sin(time * 4.1 + spot.z));
  p = q + spot.xyz; t = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:`varying vec3 p, n; varying float t; ${Ii}
void main(){
  vec3 N = normalize(n);
  float ragged = texture2D(noise, vec2(p.x + p.z, p.y) * .09).r;
  vec3 col = mix(vec3(.020,.034,.028), vec3(.050,.074,.052), ragged) * (.35 + t * .9);
  gl_FragColor = vec4(col * fallsOn(p, N, .25) * 1.4 + shines(p, N, 9.) * .012 * ragged, 1.);
}`}));return u.frustumCulled=!1,u.userData.thin=h=>o.instanceCount=Math.floor(c*h),u}var wr={mirror:{value:null},mirrorBy:{value:new Gt},heights:{value:null},sky:{value:null},skyBy:{value:new Gt}};function om(){let t=new Float32Array(65536);for(let r=0;r<256;r++)for(let o=0;o<256;o++)t[r*256+o]=Ss(((o+.5)/256-.5)*2400,(r+.5)/256*1500-700);let e=new Xn(t,256,256,wa,cn),n=new Uint16Array(256*256);for(let r=0;r<t.length;r++)n[r]=uo.toHalfFloat(fe(t[r],-60,900));e.image.data=n,e.magFilter=e.minFilter=Xe,e.needsUpdate=!0,wr.heights.value=e;let s=new me(new fi(9e3,9e3,1,1).rotateX(-Math.PI/2),new we({uniforms:{...Ne,...wr},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p; ${Ii}
uniform sampler2D mirror, sky, heights; uniform mat4 mirrorBy, skyBy;
vec3 mirrored(vec3 q){ vec4 a = mirrorBy * vec4(q, 1.); vec2 u = a.xy / a.w * .5 + .5; return vec3(u, 1.); }
void main(){
  vec3 v = p - eye; float d = length(v); v /= d;
  float t = time;
  vec2 q = p.xz + vec2(texture2D(noise, p.xz * .0016 + t * .002).r, texture2D(noise, p.xz * .0016 - t * .002).g) * 60.;
  vec2 s1 = texture2D(noise, q * .0042 + vec2(t * .010, t * .016)).rg - .5;
  vec2 s2 = texture2D(noise, q * .0137 + vec2(-t * .022, t * .031)).gb - .5;
  vec2 s3 = texture2D(noise, q * .051 + vec2(t * .05, t * .07)).br - .5;
  vec2 s4 = texture2D(noise, p.xz * .23 + vec2(-t * .13, t * .11)).ra - .5;
  float fine = exp(-d * .0021);
  vec2 slope = s1 * .16 + s2 * .17 + s3 * .15 * (.3 + fine) + s4 * .13 * fine;
  // Rain beats it rough in patches.
  slope *= .55 + .9 * texture2D(noise, p.xz * .0019 + 3.).r;
  vec3 N = normalize(vec3(slope.x, 1., slope.y));
  float grazing = 1. - max(dot(-v, N), 0.);
  float fresnel = .025 + .975 * pow(grazing, 5.);
  fresnel = min(fresnel, .72);
  vec3 r = reflect(v, N); r.y = abs(r.y);
  vec3 seen = vec3(0.); 
  vec3 lean = vec3(slope.x * .55, 0., slope.y * 1.5) * min(d, 900.) * .34;
  for (int i = 0; i < 5; i++) {
    float k = (float(i) - 2.) * .5;
    vec4 a = mirrorBy * vec4(p + lean * (1. + k * .5) + vec3(0., 0., k * d * .034), 1.);
    vec4 m = texture2D(mirror, clamp(a.xy / a.w * .5 + .5, .002, .998));
    vec3 R = normalize(vec3(r.x, r.y * (1. + k * .28) + .01, r.z));
    vec4 b = skyBy * vec4(R, 0.);
    vec2 u = b.xy / b.w * .5 + .5;
    vec3 above = texture2D(sky, clamp(u, .004, .996)).rgb * (b.w > 0. ? 1. : .4);
    seen += mix(above, m.rgb, m.a) + (1. - m.a) * m.rgb;
  }
  seen /= 5.;
  vec3 c = seen * fresnel * 1.35;
  c += vec3(.030,.052,.075) * fallsOn(p, N, .4) * .55;
  c += shines(p, N, 420.) * .12 + shines(p, N, 60.) * .010;
  float h = texture2D(heights, vec2(p.x / 2400. + .5, (p.z + 700.) / 1500.)).r;
  if (abs(p.x) < 1190. && p.z > -690. && p.z < 790.) {
    float lap = sin(h * 1.1 + t * 1.1 + s2.x * 9.) * .5 + .5;
    float foam = smoothstep(-7., -.4, h) * smoothstep(.35, .8, texture2D(noise, p.xz * .06 + t * .01).r * .6 + lap * .5);
    c = mix(c, vec3(.42,.46,.52) * fallsOn(p, vec3(0.,1.,0.), .5), foam * .75);
  }
  // Every drop that falls in throws up a little light.
  float drops = smoothstep(.80, .95, texture2D(noise, p.xz * .31 + floor(t * 9.) * .37).g) * exp(-d * .006) * wet;
  c += drops * .5 * fallsOn(p, vec3(0.,1.,0.), 1.) * .5;
  gl_FragColor = vec4(c, 1.);
}`}));return s.frustumCulled=!1,s}var tb=2.2,Es=hn(2140),Ja=(i,t,e=tb)=>({x:i,z:t,y:Ss(i,t+3)+.4,size:e,turn:0,luck:Es()}),Za=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),Qt=[Ja(120,-246),Ja(-70,-24)],Ah=0;function Od(i,t,e,n){for(let s=0;s<9e3&&i>0;s++){let r=e();!n(r)||Qt.some(o=>Za(r,o)<t||Math.hypot(r.x-o.x,(r.z-o.z)*.6)<31)||(Qt.push(r),i--)}}Od(34,57,()=>Ja(-205+Es()*420,30-Es()*350),i=>Ya(i.x,i.z)>7&&i.y>3.5&&i.y<312&&$a(i.x,i.z,8).z>.22&&(i.x<150||i.y<250));Ah=Qt.length;Od(60,50,()=>Ja(210+Es()*620,560-Es()*760,2),i=>Ya(i.x,i.z)>6&&i.y<190&&$a(i.x,i.z,8).y>.5);Od(75,46,()=>Ja(-960+Es()*560,620-Es()*800,2),i=>Ya(i.x,i.z)>6&&i.y<150&&$a(i.x,i.z,8).y>.6);for(let[i,t]of[[-208,592],[-92,470],[44,330],[196,430],[-24,176],[-360,210],[-196,318],[330,250],[96,545],[-372,-30],[150,160],[-300,452]])Qt.push({x:i,z:t,y:0,size:2.1,turn:(Es()-.5)*1.5,luck:Es(),isBoat:!0});var Bd=({x:i,y:t,z:e,size:n,isBoat:s})=>s?{x:i,y:3,z:e}:{x:i+2.1*n,y:t+1.4*n,z:e+5.2*n},Sr=[];for(let i=0;i<Qt.length;i++)for(let t=i+1;t<Qt.length;t++){let e=Za(Qt[i],Qt[t]);e>(t<Ah?128:Qt[t].isBoat?250:175)||Qt.some((n,s)=>s!==i&&s!==t&&Za(Qt[i],n)**2+Za(Qt[t],n)**2<e**2)||Sr.push([i,t])}var eb=(i,t)=>Qt.map((e,n)=>[e,n]).filter(([e,n])=>n>=i&&n<t&&e.y<30).map(([,e])=>e),[am,lm,cm]=[eb(0,Ah),Qt.map((i,t)=>t).filter(i=>i>=Ah&&Qt[i].x>0),Qt.map((i,t)=>t).filter(i=>Qt[i].x<-400)];function kd(i,t,e,n){let s=i.flatMap(o=>t.map(a=>[o,a,Za(Qt[o],Qt[a])])).filter(([,,o])=>o<n).sort((o,a)=>o[2]-a[2]),r=new Set;for(let[o,a]of s){if(e===0)break;r.has(o)||r.has(a)||Sr.some(([l,c])=>l===o&&c===a||l===a&&c===o)||(r.add(o).add(a),Sr.push([o,a]),e--)}}kd(am,cm,5,620);kd(lm,cm,5,1100);kd(am,lm.filter(i=>Qt[i].y<40),3,420);var pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),mt=(i,t,e)=>i+(t-i)*e,er=i=>(i=pe(i))*i*(3-2*i),xt=(i,t,e)=>er((e-i)/(t-i)),te=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),je=Math.PI*2;function Qa(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var j=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),PE=Object.keys(j).length,mm=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ht=Object.fromEntries(mm.map((i,t)=>[i,t])),nb={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},ib={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},sb={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},rb=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],zd=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],ob=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],ab=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],$i=(i,t)=>i[Math.floor(t*i.length)%i.length];function lb(i,t){let e=Qa(i+11),n=$i(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=$i(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,o={skin:$i(rb,e()),coat:$i(zd,e()),legs:$i(ob,e()),accent:$i(zd,e()),hair:r?"#e9e2d6":$i(ab,e()),trim:$i(zd,e()),shoe:$i(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:mt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":$i(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function cb({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?sb[i]:lb(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let l={...nb,...a,...s,child:e};return n&&(l.height=n),o||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...ib,...a.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(i?i.length*13+i.charCodeAt(0):0),l}function hb(i){let t=i.height,e=i.child?pe((1.5-t)/.5):0,n=mt(.136,.121,e),s=t-n*2,r=s*mt(.606,.575,e),o=s*mt(.958,.945,e),a=t/1.68,l=mt(.158,.142,e)*i.wide*mt(1,a,.8),c=(o-r)*mt(.55,.6,e),u=c*.86,h=1+i.belly*.1,d=[l+c*.16*h,o-.03-c*.985,-.02],m=[d[0]+u*.03,d[1]-u*.985,d[2]+u*.15],v=([T,_,S])=>[-T,_,S],M=.078*mt(1,a,.7)*(1+i.belly*.2),p=.07*mt(1,a,.6),f=mt(p,r,.515),y=[];y[j.pelvis]=[0,r+.03*a,0],y[j.spine]=[0,mt(r,o,.3),-.01],y[j.chest]=[0,mt(r,o,.62),-.015],y[j.neck]=[0,o+.01,-.012],y[j.head]=[0,s+.03*a,0],y[j.armL]=[l,o-.03,-.012],y[j.foreL]=d,y[j.handL]=m,y[j.armR]=v(y[j.armL]),y[j.foreR]=v(d),y[j.handR]=v(m),y[j.legL]=[M,r,0],y[j.shinL]=[M,f,.012],y[j.footL]=[M,p,-.01],y[j.legR]=v(y[j.legL]),y[j.shinR]=v(y[j.shinL]),y[j.footR]=v(y[j.footL]);for(let T of["skirtF","skirtB","skirtL","skirtR"])y[j[T]]=[0,r+.03*a,0];return y[j.skirtF2]=[0,f,.09],y[j.skirtB2]=[0,f,-.09],y[j.tail]=[.05*a,o+.02,.1*a],y[j.tail2]=[.06*a,o-.17*a,.13*a],y[j.lamp]=[0,0,0],y[j.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:l,arm:c,fore:u,hx:M,ankle:p,knee:f,thigh:r-f,shin:f-p,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Wd=class{constructor(t,e){this.detail=t,this.random=Qa(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:l=.0016,from:c=0,to:u=je}){let h=Array.isArray(e)?e:Array.from({length:e+1},(T,_)=>_/e),d=a?t+1:t,m=this.points.length/3,v=[];for(let T of h)for(let _=0;_<d;_++)v.push(n(c+(u-c)*_/t,T,_,t));let M=[];for(let T=0;T+1<h.length;T++)for(let _=0;_<t;_++){let S=T*d+_,w=T*d+(_+1)%d,g=S+d,E=w+d,P=(_+T)%2?[S,w,g,w,E,g]:[S,w,E,S,E,g];M.push(...o?P.reverse():P)}let p=()=>{let T=v.map(()=>[0,0,0]);for(let _=0;_<M.length;_+=3){let[S,w,g]=[v[M[_]],v[M[_+1]],v[M[_+2]]],[E,P,C,U,B,O]=[w[0]-S[0],w[1]-S[1],w[2]-S[2],g[0]-S[0],g[1]-S[1],g[2]-S[2]],D=[P*O-C*B,C*U-E*O,E*B-P*U];for(let z=0;z<3;z++)for(let K=0;K<3;K++)T[M[_+z]][K]+=D[K]}for(let _ of T){let S=Math.hypot(..._)||1;for(let w=0;w<3;w++)_[w]/=S}return T},f=p();l>0&&(v.forEach((T,_)=>{let S=v[_+(_%d===d-1?-1:1)],w=(this.random()-.5)*2*l*pe(Math.hypot(S[0]-T[0],S[1]-T[1],S[2]-T[2])/.009);for(let g=0;g<3;g++)T[g]+=f[_][g]*w}),f=p());let y=0;for(let T of h)for(let _=0;_<d;_++,y++){let S=c+(u-c)*_/t,[w,g=1,E=0]=s(S,T,v[y]);this.points.push(...v[y]),this.normals.push(...f[y]),this.slots.push(w),this.shades.push(g),this.warms.push(E);let P=r(v[y],S,T).filter(([,U])=>U>.004).sort((U,B)=>B[1]-U[1]).slice(0,4),C=P.reduce((U,[,B])=>U+B,0)||1;for(let U=0;U<4;U++)this.bones.push(P[U]?.[0]??0),this.weights.push((P[U]?.[1]??0)/C)}for(let T of M)this.index.push(m+T)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:l}){let c=a?new fn().setFromEuler(new ui(...a)):void 0,u=new V;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:l,at:(h,d)=>{let m=.02+d*(Math.PI-.04);return u.set(Math.sin(h)*Math.sin(m)*e[0],-Math.cos(m)*e[1],Math.cos(h)*Math.sin(m)*e[2]),c&&u.applyQuaternion(c),[t[0]+u.x,t[1]+u.y,t[2]+u.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:l,inside:c=!1}){let u=Li(t.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[h,d,m,v,M]=[new V,new V,new V,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!c,at:(p,f)=>{u(f,v),u(Math.min(1,f+.01),M);let y=u(Math.max(0,f-.01),[]);h.set(M[0]-y[0],M[1]-y[1],M[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(h.x)>.9&&d.set(0,1,0),d.addScaledVector(h,-d.dot(h)).normalize(),m.crossVectors(h,d);let T=v[3],_=l?l(p,f):1,[S,w]=[Math.sin(p)*T*_,Math.cos(p)*T*v[4]*o*_];return[v[0]+d.x*S+m.x*w,v[1]+d.y*S+m.y*w,v[2]+d.z*S+m.z*w]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:l=6,paint:c,bind:u,round:h=0}){let[d,m]=[this.count(a,2)+2,this.count(l,2)+2],v=.01,M=(f,y)=>pe((f-1)/(y-2)),p=(f,y,T)=>{let _=mt(e,n,f),S=mt(s,r,y);h&&(_=mt(_,(e+n)/2,h*(1-y)**4));let w=t(_,S),[g,E]=[t(_+v,S),t(_,S+v)],[P,C,U,B,O,D]=[g[0]-w[0],g[1]-w[1],g[2]-w[2],E[0]-w[0],E[1]-w[1],E[2]-w[2]],z=[C*D-U*O,U*B-P*D,P*O-C*B],K=Math.hypot(...z)||1;return w.map((q,H)=>q+z[H]/K*T)};this.net({cols:d,rows:m,open:!0,from:0,to:1,paint:c,bind:u,rough:6e-4,at:(f,y)=>{let[T,_]=[Math.round(f*d),Math.round(y*m)],S=T===0||_===0||T===d||_===m;return p(M(T,d),M(_,m),S?-.004:o)}})}};function Li(i){let t=i.length-1;return(e,n=[])=>{let s=pe(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,l,c,u]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let h=0;h<l.length;h++)n[h]=.5*(2*l[h]+(c[h]-a[h])*o+(2*a[h]-5*l[h]+4*c[h]-u[h])*o*o+(3*l[h]-a[h]-3*c[h]+u[h])*o*o*o);return n}}function ub(i,t){let e=new Wd(t,i.seed),n=hb(i),{at:s,k:r,hip:o,shoulder:a,knee:l,ankle:c,top:u,skull:h,sw:d,arm:m,fore:v}=n,M=t>.6,p=Qa(i.seed+3),f=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",y=mt(1,r,.75)*mt(1,i.wide,.7),T=(F,b=1,x=0)=>()=>[F,b,x],_=(...F)=>()=>F.map(b=>[b,1/F.length]),S=Math.max(.03,i.hem*o),w=mt(o,a,.7),g=mt(o,a,.36),E=i.belly,P=i.hunch,C=i.garment==="dress"?.93:1,U=i.flare*(f?1.6:1),B=[o+.02,.158+E*.035+U*.35,.122+E*.07+U*.25,.128+E*.02+U*.3,.2],O=[...f?[[S,.165+U,.15+U*.8,.155+U,1],[mt(S,o,.45),.162+U*.75+E*.02,.14+U*.6+E*.035,.148+U*.7,.75]]:[[S,.163+U+E*.03,.128+U+E*.06,.132+U+E*.02,.35]],B,[g,(.138+E*.066)*C,.108+E*.105,.098+E*.01+P*.02,.05],[w,.158+E*.022,.118+E*.05-P*.01,.112+P*.055,0],[a-.045,.172,.092+E*.02,.112+P*.045,0],[a-.004,.148,.072,.092+P*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([F,b,x,R,L])=>[F,b*y*(F>w-.01?d/(.158*y):1),x*y,R*y,L]),D=Li(O),z=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],K=F=>.55*Math.sin(z[0]*F+z[2])+.45*Math.sin(z[1]*F+z[3]+Math.sin(F)*1.3),q=[],H=(F,b,x=1)=>{D(b,q);let[R,L,N,k,J]=q,[G,Z]=[Math.sin(F),Math.cos(F)],st=.86,lt=x*(1+J*(i.garment==="dress"?.1:f?.07:.05)*K(F));return[Math.sign(G)*Math.abs(G)**st*L*lt,R+(f?J*.012*K(F+.4):0),Math.sign(Z)*Math.abs(Z)**st*(Z>0?N:k)*lt-.006-P*.012*xt(g,w,R)]},X=F=>{let[b,x]=[0,1];for(let R=0;R<18;R++)D((b+x)/2,q)[0]<F?b=(b+x)/2:x=(b+x)/2;return b},et=(F,b)=>{let x=F[1],R=xt(mt(o,a,.42),mt(o,a,.75),x),L=xt(o+.02,mt(o,a,.36),x)-R,N=xt(a-.005,a+.05,x)*.7,k=xt(o+.07*r,o-.1*r,x)*(f?1:.8),J=xt(l+.1*r,l-.07*r,x),[G,Z]=[Math.sin(b)**2,Math.cos(b)],st=Z>0?Z*Z:0,lt=Z<0?Z*Z:0;return[[j.neck,N],[j.chest,R-N],[j.spine,L],[j.pelvis,Math.max(0,1-R-L)*(1-k)],[j.skirtF,k*st*(1-J)],[j.skirtB,k*lt*(1-J)],[pt(b)?j.skirtL:j.skirtR,k*G*(1-J*.88)],[j.skirtF2,k*J*(st+(Z>0?G*.88:0))],[j.skirtB2,k*J*(lt+(Z>0?0:G*.88))]]},pt=F=>Math.sin(F)>=0,_t=(F,b)=>1-.2*Math.abs(Math.sin(F))**3*xt(o-.1,o+.1,b)*xt(a,w,b),Ht=O.length,nt=ht.coat,gt=i.belt?[X(g-.022*r),X(g+.022*r)]:[2,2],wt=F=>{if(!i.bands)return!1;let b=(F-S)/r;return b>.045&&b<.075||b>.095&&b<.16||b>.18&&b<.195},Nt=[];if(i.bands)for(let F of[.045,.075,.095,.16,.18,.195])Nt.push(X(S+F*r)-.002,X(S+F*r)+.002);if(i.piping)for(let F of[.018,.038])Nt.push(X(S+F*r)-.002,X(S+F*r)+.002);let Mt=Array.from({length:e.count(f?26:20,8)+1},(F,b,x)=>b/e.count(f?26:20,8)),Yt=[...new Set([...Mt,...M?Nt:[]])].filter(F=>F>=0&&F<=1).sort((F,b)=>F-b);e.net({cols:e.count(44,9),rows:Yt,at:(F,b)=>H(F,b),bind:et,rough:.0022*r,paint:(F,b,x)=>{let R=x[1],L=_t(F,R)*(.8+.2*xt(S,S+.45*r,R))*(1-.3*Qe(K(F))*xt(o+.05,S,R));if(wt(R-(f?.012*K(F+.4):0)))return[ht.trim,L];let N=R-S-.012*K(F+.4)*(f?1:0);return i.piping&&N>.018*r&&N<.038*r?[ht.trim,L]:[nt,L]}});function Qe(F){return pe(-F)}t>.15&&e.net({cols:e.count(28,8),rows:M?2:1,flip:!0,rough:0,at:(F,b)=>{let x=H(F,b*.16,.965);return b===0?H(F,0,1):x},bind:et,paint:(F,b)=>[ht.lining,.9-b*.5]});let Ot=(F,b,x,R,L)=>e.patch(H,[x,R],[X(F),X(b)],{bind:et,...L});if((M||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:et,at:(F,b)=>H(F,mt(gt[0],gt[1],b),b===0||b===1?.99:M?1.085:1.12),paint:T(i.garment==="dress"?ht.accent:ht.trim,.95)}),M){if(i.garment==="coat"||i.garment==="jacket"){Ot(S+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:T(ht.coat,1.06)});for(let F=0;F<(i.buttons?5:4);F++){let b=H(.085,X(mt(o-.02,a-.07*r,F/(i.buttons?4:3))));e.ball([b[0],b[1],b[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(b,.05),paint:T(i.buttons?ht.metal:ht.trim,1.1)})}if(i.buttons)for(let F=0;F<5;F++){let b=H(-.42,X(mt(o-.02,a-.07*r,F/4)));e.ball([b[0],b[1],b[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(b,-.4),paint:T(ht.metal,1.1)})}}if(i.pockets){for(let F of[1,-1]){let b=f?o-.1*r:o-.075*r;Ot(b-.02*r,b+.095*r,F*.42,F*1,{lift:.009,paint:(x,R)=>[ht.coat,R>.8?.8:1.05],round:.12}),Ot(b+.075*r,b+.1*r,F*.4,F*1.02,{lift:.013,rows:2,paint:T(ht.trim,1)})}f||Ot(w-.06*r,w+.03*r,.45,.86,{lift:.008,paint:T(ht.coat,1.06)})}}if(i.apron){let F=f?Math.max(S+.1,o*.35):o*.56,b=f?H:(N,k)=>{let J=mt(F,a-.08*r,k),G=H(N,X(Math.max(J,S))),Z=pe((o+.06-J)/(o*.5));return[G[0]*(1+Z*.06),J,G[2]+.012+Z*.012*(1+Math.sin(N*7))-Z*Z*.03]},x=(N,k)=>mt(.52,1.18,xt(.78,.66,k))*(N*2-1),R=e.count(16,4)+2,L=e.count(20,5)+2;if(e.net({cols:R,rows:L,open:!0,from:0,to:1,rough:.001,bind:(N,k,J)=>et(N,x(k,J)),at:(N,k)=>{let[J,G]=[pe((N*R-1)/(R-2)),pe((k*L-1)/(L-2))],Z=N===0||N===1||k===0||k===1,st=b(x(J,G),f?mt(X(F),X(w+.02),G):G),lt=Math.hypot(st[0],st[2])||1,I=Z?-.004:.012;return[st[0]+st[0]/lt*I,st[1],st[2]+st[2]/lt*I]},paint:(N,k)=>[ht.apron,(.9+.12*k)*(Math.abs(N-.5)>.47?.92:1)]}),M){f||e.net({cols:30,rows:[0,.3,.7,1],bind:et,at:(N,k)=>{let J=H(N,X(g+(k-.5)*.028*r+.005),k===0||k===1?1:1.075);return[J[0],J[1],J[2]+.004]},paint:T(ht.apron,.82)});for(let N of[1,-1])e.tube([0,.35,.7,1].map(k=>{let J=mt(a-.09*r,a+.03*r,k),G=H(N*mt(.5,1.7,k),X(J));return[G[0]*1.03,G[1]+.006,G[2]+.012*(1-k),.0085,.6]}),{cols:6,bind:le(j.chest),paint:T(ht.apron,.85)})}}function le(F){return()=>[[F,1]]}let Re=.062*y*(1+E*.25),oe=i.garment==="dress";for(let F of[1,-1]){let[b,x,R]=F>0?[j.legL,j.shinL,j.footL]:[j.legR,j.shinR,j.footR],L=n.hx*F,N=st=>{let lt=xt(l+.05*r,l-.05*r,st[1]);return[[b,1-lt],[x,lt]]},k=oe?.7:1;e.tube([[L,o-.01,0,Re*1.12],[L,mt(o,l,.5),.004,Re*1.02*k],[L,l,.012,Re*.9*k],[L,mt(l,c,.5),-.004,Re*.86*k],[L,c+.01,-.012,Re*(oe?.6:.88)]],{cols:13,rows:e.count(12,5),bind:N,paint:(st,lt)=>[ht.legs,.72+.28*lt-(lt>.97?.3:0)],rough:.002});let J=.95*mt(1,r,.85),G=Li([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[R,1]],rough:.001,flip:!0,at:(st,lt)=>{G(lt,Z);let[I,$]=[Math.sin(st),Math.cos(st)],rt=lt>.4?.008*xt(.4,1,lt):0;return[L+I*Z[1]*J*($<0?1.04:.95)+F*.012*xt(.3,1,lt),($>0?Z[2]*$**.8*J+.02:.02+$*.02)+rt,(Z[0]+.004)*J]},paint:(st,lt,I)=>[ht.shoe,I[1]<.016?.55:.95+.12*te(lt,.85,.12)]}),e.tube([[L,c+.045*r,-.012,.045*J],[L,c+.01,-.01,.043*J],[L,.03,-.004,.036*J]],{cols:11,rows:M?3:[0,1],bind:()=>[[R,1]],paint:T(ht.shoe,.9)})}let qe=i.sleeves==="rolled",Pe=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let F of[1,-1]){let[b,x,R]=F>0?[j.armL,j.foreL,j.handL]:[j.armR,j.foreR,j.handR],[L,N,k]=[s[b],s[x],s[R]],J=.05*y*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),G=(dt,ft,Ft)=>dt.map((ct,Zt)=>mt(ct,ft[Zt],Ft)),Z=dt=>{let ft=xt(N[1]+.045*r,N[1]-.045*r,dt[1]);return[[b,1-ft],[x,ft]]},lt=[[...[L[0]-F*.05*r,L[1]+.014*r,L[2]],.004],[L[0]-F*.026*r,L[1]-.004*r,L[2],J*.86,1.2],[...G(L,N,.13),J*1.12,1.16],[...G(L,N,.55),J*1.04,1.08],[...N,J*.96],...qe?[[...G(N,k,.1),J*1.08]]:[[...G(N,k,.5),J*mt(.92,1.1,Pe),mt(1,1.25,Pe)],[...G(N,k,.93),J*mt(.84,1.25,Pe),mt(1,1.6,Pe)]]];e.tube(lt,{cols:13,rows:e.count(18,6),bind:Z,rough:.002,paint:(dt,ft)=>[ht.coat,(.86+.16*xt(0,.4,ft))*(Math.sin(dt)*F<-.3?.82:1)*(qe&&ft>.93?1.12:1)]});let I=lt[lt.length-1];if(M){let dt=qe?G(N,k,.02):G(N,k,.78),ft=i.cuffs||i.piping||i.bands?ht.trim:ht.coat;(!Pe||i.bands)&&e.tube([[...dt,I[3]*.985],[...G(dt,I.slice(0,3),.1),I[3]*1.1],[...G(dt,I.slice(0,3),.95),I[3]*1.1],[...G(dt,I.slice(0,3),1.04),I[3]*.9]].map(Ft=>[...Ft,I[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:T(qe?ht.coat:ft,1.05),rough:8e-4}),e.tube([[...I.slice(0,3),I[3]*.98,I[4]??1],[...G(I.slice(0,3),N,.06),I[3]*.8,I[4]??1],[...G(I.slice(0,3),N,.2),.002]],{cols:13,rows:3,bind:Z,paint:T(ht.lining,.8),rough:0,inside:!0})}e.tube([[...G(N,k,qe?.02:.6),.034*y*(qe?1.05:1)],[...G(N,k,.6),.032*y],[...k,.0235*y],[k[0],k[1]-.014,k[2]+.002,.024*y]],{cols:10,rows:M?4:[0,1],bind:le(x),paint:T(ht.skin,.96)});let $=1*mt(1,r,.75),rt=-F,ut=[[k[0],k[1]+.012,k[2],.021*$,1.05],[k[0],k[1]-.024*$,k[2]+.004,.0205*$,1.75],[k[0]+rt*.002,k[1]-.06*$,k[2]+.008,.019*$,2.05],[k[0]+rt*.012*$,k[1]-.094*$,k[2]+.012,.0165*$,2],[k[0]+rt*.028*$,k[1]-.122*$,k[2]+.012,.0125*$,1.95],[k[0]+rt*.036*$,k[1]-.132*$,k[2]+.012,.003,1.6]];e.tube(ut,{cols:14,rows:e.count(12,4),bind:le(R),rough:8e-4,paint:(dt,ft)=>[ht.skin,1-.1*xt(.5,1,ft)*(.5+.5*Math.cos(Math.cos(dt)*9)),.25*xt(.6,1,ft)]}),M&&e.tube([[k[0]+rt*.004,k[1]-.018*$,k[2]+.02*$,.012*$],[k[0]+rt*.012*$,k[1]-.045*$,k[2]+.041*$,.0125*$],[k[0]+rt*.022*$,k[1]-.072*$,k[2]+.047*$,.01*$],[k[0]+rt*.026*$,k[1]-.082*$,k[2]+.046*$,.002]],{cols:8,rows:7,bind:le(R),paint:T(ht.skin,.98),rough:5e-4})}let Vt=[0,u+h*.98,.012*r],ge=h*.76,_e=h*.86,ee=le(j.head),Tn=i.child,qn=["scarf","hood","wrap"].includes(i.head),tn=(F,b,x=0,R=1)=>{let L=Math.sqrt(Math.max(0,1-Math.abs(b)**2.25)),N=Math.cos(F),k=Math.sin(F),J=Math.atan2(k,N),G=mt(Tn?.86:.74,1,xt(-1,.05,b)),Z=k*ge*L*G,st=N*_e*L*(N>0?mt(.93,1,xt(-1,-.2,b)):mt(.72,1.06,xt(-.9,.2,b)));if(R&&N>0){let I=te(J,0,.17)*(b<-.16?xt(-.27,-.16,b):xt(.3,-.16,b))*h*(Tn?.13:.235),$=(te(J,.4,.2)+te(J,-.4,.2))*te(b,.02,.12)*h*.014,rt=te(J,0,.75)*te(b,.27,.09)*h*.045,ut=te(J,0,.3)*(te(b,-.43,.05)-.8*te(b,-.5,.03)+te(b,-.56,.05))*h*.028,dt=te(J,0,.4)*te(b,-.8,.16)*h*.07,ft=(te(J,.72,.3)+te(J,-.72,.3))*te(b,-.2,.2)*h*.03;st+=I+rt+dt+ut-$+ft*.6,Z+=Math.sign(k)*ft}let lt=Math.hypot(Z/ge,st/_e,b)||1;return[Vt[0]+Z+Z/ge/lt*x,Vt[1]+b*h+b/lt*x,Vt[2]+st+st/_e/lt*x]},Y=F=>F-.6*Math.sin(F),An=(F,b=1)=>Array.from({length:F+1},(x,R)=>-Math.cos((.02+R/F*(1-.03))*Math.PI)*b);if(e.net({cols:e.count(48,9),rows:An(M?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ee,at:(F,b)=>tn(Y(F),b),paint:(F,b)=>{let x=Y(F),R=Math.atan2(Math.sin(x),Math.cos(x)),L=(te(R,.4,.17)+te(R,-.4,.17))*te(b,.075,.075),N=M?te(R,0,.19)*te(b,-.5,.03):0,k=(te(R,.62,.28)+te(R,-.62,.28))*te(b,-.2,.17);return[ht.skin,1-L*.2-N*.4-.22*xt(-.6,-1,b),k*.62+L*.3+.1+te(R,0,.16)*te(b,-.14,.1)*.5+N*.7]}}),M)for(let F of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,R,L])=>[...tn(F*x,R,3e-4),.0021*L*h/.13]),{cols:6,rows:10,bind:ee,paint:T(ht.skin,.2),rough:0});let b=i.moustache||i.beard?1.7:1;(!i.glasses||b>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,R,L])=>[...tn(F*x,R,5e-4),.0031*b*L*h/.13,1.2]),{cols:6,rows:9,bind:ee,paint:T(qn?ht.lining:ht.hair,.9),rough:0})}if(e.tube([[0,u+h*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:M?4:[0,1],bind:F=>[[j.neck,.6],[F[1]>a+.05?j.head:j.chest,.4]],paint:(F,b)=>[ht.skin,.72+.1*b]}),M&&!["scarf","hood"].includes(i.head)&&!["bob","long"].includes(i.hair))for(let F of[1,-1]){let b=tn(F*1.62,0,.004);e.ball(b,[h*.07,h*.2,h*.13],{cols:9,rows:7,turn:[.12,F*-.35,F*.12],bind:ee,paint:(x,R)=>[ht.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([b[0]+F*.006,b[1]-h*.33,b[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ee,paint:T(ht.trim,1.15),rough:0})}let Te=(F,b,x,{rows:R=36,cols:L=56,paint:N,bind:k=ee,low:J=-1,move:G,rough:Z=.0018}={})=>{let st=e.count(R,8),lt=I=>M?I-.42*Math.sin(I):I;e.net({cols:e.count(L,9),rows:An(st).map(I=>Math.max(J,I)),rough:Z*(M?1:.5),bind:k,at:(I,$)=>{I=lt(I);let rt=Math.atan2(Math.sin(I),Math.cos(I)),ut=F(rt,$),dt=tn(I,$,mt(-.018,typeof b=="function"?b(rt,$):b,ut),0);return G?G(dt,rt,$):dt},paint:N?(I,$)=>(I=lt(I),N(Math.atan2(Math.sin(I),Math.cos(I)),$)):(I,$)=>[x,.86+.16*xt(-.2,.9,$)+.06*Math.sin(I*13)]})},Ue=(F,b)=>{let x=Math.sin(F)*Math.sqrt(Math.max(0,1-b*b));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+b*2)},vt=(F,b=11)=>.0026*Math.sin(F*b+1.3*Math.sin(F*3))*(M?1:0);if(i.hair!=="none"||i.head==="none"){let F=i.hair==="none"?"short":i.hair,b=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(F==="short"&&Te((x,R)=>{let L=Math.abs(x),N=L<.95?.44+.1*Math.sin(x*1.5+.6):L<1.42?mt(.42,-.16,xt(.95,1.3,L)):L<1.85?.2:mt(0,-.62,xt(1.85,2.3,L));return xt(N-.05,N+.09,R)},(x,R)=>h*b*(.11+.12*xt(.2,.8,R)+.1*te(x,.45,.9)*te(R,.66,.26))+(M?.0042*Math.sin(x*7+R*6)*xt(.98,.7,R)*xt(.1,.5,R+Math.abs(x)*.3):0),ht.hair,{rows:42,move:(x,R,L)=>[x[0]+.01*xt(.3,1,L),x[1],x[2]],paint:(x,R)=>[ht.hair,.88+.1*xt(0,.9,R)+.12*Math.sin(x*7+R*6)*xt(.98,.7,R)]}),F==="bob"||F==="long"){let x=F==="bob"?-.72:-1;Te((R,L)=>{let N=Math.abs(R),k=N<.78?.36:mt(.36,-1.2,xt(.78,.98,N));return xt(k-.03,k+.07,L)},(R,L)=>h*(b*.12+.1*xt(.5,-.5,L)+.05)+vt(R,14),ht.hair,{rows:40,low:x,move:(R,L,N)=>{let k=xt(.55,.95,Math.abs(L)),J=xt(0,-1,N)*k,G=F==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,N)**2)),st=mt(1,pe(.95/Z,1,F==="bob"?2.4:2.1),J);return[R[0]*st,R[1]-J*h*G,(R[2]-Vt[2])*st+Vt[2]-J*(F==="bob"?0:.012)]},paint:(R,L)=>[ht.hair,.9+.3*te(L,.42,.13)+.08*Math.sin(R*14)-(L<-.93?.4:0)]})}F==="bun"&&(Te((x,R)=>{let L=Math.abs(x),N=L<1.25?mt(.5,.2,xt(0,1.2,L)):mt(.1,-.5,xt(1.25,2.2,L));return xt(N-.05,N+.1,R)},(x,R)=>h*(.1+.05*te(R,.55,.3))*b+(M?.003*Ue(x,R):0),ht.hair,{rows:44,rough:8e-4,paint:(x,R)=>[ht.hair,.9+.09*Ue(x,R)]}),e.ball([0,Vt[1]+h*.62,Vt[2]-_e*1.12],[h*.42,h*.38,h*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ee,paint:(x,R)=>[ht.hair,.9+.12*Math.sin(x*3+R*9)]}),M&&e.tube([[-.05*r,Vt[1]+h*.8,Vt[2]-_e*1.2,.002],[-.045*r,Vt[1]+h*.78,Vt[2]-_e*1.2,.004],[.06*r,Vt[1]+h*.45,Vt[2]-_e*1.12,.0035],[.066*r,Vt[1]+h*.43,Vt[2]-_e*1.12,.002]],{cols:6,rows:5,bind:ee,paint:T(ht.trim,1),rough:0})),F==="curls"&&Te((x,R)=>{let L=Math.abs(x),N=L<.9?.42:mt(.42,-.55,xt(.9,1.3,L));return xt(N-.06,N+.12,R)},(x,R)=>h*(b<1?.03+.3*xt(.3,.05,R):1)*(.42+.05*Math.sin(x*7+R*5)+.05*Math.sin(R*13-x*4)),ht.hair,{rough:.006})}if(i.beard){let F=i.beard;Te((b,x)=>{let R=Math.abs(b),L=R<.36?-.4+.1*xt(0,.36,R):mt(-.3,.18,xt(.36,1.3,R)),N=te(b,0,.17)*te(x,-.5,.045);return xt(L+.06,L-.08,x)*xt(1.62,1.42,R)*(1-N*.9)},(b,x)=>h*(.1+.3*F*te(x,-.75,.4))+vt(b,17),ht.hair,{rows:40,move:(b,x,R)=>{let L=xt(-.4,-1,R)*xt(1.4,.5,Math.abs(x));return[b[0]*(1+.1*L),b[1]-L*h*.5*F,b[2]+L*h*.1]},paint:(b,x)=>[ht.hair,.94+.09*Math.sin(b*17+x*4)]})}if(i.moustache||i.beard)for(let F of[1,-1]){let b=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*b,-.42+(i.moustache?.03:-.05),.04,.012]].map(([x,R,L,N])=>[...tn(x*F,R,L*h),N*h*b]),{cols:8,rows:e.count(8,3),bind:ee,paint:T(ht.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&M){let[F,b]=[tn(1.45,.2,.008),tn(2,.24,.02)].map(([L,N,k])=>[-L,N,k]),[x,R]=[F.map((L,N)=>L+(F[N]-b[N])*.62),F.map((L,N)=>L+(F[N]-b[N])*.84)];e.tube([[...b,.0045],[...F,.0045],[...x,.0045]],{cols:6,rows:3,bind:ee,paint:T(ht.trim,2.1),rough:0}),e.tube([[...x,.0045],[...R,8e-4]],{cols:6,rows:2,bind:ee,paint:(L,N)=>[N>.9?ht.lining:ht.paper,1],rough:0})}if(i.glasses)for(let F of[1,-1]){if(!M)break;let b=tn(F*.42,.06,.018),[x,R]=[h*.235,F*.24];e.tube(Array.from({length:13},(N,k)=>{let J=k/12*je,G=Math.cos(J)*x;return[b[0]+G*Math.cos(R),b[1]+Math.sin(J)*x*.96,b[2]-G*Math.sin(R)+.004,.0034]}),{cols:6,rows:26,bind:ee,paint:T(ht.metal),rough:0});let L=[b[0]+F*x*Math.cos(R),b[1]+.008,b[2]-x*Math.abs(Math.sin(R))];e.tube([[...L,.003],[F*(ge+.008),Vt[1]+.012,Vt[2]+.02,.003],[F*(ge+.004),Vt[1]+.005,Vt[2]-.03,.002]],{cols:5,rows:4,bind:ee,paint:T(ht.metal),rough:0}),F>0&&e.tube([[-.016,b[1]+.006,b[2]+.004,.003],[0,b[1]+.012,b[2]+.01,.003],[.016,b[1]+.006,b[2]+.004,.003]],{cols:5,rows:4,bind:ee,paint:T(ht.metal),rough:0})}let Ze=(F,b,x)=>{let[R,L]=[F[1]-Vt[1],F[2]-Vt[2]];return[F[0]+x*R,F[1]-b*L-x*F[0],F[2]+b*R]},Ut=(F,{cols:b=30,slot:x,bind:R=ee,turn:L=[0,0],squash:N=[1,1],paint:k,wave:J=()=>0,rows:G})=>{let Z=Li(F.map(([lt,I,$=0])=>[lt,I,$])),st=[];e.net({cols:e.count(b,7),rows:G??e.count(F.length*3.2,F.length),bind:R,rough:.0014,at:(lt,I)=>{Z(I,st);let $=1+J(lt,I);return Ze([Math.sin(lt)*st[1]*h*N[0]*$,Vt[1]+st[0]*h,Vt[2]+Math.cos(lt)*st[1]*h*N[1]*$+st[2]*h],...L)},paint:k??((lt,I)=>[x,.86+.2*I])})};if(i.head==="flat"){Ut([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ht.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(b,x)=>[ht.accent,.78+.26*x+.05*Math.sin(b*8)]});let F=e.count(14,5);for(let b of[0,1])e.net({cols:F,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!b,rough:6e-4,bind:ee,at:(x,R)=>[Math.sin(x)*h*.95,Vt[1]+h*(.52-R*.16-b*.05),Vt[2]+Math.cos(x)*h*(1+R*.4*Math.cos(x))],paint:T(ht.accent,b?.45:.9)})}if(i.head==="cap"){Ut([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ht.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(b,x)=>[ht.trim,.95]}),Ut([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ht.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(b,x)=>[ht.accent,.72+.4*x]});let F=e.count(16,6);for(let b of t>.15?[0,1]:[0])e.net({cols:F,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!b,rough:6e-4,bind:ee,at:(x,R)=>{let L=.92+R*.52*Math.cos(x*.9)**.7;return Ze([Math.sin(x)*h*.95*(.92+R*.1),Vt[1]+h*(.42-R*.17-(1-Math.cos(x))*.05-b*.035),Vt[2]+Math.cos(x)*h*L*1.1],-.12,0)},paint:T(ht.lining,b?.6:1.5)});M&&e.ball(Ze([0,Vt[1]+h*.86,Vt[2]+h*1.2],-.12,0),[h*.13,h*.13,h*.05],{cols:10,rows:6,bind:ee,paint:T(ht.metal,1.1),rough:0})}if(i.head==="toque"&&(Ut([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ht.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(F,b)=>[ht.accent,.92]}),Ut([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ht.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(F,b)=>.05*Math.sin(F*9)*te(b,.35,.35),paint:(F,b)=>[ht.accent,.78+.26*b+.07*Math.sin(F*9)]})),i.head==="beanie"&&(Ut([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ht.accent,squash:[.92,1.06],turn:[-.1,0],wave:F=>.012*Math.sin(F*24),paint:F=>[ht.accent,.85+.1*Math.sin(F*24)]}),Ut([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ht.accent,squash:[.92,1.06],turn:[-.1,0],wave:F=>.012*Math.sin(F*16)}),e.ball([0,Vt[1]+h*1.36,Vt[2]-.016],[h*.22,h*.2,h*.22],{cols:9,rows:6,bind:ee,paint:T(ht.trim),rough:.004})),i.head==="hat"){let F=(b,x)=>x<.4?.03*Math.sin(b*2+1):0;Ut([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ht.accent,squash:[.95,1.08],turn:[-.14,.05],wave:F,paint:(b,x)=>x>.5&&x<.66?[ht.trim,.9]:[ht.accent,x<.2?.55:.95]})}if(i.head==="scarf"||i.head==="hood"){let F=i.head==="hood",b=F?ht.coat:ht.accent,x=h*(F?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(M?1:.4),bind:ee,at:(N,k)=>{let J=Math.cos(N),G=(J>0?mt(.86,F?.8:.62,J*J):mt(.86,1.2,J*J))+.02*Math.sin(N*2+1),Z=pe((k-.12)/.88),st=G+(Math.PI-.02-G)*Z**1.15-.07*Math.sin(pe(k/.12)*Math.PI)*(k<.12?1:0),lt=mt(-.012,x,Math.sin(pe(k/.12)*Math.PI*.5))+h*.035*te(k,.13,.05)+(F?0:h*.13*te(Z,.75,.3)*Math.max(0,J+.3))+(M?.003*Math.sin(Z*17+Math.sin(N*2+.6)*2.2)*xt(.02,.2,Z)*xt(1,.7,Z):0),[I,$,rt]=[Math.sin(N)*Math.sin(st),J*Math.sin(st),Math.cos(st)],ut=mt(.84,1,xt(-1,.1,$)),dt=[I*ge*ut,$*h,rt*_e*(rt<0?1.04:1)].map((Ft,ct)=>Vt[ct]+Ft+[I,$,rt][ct]*lt);if(!F)return dt;let ft=xt(.45,1,$);return[dt[0]*(1-.22*ft),dt[1]+h*.2*ft,dt[2]-h*.3*ft-.008]},paint:(N,k)=>{let J=pe((k-.12)/.88);return[b,k<.07?.55:.98-.14*te(k,.22,.05)+.07*Math.sin(J*17+Math.sin(N*2+.6)*2.2)*xt(.02,.2,J)]}});let R=Li([[u+h*.62,ge*1.02,_e*.72,_e*1],[u+h*.2,ge*.98,_e*.82,_e*.98],[a+.045*r,ge*1.06,_e*.98,_e*1.02],[a-0*r,d*.95,_e*1.16,_e*1.18],[a-.075*r,d*1.12,_e*(1.34+E*.2),_e*1.32],[a-.09*r,d*1.08,_e*(1.26+E*.2),_e*1.24]]),L=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(N,k)=>{R(k,L);let[J,G]=[Math.sin(N),Math.cos(N)],Z=xt(.25,.8,k),st=1+Z*.045*Math.sin(N*6+1+k*3)+(F?0:.03*Math.sin(k*24+N*1.5)*te(k,.4,.25)),lt=Z*(.07*r*Math.max(0,G)**3+.03*r*Math.max(0,-G)**3)*(F?.3:1);return[J*L[1]*st,L[0]-lt,G*(G>0?L[2]:L[3])*st-.004+0]},bind:N=>{let k=xt(a+0*r,u+h*.45,N[1]);return[[j.head,k],[j.neck,(1-k)*.35],[j.chest,(1-k)*.65]]},paint:(N,k)=>[b,.78+.22*xt(.1,.6,k)+.07*Math.sin(N*6+1+k*3)]})}if(i.head==="wrap"){Te((R,L)=>{let N=Math.abs(R),k=N<1.3?mt(.42,.24,xt(0,1.3,N)):mt(.24,-.42,xt(1.3,2.3,N));return xt(k-.03,k+.06,L)},h*.13,ht.accent);let F=Li([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),b=(R,L)=>R*2+L*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:ee,at:(R,L)=>{F(L,x);let k=(b(R,L)/je%1+1)%1,J=1+xt(0,.12,L)*xt(1,.88,L)*(.12*k**1.6*xt(1,.9,k)-.03+.012*Math.sin(R*9+L*20));return[Math.sin(R)*x[1]*J*h*.94,Vt[1]+h*(x[0]+.13*Math.max(0,Math.cos(R))*xt(.4,0,L)-.12*Math.max(0,-Math.cos(R))*xt(.4,0,L)),Vt[2]+h*(x[2]+Math.cos(R)*x[1]*J*1.03)]},paint:(R,L)=>{let N=(b(R,L)/je%1+1)%1;return M&&(N>.62&&N<.7||N>.76&&N<.8)?[ht.coat,.95]:[ht.accent,.72+.34*xt(0,.5,N)]}}),M)for(let R of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([L,N,k,J])=>[L*R*h,Vt[1]+N*h,Vt[2]+k*h*.92,J*h,.7]),{cols:9,rows:9,bind:ee,paint:T(ht.trim,1.02)})}if(i.collar&&M&&i.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:je-.3,rough:8e-4,bind:F=>[[j.chest,.7],[j.neck,.3]],at:(F,b)=>{let x=Math.min(F,je-F),R=te(x,.42,.28),L=Math.sin(b*Math.PI*.5),N=Math.sin(b*Math.PI)*.034*r;return[Math.sin(F)*(.06+L*.044)*y*1.02,a+.026*r+N-b*b*(.032+.045*R)*r,Math.cos(F)*(.056+L*(.032+.036*R))*y+.004]},paint:(F,b)=>[i.piping?ht.trim:ht.coat,.85+.22*b]}),i.scarf){let F=e.count(12,5),b=(J,G,Z,st,lt)=>e.net({cols:e.count(36,8),rows:F,rough:.0025,bind:I=>[[j.neck,.45],[j.chest,.4],[j.head,.15]],at:(I,$)=>{let rt=$*je,ut=st*(1+.1*Math.sin(I*5+lt)+.08*Math.sin(rt*3+I*4));return[Math.sin(I)*(G+Math.cos(rt)*ut)*1.05,Z+Math.sin(rt)*ut*1.15+.012*r*Math.sin(I*2+lt)-.012*r*Math.cos(I),Math.cos(I)*(G+Math.cos(rt)*ut)*1.02-.004]},paint:(I,$)=>[ht.accent,.84+.14*Math.cos($*je)+.08*Math.sin(I*5+lt+$*12)]});b(0,.084*r,a+.02*r,.04*r,0),b(1,.074*r,a+.07*r,.034*r,2.2);let[x,R,L]=s[j.tail],N=.4*r,k=.42;e.tube([[x-.01,R+.02,L-.02,.012*r,k],[x,R-.01,L+.004,.036*r,.62],[x+.006,R-N*.4,L+.03*r,.046*r,k],[x+.01,R-N*.8,L+.028*r,.05*r,k*.8],[x+.01,R-N*.99,L+.026*r,.05*r,k*.7],[x+.01,R-N,L+.026*r,.004*r,k]],{cols:12,rows:e.count(16,6),bind:J=>{let G=xt(R-.12*r,R-.24*r,J[1]);return[[j.tail,1-G],[j.tail2,G]]},shape:(J,G)=>1+.07*Math.sin(J*4+G*3),paint:(J,G)=>M&&(G>.74&&G<.79||G>.84&&G<.89)?[ht.paper,.98]:[ht.accent,.86+.14*G]})}if(i.shawl){let F=[],b=Li([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[mt(a,o,.4),.262,.162,.185],[mt(a,o,.64),.272,.172,.19],[mt(a,o,.655),.262,.165,.18]].map(([x,...R])=>[x,...R.map(L=>L*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,R)=>{b(R,F);let[L,N]=[Math.sin(x),Math.cos(x)],k=xt(.3,1,R),J=k*(.24*r*Math.max(0,-N)**5+.13*r*te(Math.atan2(L,N),.16,.34)-.05*r*Math.abs(L)),G=1+k*.04*Math.sin(x*8+R*2)+.03*te(Math.atan2(L,N)+R*.3,.2,.2);return[L*F[1]*G,F[0]-J,N*(N>0?F[2]:F[3])*G-.012-P*.02*(1-k*.6)]},bind:(x,R)=>{let L=xt(mt(o,a,.3),mt(o,a,.66),x[1]),N=xt(.35,.8,Math.abs(Math.sin(R)))*xt(a+.03,a-.07,x[1])*.9;return[[j.chest,L*(1-N)],[j.spine,(1-L)*(1-N)],[pt(R)?j.armL:j.armR,N]]},paint:(x,R)=>{let L=M&&(R>.72&&R<.77||R>.81&&R<.9),N=Math.sin(x*24)>0;return L&&(R<.8||N)?[ht.trim,.97]:[ht.accent,.8+.2*xt(0,.5,R)+.05*Math.sin(x*8+R*2)]}}),M)for(let x=0;x<44;x++){let R=x/44*je,L=Math.cos(R);b(.97,F);let N=.24*r*Math.max(0,-L)**5+.13*r*te(Math.atan2(Math.sin(R),L),.16,.34)-.05*r*Math.abs(Math.sin(R)),k=[Math.sin(R)*F[1]*.985,F[0]-N,L*(L>0?F[2]:F[3])*.985-.014],J=xt(.35,.8,Math.abs(Math.sin(R)))*.9;e.tube([[...k,.0055],[k[0]*1.01,k[1]-.022*r,k[2]*1.01,.005],[k[0]*1.015,k[1]-.045*r,k[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[j.spine,1-J],[pt(R)?j.armL:j.armR,J]],paint:T(ht.accent,.75)})}}if(i.garment==="cloak"){let F=[],b=Li([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[g,.255,.165,.19],[mt(o,g,.1),.275,.185,.215],[mt(o,g,.07),.262,.175,.2]].map(([x,...R])=>[x,...R.map(L=>L*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,R)=>{b(R,F);let L=1+.05*xt(.3,1,R)*Math.sin(x*7+1);return[Math.sin(x)*F[1]*L,F[0],Math.cos(x)*(Math.cos(x)>0?F[2]:F[3])*L-.008]},bind:(x,R)=>{let L=xt(mt(o,a,.3),mt(o,a,.7),x[1]),N=Math.sin(R)**2*xt(a,a-.12,x[1])*.45;return[[j.chest,L*(1-N)],[j.spine,(1-L)*(1-N)],[pt(R)?j.armL:j.armR,N]]},paint:(x,R)=>[ht.coat,1.06-.12*R+.05*Math.sin(x*7+1)]})}if(i.satchel){let F=(.19+i.flare*.5)*y,b=o-.03*r,x=L=>[[j.pelvis,.75],[j.skirtL,.25]],R=(L,N,k,J,G,Z,st,lt,I=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:($,rt)=>{let ut=rt*Math.PI,[dt,ft]=[Math.sin($),Math.cos($)],Ft=Math.sin(ut)**I,ct=Zt=>Math.sign(Zt)*Math.abs(Zt)**.4;return[L+ct(dt)*J*Ft,N-ct(Math.cos(ut))*G,k+ct(ft)*Z*Ft]},paint:T(st,lt)});R(F+.02*r,b-.03*r,.01,.036*r,.09*r,.12*r,ht.wood,.88),R(F+.032*r,b+.012*r,.01,.034*r,.052*r,.127*r,ht.wood,1.08),M&&e.ball([F+.068*r,b-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:T(ht.trim,2.2),rough:0});for(let[L,N,k]of[[1.25,-.75,1],[1.9,3.85,-1]]){let J=Array.from({length:9},(G,Z)=>{let st=Z/8,lt=mt(b+.05*r,a+.012*r,st),I=H(mt(L,N,st),X(lt),1.05);return[I[0]+(st<.15?.012:0),I[1]+.008*st,I[2]+k*.004,.0125*r,.35]});e.tube(J,{cols:6,rows:e.count(20,8),rough:0,bind:G=>et(G,0).filter(([Z])=>![j.neck,j.skirtF,j.skirtF2].includes(Z)).concat([[j.chest,.01]]),paint:T(ht.wood,.8)})}}if(i.roll){let F=d+.022*r,b=a-.155*r,x=L=>[F+.02*L,b+L*.1,L-.02],R=()=>[[j.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:R,rough:8e-4,paint:(L,N)=>[ht.paper,.92+.08*Math.cos(L*1+1)]});for(let[L,N]of[[.34,-.05],[-.27,.05]])e.tube([[...x(L),.031*r],[...x(L+N*.1),.022*r],[...x(L+N),.012*r],[...x(L+N*1.1),.001]],{cols:14,rows:4,bind:R,rough:0,paint:(k,J)=>[J>.5?ht.lining:ht.paper,J>.3?.55:.8]});if(M)for(let L of[-.12,.2])e.tube([[...x(L),.034*r],[...x(L+.004),.037*r],[...x(L+.012),.037*r],[...x(L+.016),.034*r]],{cols:16,rows:3,bind:R,rough:0,paint:T(ht.trim,1.1)})}if(i.cup){let F=le(j.tool),b=Li([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:F,rough:4e-4,at:(R,L)=>(b(L,x),[Math.sin(R)*x[1],x[0],Math.cos(R)*x[1]]),paint:(R,L)=>L>.86?[ht.wood,.7]:L>.45&&L<.72?[ht.accent,.95]:[ht.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:F,paint:T(ht.paper),rough:0})}if(i.stick){let F=o*.93,b=le(j.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-F*.5,-.01,.0115],[0,-F+.02,0,.01],[0,-F,0,.007]],{cols:8,rows:e.count(24,8),bind:b,paint:(x,R)=>[R>.96?ht.lining:ht.wood,1-.1*Math.sin(R*40)],rough:.0014})}{let F=i.child?.8:1,b=le(j.lamp),x=e.points.length/3,R=(L,N,k=16)=>{let J=Li(L),G=[];e.net({cols:e.count(k,6),rows:e.count(L.length*2.4,L.length-1),bind:b,rough:4e-4,at:(Z,st)=>(J(st,G),[Math.sin(Z)*G[1]*F,G[0]*F,Math.cos(Z)*G[1]*F]),paint:N})};if(M&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(L=>L.map(N=>N*F)),{cols:6,rows:18,bind:b,paint:T(ht.metal,.9),rough:0}),R([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(L,N)=>[ht.metal,.75+.5*N]),R([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ht.glass,1]),R([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(L,N)=>[ht.metal,.6+.4*N]),M)for(let L=0;L<4;L++){let N=L/4*je+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([k,J])=>[Math.sin(N)*J*F,k*F,Math.cos(N)*J*F,.0032*F]),{cols:5,rows:4,bind:b,paint:T(ht.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:n,stick:o*.93}}var wo=new Wt("#ffb45c"),db=`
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
`,hm=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function Rh(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Wt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:wo.clone()},uLampAt:{value:new V},...a?.uniforms};i.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${c}`,i.onBeforeCompile=u=>{Object.assign(u.uniforms,l);let h=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;a?u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${h}${a.pars}`).replace("#include <beginnormal_vertex>",a.normal).replace("#include <begin_vertex>",a.position).replace("#include <color_vertex>",""):u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${h}${o?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${o?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),a&&(u.vertexShader=u.vertexShader.replace("#include <common>",`#define USE_COLOR
${a.isRough?`#define ROUGH
`:""}#include <common>`)),u.fragmentShader=`${a?`#define USE_COLOR
`:""}${a?.isRough?`#define ROUGH
`:""}${u.fragmentShader}`.replace("#include <common>",`#include <common>
${db}`).replace("#include <lights_physical_pars_fragment>",hm(jt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",hm(jt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var Er;function gm(){if(Er)return Er;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=pe(1-n);t.set([255,255,255,255*pe(s**3.2*.75+s**14)],e*4)}return Er=new Xn(t,i,i),Er.magFilter=Er.minFilter=Xe,Er.needsUpdate=!0,Er}var ot=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),Mo=Object.keys(ot).length,fb=Array.from({length:Mo},(i,t)=>t>=ot.Lx&&t<=ot.Rb||t>=ot.np&&t<=ot.nr?1:t>=ot.sp&&t<=ot.sr?.6:0),ae=(i,t=1,e=0)=>Math.sin(i*t+e),Zi=(i,t)=>(ae(i,.61,t)+ae(i,.37,t*2.3)+ae(i,.173,t*1.7))/2.2,Wn=(i,t,e,n,s,r=0,o=0,a=0)=>{let l=t>0?ot.Lx:ot.Rx;i[l]=e,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=o,i[l+5]=a},tr=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?ot.fLx:ot.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Hd=(i,t,e,...n)=>{let s=e>0?ot.Lx:ot.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=mt(i[s+o],n[o]??0,r)};function um(i,t,e){let{one:n}=t;n.roll&&Wn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Wn(i,-1,-.12,-.42+.012*ae(e,.9),.55,-.15,.35,-.15),n.stick&&Wn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?ot.Rx:ot.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=mt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?ot.Lx:ot.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)i[a+c]=mt(i[a+c],l[c],o)}}var qd={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=pe(Zi(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[ot.hx]=.03*o,i[ot.hy]=-.012-.006*Math.abs(o),i[ot.pr]=.045*o,i[ot.py]=-.05*o,i[ot.sr]=-.06*o+.008*Zi(e,s+4),i[ot.sy]=.05*o+.03*Zi(e*.7,s+2),i[ot.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[ot.pp]=n.hunch*.1;let a=Zi(e*.8,s+9);i[ot.ny]=.42*Math.sign(a)*er(Math.abs(a)*1.9-.25),i[ot.np]=.05+.05*Zi(e*.6,s+7)+n.hunch*.12,i[ot.nr]=.05*Zi(e*.5,s+5)-.02*o,i[ot.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=pe(-o*l);Wn(i,l,.13+n.belly*.06+.012*ae(e,.9,l+s),-.965,.07+.02*ae(e,.7,l*2+s)+n.hunch*.12,0,.12,.05),tr(i,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}um(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),l=pe(a/1.2,.35,1.6),c=t.stride/s.hip,u=.61,h=Math.cos(je*(r-.03)),d=Math.sin(je*(r-.06));i[ot.hx]=.026*o.sway*d,i[ot.hy]=-.004-.009*o.bounce*l*Math.cos(je*2*(r-.045)),i[ot.hz]=.008*Math.sin(je*2*r),i[ot.py]=-.13*c*.8*h,i[ot.pr]=.045*o.sway*d,i[ot.pp]=.03+n.hunch*.1,i[ot.sp]=.055*l+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(je*2*r),i[ot.sy]=.24*c*.8*Math.cos(je*(r-.06)),i[ot.sr]=-.05*o.sway*d,i[ot.np]=.06+n.hunch*.1-.02*Math.cos(je*2*r-.6),i[ot.ny]=.1*Zi(e*.7,t.luck),i[ot.nr]=.02*o.sway*d,i[ot.breath]=Math.sin(e*2.2);for(let m of[1,-1]){let v=((m>0?r:r+.5)%1+1)%1,[M,p,f]=[0,0,0];if(v<u)M=c*(u/2-v),f=-.42*(1-xt(0,.09,v))+.8*xt(.36,u+.03,v)**1.3;else{let _=(v-u)/(1-u),S=-c*(1-u)*.8,[w,g]=[-c*u/2,c*u/2];M=(2*_**3-3*_*_+1)*w+(_**3-2*_*_+_)*S+(-2*_**3+3*_*_)*g+(_**3-_*_)*S,p=.055*o.bounce**.5*Math.sin(Math.PI*_)**1.2*(.6+.4*l),f=mt(.8,-.42,xt(0,.85,_))}tr(i,m,-.018+.02*(o.sway-1),p,M+.015,f,.1);let y=-.52*o.swing*l**.6*Math.cos(je*((m>0?r:r+.5)-.045))+.06,T=.965-.12*pe(y+.1)*l;Wn(i,m,.12+n.belly*.07-.1*pe(y),-Math.cos(y)*T,Math.sin(y)*T+n.hunch*.1,0,.15,-.05-.2*y)}if(um(i,t,e),n.stick){let m=Math.cos(je*(r-.05));Wn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(je*(r-.05))),.48+.16*m,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?ot.Rz:ot.Lz]+=.05*t.lampK*Math.cos(je*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[ot.hx]*=.2,i[ot.hy]=r+.09-1+.03,i[ot.pr]*=.2,i[ot.pp]=-.06,i[ot.sp]=.1+s.hunch*.4+.02*Zi(e*.6,t.luck),i[ot.py]=0;let a=pe(o+.085-r-.03,0,.6),l=Math.max(0,r-o-.1);for(let c of[1,-1])tr(i,c,.03,l,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*c,l?.25+.12*ae(e,1.6,c):0,.12);for(let c of[1,-1])Hd(i,t,c,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Wn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[ot.hz]+=.04,i[ot.sp]+=.13-t.one.hunch*.26,i[ot.sy]+=-n*.24,i[ot.np]=.08,i[ot.ny]=n*.05,tr(i,n,.02,0,.12,0,.1),tr(i,-n,.02,0,-.13,.12,.3),Wn(i,n,-.12,-.2+.012*ae(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[ot.sp]-=.06,i[ot.sr]+=n*.05,i[ot.np]=-.24,i[ot.ny]=n*.22,i[ot.hy]+=.006,Wn(i,n,.48+.02*ae(e,.8),.42+.02*ae(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[ot.sp]-=.07,i[ot.np]=-.42+.03*Zi(e,t.luck),i[ot.ny]=.22*Zi(e*.5,t.luck+1),i[ot.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=xt(0,.16,n)*(1-xt(.62,.98,n));i[ot.sp]=t.one.hunch*.3-.02-.08*s,i[ot.hx]=.03*ae(e,.785),i[ot.pr]=.04*ae(e,.785),i[ot.sr]=-.07*ae(e,.785,-.3),i[ot.np]=.02-.3*s,i[ot.ny]=.16*ae(e,.39),i[ot.nr]=.07*ae(e,.785,.6),i[ot.breath]=2.2*s-.6;for(let r of[1,-1])Hd(i,t,r,mt(0,.52,s),mt(-.55,-.26,s),mt(.42,.62,s)+.04*ae(e,1.1,r),.35,mt(.6,1.4,s),-.2)},write(i,t,e){i[ot.sp]+=.12,i[ot.np]=.42,i[ot.ny]=-.08,Wn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=xt(.86,1,n);Wn(i,-1,mt(-.12,-.42,pe(n/.86)*(1-s))+.012*ae(e,17),-.4+.012*ae(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[ot.sp]-=.05;for(let n of[1,-1])Wn(i,n,-.1,-.5+.008*ae(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=ae(e,7.2);i[ot.sr]+=n*.07,i[ot.np]=-.08,i[ot.nr]=-n*.09,Wn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[ot.pp]=.42,i[ot.sp]=.62,i[ot.np]=.75,i[ot.ny]=0,i[ot.sy]=0,i[ot.hz]=-.1,i[ot.hy]-=.015,i[ot.hx]=0,i[ot.pr]=0;for(let e of[1,-1])tr(i,e,0,0,0,0,.12),Hd(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[ot.tip]=1,i[ot.sp]=.3+.012*n,i[ot.np]=.38,i[ot.nr]=-.2,i[ot.breath]=n*1.8,tr(i,1,.02,0,.12,.5,0),tr(i,-1,.02,0,0,.5,0),Wn(i,1,-.12,.1,.86,.1,.9,0),Wn(i,-1,-.3,-.36,.5,.2,.5,0)}},xm=i=>Array.from({length:i},()=>new V),[rn,ve,On,Tr,Ka,Vd,dm]=xm(7),[As,Kn,ja]=[new fn,new fn,new fn],pb=new Gt,mb=new ui,Gn=(i,t,e,n,s="YXZ")=>i.setFromEuler(mb.set(t,e,n,s));function Ts(i,t,e){return Ka.copy(t).negate().normalize(),Vd.copy(e).addScaledVector(Ka,-e.dot(Ka)).normalize(),dm.crossVectors(Ka,Vd),i.setFromRotationMatrix(pb.makeBasis(dm,Ka,Vd))}var Xd=class{constructor(t,e){this.one=t,this.J=e,this.luck=Qa(t.seed+77)()*40,this.group=new De,this.bones=e.at.map((s,r)=>{let o=new oo;return o.name=Object.keys(j)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new V(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[j.armL,j.foreL,j.handL,1],[j.armR,j.foreR,j.handR,-1],[j.legL,j.shinL,j.footL,1],[j.legR,j.shinR,j.footR,-1]].map(([s,r,o,a],l)=>{let[c,u]=[n(s,r),n(r,o)],h=new V(0,0,1);return{a:s,b:r,c:o,side:a,isArm:l<2,u:c.length()*(l<2?1:1.012),l:u.length()*(l<2?1:1.012),uq:Ts(new fn,c,h).invert(),lq:Ts(new fn,u,h).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Mo),this.one1=new Float32Array(Mo),this.still=new Float32Array(Mo),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?er(this.lampK):0,er(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*pe(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,qd.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=pe(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let l=er(a.w)*a.k;if(l<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let u=0;u<Mo;u++)e[u]=mt(e[u],s[u],er(a.w));continue}let c=o===this.above;n.set(c?e:s),qd[a.name](n,this,r);for(let u=0;u<Mo;u++)e[u]=mt(e[u],n[u],l*(c?fb[u]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(l=>l.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,l=(p,f,y)=>{n[p].position.copy(f),n[p].quaternion.copy(y)},c=(p,f)=>rn.copy(r[p]).sub(r[f]).applyQuaternion(n[f].quaternion).add(n[f].position),u=s[ot.tip],h=this.tipQ??=new fn;if(Gn(h,0,0,u*-Math.PI*.5),Gn(As,s[ot.pp],s[ot.py],s[ot.pr]).premultiply(h),ve.set(s[ot.hx]*a,r[j.pelvis].y+s[ot.hy]*a,s[ot.hz]*a),u<.01){let p=1/0;for(let f of[this.limbs[2],this.limbs[3]]){this.ankle(f,On);let[y,T]=[On.x-(ve.x+r[f.a].x),On.z-ve.z],_=On.y+Math.sqrt(Math.max(.01,((f.u+f.l)*.994)**2-y*y-T*T));p=p===1/0?_:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-_/.008))}ve.y=Math.min(ve.y,p+r[j.pelvis].y-r[j.legL].y)}ve.y=mt(ve.y,.15*e.k*o.wide+.02,u),ve.x-=u*.3*e.k,l(j.pelvis,ve,As);let d=s[ot.breath];Gn(Kn,s[ot.sp]*.45,s[ot.sy]*.4,s[ot.sr]*.5),n[j.spine].quaternion.copy(As).multiply(Kn),n[j.spine].position.copy(c(j.spine,j.pelvis)),Gn(Kn,s[ot.sp]*.55-d*.011,s[ot.sy]*.6,s[ot.sr]*.5),n[j.chest].quaternion.copy(n[j.spine].quaternion).multiply(Kn),n[j.chest].position.copy(c(j.chest,j.spine)),n[j.chest].scale.set(1+d*.006,1,1+d*.012);let m=s[ot.py]+s[ot.sy],[v,M]=[s[ot.np],s[ot.ny]];this.eye.w>.001&&(M=mt(M,pe(this.eye.yaw-m,-1.25,1.25),this.eye.w),v=mt(v,pe(this.eye.pitch,-.85,.8),this.eye.w)),Gn(Kn,v,m+M,s[ot.nr]+s[ot.sr]*.3).premultiply(h),ja.copy(n[j.chest].quaternion).slerp(Kn,.5),l(j.neck,c(j.neck,j.chest),ja),l(j.head,c(j.head,j.neck),Kn),Gn(this.yawQ??=new fn,0,m,0).premultiply(h);for(let p of this.limbs){let{side:f}=p;if(p.isArm){let y=f>0?ot.Lx:ot.Rx;ve.set(s[y]*f,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let T=xt(-.4,.8,s[y+1]);c(p.a,j.chest),rn.y+=T*.035*e.k+d*.0022,rn.addScaledVector(On.set(f,0,0).applyQuaternion(n[j.chest].quaternion),-T*.022*e.k);let _=f>0?this.goalL:this.goalR;_&&_.w>.001&&ve.lerp(On.copy(_.at).sub(rn),_.w),On.set(-f*.42-f*s[y+3],.3+1.4*pe(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(p,rn,ve,On),Kn.copy(n[p.b].quaternion),n[p.c].quaternion.copy(Kn).multiply(Gn(ja,-s[y+5],-f*s[y+4],0))}else{let y=f>0?ot.fLx:ot.fRx;this.ankle(p,ve),Gn(Kn,s[y+3],s[y+4]*f,0),c(p.a,j.pelvis),u>0&&(Tr.set(r[p.c].x+.01*f,-a*(f<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(h).add(rn),f<0&&(Tr.y=Math.max(Tr.y,.05)),ve.lerp(Tr,u),Kn.slerp(Gn(ja,.5,0,0).premultiply(h),u)),ve.sub(rn),On.set(f*(.12+s[y+4]*.6),.25,1).applyQuaternion(Gn(ja,0,s[ot.py]*.5,0)).normalize(),u>0&&On.lerp(Tr.set(0,.3,1).applyQuaternion(h),u),this.bend(p,rn,ve,On),n[p.c].quaternion.copy(Kn)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?ot.fLx:ot.fRx,l=s[a+3],c=l>0?.095*r.k:-.05*r.k,{x:u,y:h,z:d}=o[e],[m,v]=[Math.sin(l),Math.cos(l)];return n.set(u+s[a]*r.hip*t,s[a+1]*r.hip+h*v+c*m,s[a+2]*r.hip+d+c-c*v+h*m)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,l=pe(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),c=Tr.copy(n).normalize(),u=s.addScaledVector(c,-s.dot(c)).normalize(),h=(o*o-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-h*h))*(t.isArm?-1:1);r[t.a].position.copy(e);let m=r[t.b].position.copy(e).addScaledVector(c,h).addScaledVector(u,d),v=r[t.c].position.copy(e).addScaledVector(c,l),M=new V().subVectors(m,e),p=new V().subVectors(v,m);Ts(r[t.a].quaternion,M,u).multiply(t.uq),Ts(r[t.b].quaternion,p,u).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(P,C)=>(rn.copy(e[C].position).sub(e[P].position).applyQuaternion(As.copy(this.tipQ).invert()),Math.atan2(rn.z,-rn.y)),[l,c,u,h]=[a(j.legL,j.shinL),a(j.legR,j.shinR),a(j.shinL,j.footL),a(j.shinR,j.footR)],d=(P,C,U=130,B=15)=>{let O=`v${P}`;if(!(t>0)||t>.2){n[P]=C,n[O]=0;return}let D=Math.ceil(t/.012);for(let z=0;z<D;z++)n[O]+=((C-n[P])*U-n[O]*B)*(t/D),n[P]+=n[O]*(t/D)},m=Math.max(l,c),v=xt(.8,1.3,m);d("f",Math.max(0,m)*mt(.9,.98,v)),d("f2",mt(pe(Math.max(u,h),0,.6)*.9,Math.max(u,h),v));let M=Math.min(l,c);d("b",mt(Math.min(0,M)*.85,.2,v)),d("b2",mt(Math.max(-.42,Math.min(0,u,h)*.55),0,v),90,12);let p=.012*ae(this.time,1.7,this.luck),f=(P,C,U,B=0)=>{let O=P===j.skirtF2||P===j.skirtB2?rn.copy(s[P]).sub(s[C]).applyQuaternion(e[C].quaternion).add(e[C].position):rn.copy(s[P]).sub(s[j.pelvis]).applyQuaternion(e[j.pelvis].quaternion).add(e[j.pelvis].position);e[P].position.copy(O),Gn(e[P].quaternion,-U,this.now[ot.py]*.7,B).premultiply(this.tipQ)};f(j.skirtF,j.pelvis,n.f+p),f(j.skirtB,j.pelvis,n.b-p);let y=(l+c)/2;f(j.skirtL,j.pelvis,mt(l*.42+y*.1,m*.9,v),this.now[ot.pr]*.5+v*.05),f(j.skirtR,j.pelvis,mt(c*.42+y*.1,m*.9,v),this.now[ot.pr]*.5-v*.05),f(j.skirtF2,j.skirtF,n.f2+p*2),f(j.skirtB2,j.skirtB,n.b2-p*2);let T=this.group.matrixWorld,_=gb.copy(T).invert(),S=(P,C,U,B,O)=>{let D=ve.copy(C).applyMatrix4(T),z=this.swing[P];(!z||!(t>0)||t>.2||z.at.distanceTo(D)>U*4+.5)&&(z=this.swing[P]={at:D.clone().setY(D.y-U),v:new V});let K=Math.max(1,Math.ceil(t/.01)),q=t/K;for(let H=0;H<K&&q>0;H++)z.v.y-=9.8*q,z.v.x+=O*ae(this.time,1.3,this.luck)*q,z.v.z+=O*ae(this.time,.9,this.luck+1)*q,z.v.multiplyScalar(Math.exp(-B*q)),On.copy(z.at).addScaledVector(z.v,q).sub(D).setLength(U).add(D),z.v.subVectors(On,z.at).divideScalar(q),z.at.copy(On);return Tr.copy(z.at).applyMatrix4(_).sub(C)},w=(P,C)=>{let U=P>0?j.handL:j.handR;return C.set(-P*.014,-.075*r.k,.018).applyQuaternion(e[U].quaternion).add(e[U].position)};this.palm=w;let g=w(-o.lampHand,e[j.lamp].position),E=S("lamp",g,.34,3.4,.1);if(Gn(As,0,this.now[ot.py]+this.now[ot.sy],0),On.set(0,0,1).applyQuaternion(As),Ts(e[j.lamp].quaternion,E,On),o.scarf){let P=e[j.tail];P.position.copy(rn.copy(s[j.tail]).sub(s[j.chest]).applyQuaternion(e[j.chest].quaternion).add(e[j.chest].position));let C=new V(0,0,1).applyQuaternion(e[j.chest].quaternion),U=(q,H)=>{let X=q.dot(C);return X<H&&q.addScaledVector(C,H-X),q},B=s[j.tail].distanceTo(s[j.tail2]),O=U(S("tail",P.position,B,3,.7).clone(),.03*r.k+o.belly*.03),D=s[j.tail2].clone().sub(s[j.tail]);Ts(P.quaternion,O,C).multiply(Ts(Kn,D,fm).invert());let z=e[j.tail2];z.position.copy(rn.copy(D).applyQuaternion(P.quaternion).add(P.position));let K=U(S("tail2",z.position,B,3,1.2).clone(),-.01);Ts(z.quaternion,K,C).multiply(Ts(Kn,D.setX(0).setZ(0),fm).invert())}if(o.cup||o.stick){let P=e[j.tool];w(-1,P.position);let C=[...this.layers,...this.above].reduce((U,B)=>["write","carry","sleep"].includes(B.name)?Math.max(U,er(B.w)*B.k):U,this.holdR);if(P.scale.setScalar(Math.max(1e-4,1-xt(.2,.6,C))),o.cup)P.position.add(rn.set(.03,.03,.02).applyQuaternion(this.yawQ)),Gn(P.quaternion,0,this.now[ot.py]+this.now[ot.sy]-2.2,0);else{let U=r.hip*.93,B=this.layers.find(z=>z.name==="walk")?.w??0,O=Math.sin(je*(this.phase-.1))*.17*er(B)+.05;Gn(P.quaternion,O,this.now[ot.py]*.5,.05);let D=P.position.y-Math.cos(O)*U;(D<0||B<.5)&&(P.position.y-=D)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},gb=new Gt,fm=new V(0,0,1);function vm(i={}){if(i.who==="plumb")return xb(i);let{detail:t=1,pointLight:e=!1}=i,n=cb(i),{clay:s,J:r}=ub(n,t),o=new Xd(n,r),{group:a,bones:l}=o;a.name=i.who??"somebody";let c=s.slots.length,u=new on,h=new Float32Array(c*3),d=new Float32Array(c*2),m=mm.map(H=>new Wt(n.colors[H]));for(let H=0;H<c;H++){let X=m[s.slots[H]],et=s.shades[H];h.set([X.r*et,X.g*et,X.b*et],H*3),d.set([s.slots[H]===ht.glass?1:0,s.warms[H]],H*2)}u.setAttribute("position",new Kt(s.points,3)),u.setAttribute("normal",new Kt(s.normals,3)),u.setAttribute("color",new ke(h,3)),u.setAttribute("wear",new ke(d,2)),u.setAttribute("skinIndex",new ea(s.bones,4)),u.setAttribute("skinWeight",new Kt(s.weights,4));let v=s.index.findIndex(H=>H>=s.lampFrom);u.setIndex(s.index);let M=i.material??Rh(new Ai({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new oa(u,M);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let f=l.map(H=>new Gt().makeTranslation(H.position.clone().negate()));f[j.lamp].identity(),f[j.tool].identity(),a.add(p),p.bind(new aa(l,f),new Gt);let y=new ro(new xr({map:gm(),color:wo,blending:gs,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,l[j.lamp].add(y),y.position.y=-.17;let T=e?new Ws(wo,0,9,1.7):void 0;T&&(M.userData.dress&&(M.userData.dress.lampSelf.value=.3),l[j.lamp].add(T),T.position.y=-.17);let _={left:new De,right:new De,both:new De};a.add(_.left,_.right,_.both);let S={},w=!1,g=0,E,P,C,U,B=new V(1/0),O=0,D=Qa(n.seed)()*90,z=(H,X)=>H.head?H.head(X):H.userData?.person?H.userData.person.head(X):H.isObject3D?H.getWorldPosition(X):X.copy(H),K={get light(){return g},set light(H){g=H,H>0&&(w=!0)},get visible(){return w},set visible(H){w=H,H||(g=0)},color:M.userData.dress?.lampColor.value??wo.clone(),pointLight:T,position:(H=new V)=>l[j.lamp].localToWorld(H.set(0,-.17,0))},q={who:i.who,group:a,mesh:p,material:M,lantern:K,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(H,X=1,{seconds:et=.55,seat:pt}={}){if(!qd[H])throw new Error(`No pose is called ${H}`);pt!==void 0&&(o.seat=pt);let _t=o.layers.at(-1);return _t.name===H?_t.goal=X:(H==="walk"&&(o.phase=.86),o.layers.push({name:H,w:0,k:X,goal:X,seconds:et})),q},over(H,X=1,{seconds:et=.5}={}){for(let _t of o.above)_t.leaves=_t.name!==H;if(!H)return q;let pt=o.above.find(_t=>_t.name===H);return pt?Object.assign(pt,{goal:X,seconds:et}):o.above.push({name:H,w:0,k:X,goal:X,seconds:et}),q},lookAt(H){return P=H??void 0,q},reachFor(H){return C=H??void 0,q},go(H,X,et=1.1*Math.sqrt(r.hip/.86)){return U?.done(!1),new Promise(pt=>{U={x:H,z:X,speed:et,v:0,done:pt},q.pose("walk")})},hold(H,X="right"){let et=S[X];return et&&_[X].remove(et),S[X]=H??void 0,H&&_[X].add(H),et},hand(H,X=new V){return a.localToWorld(o.palm(H==="left"?1:-1,X))},head(H=new V){return l[j.head].localToWorld(H.set(0,r.skull*.75,0))},update(H){if(U){let[nt,gt]=[U.x-a.position.x,U.z-a.position.z],wt=Math.hypot(nt,gt);U.v+=pe(Math.min(U.speed,.25+wt*1.6)-U.v,-H*2.4,H*2.4);let Nt=Math.min(wt,U.v*H);if(wt>.02){let Yt=(Math.atan2(nt,gt)-a.rotation.y+Math.PI*3)%je-Math.PI;a.rotation.y+=Yt*(1-Math.exp(-H*6)),a.position.x+=nt/wt*Nt,a.position.z+=gt/wt*Nt}else{let{done:Mt}=U;U=void 0,q.pose("stand",1,{seconds:.45}),Mt(!0)}}a.updateMatrixWorld();let X=rn.setFromMatrixPosition(a.matrixWorld);if(H>0&&B.x!==1/0){let nt=Math.hypot(X.x-B.x,X.z-B.z)/H/a.scale.x;O=nt<12?mt(O,nt,1-Math.exp(-H*9)):O}B.copy(X),o.pace=q.speed??(O>.04?O:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((w?1:0)-o.lampK)*(1-Math.exp(-H*7));for(let[nt,gt]of[["holdL",S.left||S.both],["holdR",S.right||S.both],["holdBoth",S.both]])o[nt]+=((gt?1:0)-o[nt])*(1-Math.exp(-H*8));if(o.eye.w+=((P?1:0)-o.eye.w)*(1-Math.exp(-H*5)),P){z(P,ve),a.worldToLocal(ve).sub(l[j.head].position),ve.y-=r.skull;let nt=1-Math.exp(-H*7);o.eye.yaw+=(Math.atan2(ve.x,ve.z)-o.eye.yaw)*nt,o.eye.pitch+=(-Math.atan2(ve.y,Math.hypot(ve.x,ve.z))-o.eye.pitch)*nt}let et=[...o.layers,...o.above].find(nt=>["reach","lift","wave"].includes(nt.name)&&!nt.leaves),pt=!et||et.name==="reach"?o.giving:et.name==="lift"?o.raises:o.waves;for(let[nt,gt]of[["goalL",1],["goalR",-1]]){let wt=o[nt]??={at:new V,w:0};wt.w+=((C&&et&&gt===pt?et.w*et.k:0)-wt.w)*(1-Math.exp(-H*9)),C&&gt===pt&&(z(C,ve),a.worldToLocal(ve),ve.y+=.05,wt.w<.05?wt.at.copy(ve):wt.at.lerp(ve,1-Math.exp(-H*12)))}o.update(H),_.left.position.copy(o.palm(1,rn)),_.right.position.copy(o.palm(-1,rn)),_.both.position.copy(_.left.position).add(_.right.position).multiplyScalar(.5),Gn(As,0,o.now[ot.py]+o.now[ot.sy],0);for(let nt of Object.values(_))nt.quaternion.copy(As);E!==w&&(E=w,u.setDrawRange(0,w?1/0:v));let _t=o.time*1+D,Ht=g*(1+.035*Math.sin(_t*11.3)*Math.sin(_t*7.1)+.03*Math.sin(_t*3.7));M.userData.dress&&(M.userData.dress.lampLight.value=Ht,l[j.lamp].updateWorldMatrix(!1,!1),K.position(M.userData.dress.lampAt.value)),y.visible=Ht>.004,y.material.opacity=Math.min(1,Ht)*.6,T&&(T.intensity=Ht*1.5)},dispose(){u.dispose(),i.material||M.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=q,q.update(0),q}function xb({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new De;n.name="plumb";let s=new De;n.add(s);let r=i/.34,o=(D,z,K)=>{let q=Li(D);return new fs(Array.from({length:K+1},(H,X)=>{let[et,pt]=q(X/K);return new At(Math.max(0,pt)*r,et*r)}),z)},a=new Ai({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};a.onBeforeCompile=D=>{D.uniforms.uFire=l,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=Rh(new Ai({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new me(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new me(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new me(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let u=new me(new ps(.0125*r,.0032*r,8,20),c);u.position.y=.136*r,s.add(u);for(let D of s.children)D.castShadow=!0;let h=new ro(new xr({map:gm(),color:wo,blending:gs,depthWrite:!1,transparent:!0,opacity:.6}));h.scale.setScalar(.62*r),s.add(h);let d=new me(new Yn(.0011*r,.0017*r,.34*r,5,8,!0),new zi({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:gs,vertexColors:!0})),m=d.geometry.attributes.position;d.geometry.setAttribute("color",new Kt(Array.from({length:m.count},(D,z)=>{let K=pe(.5-m.getY(z)/(.34*r))**1.6;return[K,K,K]}).flat(),3)),d.position.y=.318*r,s.add(d);let v=e?new Ws(wo,2,8,1.7):void 0;v&&s.add(v);let M=1,[p,f]=["stand",1],y,T,_=t*3.7,S,w=new V(1/0),[g,E,P,C]=xm(4),U=new De;s.add(U);let B=1.25,O={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return M},set light(D){M=D},visible:!0,pointLight:v,position:(D=new V)=>s.getWorldPosition(D)},speed:void 0,pose(D,z=1){return p=D,f=z,O},over(D,z=1){return D&&O.pose(D,z),O},lookAt(D){return y=D??void 0,O},reachFor(D){return T=D??void 0,O},go(D,z,K=1.2){return new Promise(q=>{S={x:D,z,v:K,done:q}})},hold(D){let z=U.children[0];return U.clear(),D&&U.add(D),z},hand:(D,z=new V)=>s.localToWorld(z.set(0,-.2*r,0)),head:(D=new V)=>s.getWorldPosition(D),update(D){_+=D;let z=_;if(S){let[pt,_t]=[S.x-n.position.x,S.z-n.position.z],Ht=Math.hypot(pt,_t),nt=Math.min(Ht,Math.min(S.v,Ht*2+.05)*D);if(Ht>.01)n.position.x+=pt/Ht*nt,n.position.z+=_t/Ht*nt;else{let{done:gt}=S;S=void 0,gt(!0)}}n.updateMatrixWorld(),rn.setFromMatrixPosition(n.matrixWorld),D>0&&w.x!==1/0&&g.lerp(ve.subVectors(rn,w).divideScalar(D).clampLength(0,6),1-Math.exp(-D*6)),w.copy(rn),P.set(.05*ae(z,.7),B+.05*ae(z,1.3)+.02*ae(z,2.9),.05*ae(z,.9,1));let[K,q,H]=[.05*ae(z,1.1),.05*ae(z,.8,2),1];(p==="sleep"||p==="sit")&&(P.y=mt(B,p==="sleep"?.3:.75,f)+.02*ae(z,.8),H=p==="sleep"?.35+.08*ae(z,.9):1),p==="bow"&&(K=.75*f),p==="wave"&&(q=.45*f*ae(z,7)),p==="look"&&(K=-.35*f),p==="lift"&&(P.y+=.5*f),p==="reach"&&(P.z+=.35*f),p==="sing"&&(P.y+=.08*ae(z,1.57),H=1+.25*ae(z,1.57)),p==="write"&&(P.x+=f*(.16*ae(z,.8)+.02*ae(z,9)),P.z+=.2+.03*ae(z,7.3),P.y-=.12,q=.12*ae(z,9)),T&&P.lerp(n.worldToLocal(pm(T,C)).setY(C.y+.2*r),f),y&&(n.worldToLocal(pm(y,C)).sub(P).normalize(),K+=.22*C.z,q-=.22*C.x),ve.copy(g).applyQuaternion(n.getWorldQuaternion(As).invert()),K+=pe(ve.z*.2,-.6,.6),q-=pe(ve.x*.2,-.6,.6);let X=D>0?1-Math.exp(-D*5):1;s.position.lerp(P,X),E.x+=(K-E.x)*(D>0?1-Math.exp(-D*7):1),E.z+=(q-E.z)*(D>0?1-Math.exp(-D*7):1),s.rotation.set(E.x,z*.25,E.z);let et=M*H*(1+.03*ae(z,9));l.value=et,h.material.opacity=pe(et)*.55,d.material.opacity=.7*pe(et),v&&(v.intensity=2.2*et)},dispose(){s.traverse(D=>{D.geometry?.dispose(),D.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=O,O.update(0),O}var pm=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Gd=4;var DE=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Gd-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Gd*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Gd.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${j.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var Ch=class{position=[];kind=[];quad(t,e,n,s,r){this.position.push(...t,...e,...n,...t,...n,...s);for(let o=0;o<6;o++)this.kind.push(r)}triangle(t,e,n,s){this.position.push(...t,...e,...n);for(let r=0;r<3;r++)this.kind.push(s)}box([t,e,n],[s,r,o],a){this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],a),this.quad([s,e,n],[t,e,n],[t,r,n],[s,r,n],a),this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],a),this.quad([s,e,o],[s,e,n],[s,r,n],[s,r,o],a),this.quad([t,r,o],[s,r,o],[s,r,n],[t,r,n],a),this.quad([t,e,n],[s,e,n],[s,e,o],[t,e,o],a)}geometry(){let t=new $n;return t.setAttribute("position",new Kt(this.position,3)),t.setAttribute("kind",new Kt(this.kind,1)),t.computeVertexNormals(),t}};function vb(){let i=new Ch;i.box([-4.3,-9,-3.4],[4.3,.7,3.4],4),i.box([-4,.7,-3.1],[4,5.2,3.1],0),i.triangle([-4,5.2,3.1],[4,5.2,3.1],[0,8.6,3.1],0),i.triangle([4,5.2,-3.1],[-4,5.2,-3.1],[0,8.6,-3.1],0);for(let e of[-1,1]){let s=l=>[[e*5,4.45,l],[0,8.95,l],[0,9.45,l],[e*5,4.8500000000000005,l]],[r,o]=[s(4.1),s(-4.1)],a=(l,c,u,h,d)=>e>0?i.quad(l,c,u,h,d):i.quad(h,u,c,l,d);a(r[3],o[3],o[2],r[2],1),a(o[0],r[0],r[1],o[1],3),a(r[0],r[3],r[2],r[1],3),a(o[3],o[0],o[1],o[2],3),a(r[0],o[0],o[3],r[3],3)}i.box([1.9,6,-1.8],[3.1,10.2,-.6],4),i.box([-.75,.7,3.05],[.75,3.7,3.22],3);let t=(e,n,s,r,o=3.16)=>{i.quad([e-s,n-r,o],[e+s,n-r,o],[e+s,n+r,o],[e-s,n+r,o],2),i.box([e-s-.14,n-r-.14,o-.1],[e-s,n+r+.14,o+.1],3),i.box([e+s,n-r-.14,o-.1],[e+s+.14,n+r+.14,o+.1],3),i.box([e-s,n+r,o-.1],[e+s,n+r+.14,o+.1],3),i.box([e-s-.1,n-r-.16,o-.1],[e+s+.1,n-r,o+.26],3),i.box([e-.05,n-r,o-.05],[e+.05,n+r,o+.06],3),i.box([e-s,n-.05,o-.05],[e+s,n+.05,o+.06],3)};t(-2.35,2.75,.78,.82),t(2.35,2.75,.78,.82),t(0,6.3,.5,.5);for(let e of[-1,1]){let n=e*4.04,s=[[n,2,.8],[n,2,-.8],[n,3.6,-.8],[n,3.6,.8]];i.quad(...e>0?s:s.reverse(),2)}i.box([-1.2,-9,3.2],[1.2,.5,4.6],4),i.box([-3.8,.2,3.3],[-1.7,.95,4],3);for(let e=0;e<3;e++)i.box([-4.9,.3+e*.75,-2.6],[-4.05,.95+e*.75,1.6-e*.4],3);return i.geometry()}var _b=`varying vec3 p, n, o; varying float k, on; flat varying float luck;
${Ii}
void main(){
  vec3 N = normalize(n);
  vec4 a = texture2D(noise, vec2(o.x + o.z * 1.3, o.y) * .035 + luck), b = texture2D(noise, vec2(o.x - o.z, o.y * 7.) * .06 + luck * 3.);
  vec3 c = vec3(0.), col = vec3(.1); float wetness = .06;
  if (k < .5) {
    float board = abs(fract(o.x * .9 + o.z * .9) - .5);
    col = mix(vec3(.115,.085,.062), vec3(.24,.19,.145), b.r) * (.55 + .5 * a.g) * smoothstep(.0, .06, board);
  } else if (k < 1.5) {
    float row = abs(o.x) * 1.5;
    float gap = abs(fract(o.z * 1.15 + floor(row) * .5) - .5);
    float one = fract(sin(floor(row) * 7.1 + floor(o.z * 1.15 + floor(row) * .5) * 3.7) * 43.7);
    col = mix(vec3(.060,.062,.078), vec3(.135,.13,.15), a.r * .6 + one * .4) * (.45 + .55 * smoothstep(0., .22, fract(row))) * (.6 + .4 * smoothstep(.02, .08, gap));
    N = normalize(N + (vec3(a.g, a.b, a.r) - .5) * .35 + (one - .5) * .1); wetness = .55;
  } else if (k < 2.5) {
    float flame = .86 + .14 * sin(time * 7. + luck * 40.) * sin(time * 3.1 + luck * 9.);
    c = mix(vec3(1.2,.48,.13), vec3(2.0,1.02,.38), smoothstep(-.4, 1., a.r * 1.2 + (o.y - 2.6) * -.25)) * on * flame * 1.1;
    col = vec3(.02,.022,.03); wetness = .8;
  } else if (k < 3.5) { col = mix(vec3(.050,.034,.024), vec3(.125,.083,.055), b.g); wetness = .12; }
  else if (k < 4.5) { col = mix(vec3(.07,.07,.08), vec3(.19,.185,.19), a.r * a.g * 2.); wetness = .16; }
  else if (k < 5.5) { col = vec3(.44,.29,.10); wetness = .6; }
  c += col * fallsOn(p, N, .1) * 1.5 + shines(p, N, 40.) * wetness * .28;
  if (k < 1.5 || k > 2.5) c += col * vec3(1.,.52,.19) * on * max(.35 + .65 * dot(N, vec3(0., -.35, .9)), 0.) * exp(-length(o - vec3(0., 2.6, 5.4)) * .30) * 3.4;
  gl_FragColor = vec4(c, 1.);
}`,So=(i,t=!0)=>{let e=new di(new Float32Array(i*4),4);return t?e.setUsage(go):e};function yb(){let i=new Ch,t=8,e=n=>{let s=n/t*9-4.5,r=Math.abs(s)/4.5;return{x:s*(1+.04*r),wide:1.55*(1-r**2.6)+.03,top:.95+.75*r**2.4,low:-.7+.5*r**3}};for(let n=0;n<t;n++){let[s,r]=[e(n),e(n+1)];for(let o of[1,-1]){let[a,l]=[[[s.x,s.low,o*s.wide*.55],[r.x,r.low,o*r.wide*.55]],[[s.x,s.top,o*s.wide],[r.x,r.top,o*r.wide]]],c=[[s.x,s.top,o*s.wide*.86],[r.x,r.top,o*r.wide*.86]],u=[[s.x,.25,o*s.wide*.6],[r.x,.25,o*r.wide*.6]],h=(d,m,v,M,p)=>o>0?i.quad(d,m,v,M,p):i.quad(M,v,m,d,p);h(a[0],a[1],l[1],l[0],0),h(l[0],l[1],c[1],c[0],3),h(c[0],c[1],u[1],u[0],3),h(u[0],u[1],[r.x,.25,0],[s.x,.25,0],3)}}return i.box([-1.6,.75,-1.1],[-1,.9,1.1],3),i.box([1.5,.75,-1.05],[2.1,.9,1.05],3),i.box([1.72,.3,-.09],[1.9,6.4,.09],3),i.box([1.1,5.6,-.06],[1.75,5.72,.06],3),i.box([.86,4.75,-.22],[1.3,5.4,.22],2),i.box([.82,5.4,-.26],[1.34,5.52,.26],5),i.geometry()}var Ih=i=>ym(i,vb(),({isBoat:t})=>!t),_m=i=>ym(i,yb(),({isBoat:t})=>t,"float a = sin(time * .8 + spot.x) * .05; q.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); q.y += sin(time * 1.1 + spot.z) * .16;");function ym(i,t,e,n=""){let s=i.length,[r,o]=[So(s,!1),So(s)];i.forEach((l,c)=>{r.array.set([l.x,l.y,l.z,e(l,c)?l.size:0],c*4),o.array.set([l.turn,l.luck,1,.9+l.luck*.25],c*4)}),t.setAttribute("spot",r),t.setAttribute("look",o),t.instanceCount=s;let a=new me(t,new we({uniforms:{...Ne},vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck; uniform float time;
void main(){
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  o = position; k = kind; luck = look.y; on = look.z; n = normal; vec3 q = position * vec3(1., look.w, 1.); ${n}
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:_b}));return a.frustumCulled=!1,{mesh:a,light:(l,c)=>(o.array[l*4+2]=c,o.needsUpdate=!0)}}var bb={transparent:!0,blending:Xs,blendSrc:Hi,blendDst:Hi},Mb=()=>{let i=new $n;return i.setAttribute("position",new ke(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=0,i};function bm(i){let t=Mb(),[e,n]=[So(i),So(i)];t.setAttribute("spot",e),t.setAttribute("tint",n);let s=new me(t,new we({...bb,depthWrite:!1,vertexShader:`attribute vec4 spot, tint; varying vec2 u; varying vec3 c;
void main(){ u = position.xy; c = tint.rgb; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w; q.z += spot.w * 1.; gl_Position = projectionMatrix * q; if (tint.r + tint.b < .002) gl_Position = vec4(2.); }`,fragmentShader:"varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float g = pow(1. - r, 2.6) + .5 * exp(-r * r * 90.); gl_FragColor = vec4(c * g, 0.); }"}));s.frustumCulled=!1;let r=0;return{mesh:s,begin:()=>r=0,put(o,a,l,c,u,h,d){r>=i||(e.array.set([o,a,l,c],r*4),n.array.set([u,h,d,0],r*4),r++)},end(){t.instanceCount=r,e.needsUpdate=n.needsUpdate=!0}}}function Mm(i){let t=[new fs([[.02,0],[.6,0],[.62,.15],[.5,.9],[.42,1.5],[.38,1.95],[.28,2.26],[0,2.42]].map(([o,a])=>new At(o,a)),12),new zs(.34,12,9).translate(0,2.72,.04),new zs(.39,12,8,0,Math.PI*2,0,1.5).rotateX(-.35).translate(0,2.78,-.02)].map(o=>o.toNonIndexed()),e=new $n;for(let[o,a]of[["position",3],["normal",3]])e.setAttribute(o,new Kt(t.flatMap(l=>[...l.attributes[o].array]),a));e.setAttribute("kind",new Kt(t.flatMap((o,a)=>Array(o.attributes.position.count).fill(a)),1));let[n,s]=[So(i.length),So(i.length)];i.forEach(({x:o,y:a,z:l,size:c,luck:u,isBoat:h},d)=>{if(h)return n.array.set([o-.5,a+.5,l+.2,c*.78],d*4),s.array.set([u,0,1,0],d*4);n.array.set([o-(1.1+u*1.2)*c,a+.3*c,l+5.1*c,c*(.72+u*.22)],d*4),s.array.set([u,0,1,0],d*4)}),e.setAttribute("spot",n),e.setAttribute("look",s),e.instanceCount=i.length;let r=new me(e,new we({uniforms:{...Ne},side:bn,vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying vec4 l; varying float k; uniform float time;
void main(){ o = position; k = kind; l = look; n = normal; vec3 q = position; q.x += q.y * .03 * sin(time * .8 + look.x * 50.); q.y += look.y; p = q * spot.w + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 p, n, o; varying vec4 l; varying float k; ${Ii}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  vec3 h = fract(l.x * vec3(7.3, 13.7, 29.1));
  vec3 col = k < .5 ? mix(vec3(.10,.07,.07), vec3(.34,.24,.20), h) : k < 1.5 ? mix(vec3(.52,.36,.28), vec3(.24,.14,.10), h.x) : mix(vec3(.07,.06,.06), vec3(.36,.33,.30), h.y);
  vec3 c = col * fallsOn(p, N, .3) * 1.5 + pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  c += col * vec3(1.,.55,.21) * l.z * (.30 + .70 * max(dot(N, normalize(vec3(.55, .35, .75))), 0.)) * .55;
  gl_FragColor = vec4(c, 1.);
}`}));return r.frustumCulled=!1,{mesh:r,set(o,a,l){s.array[o*4+1]=a,s.array[o*4+2]=l,s.needsUpdate=!0}}}var _n=4,Ee={x:-250,y:9,z:560},[Jt,se,Ie,Le]=[0,1,2,3],Ar=4,nr=(i=0,t=0,e=0)=>new V(i,t,e),Cr=(i,{rough:t=.85,metal:e=0,carve:n=.5,grain:s=1,rim:r=1.2,...o}={})=>Rh(new Ai({color:i,roughness:t,metalness:e,...o}),{carve:n,grain:s,rim:r}),Rr=Cr("#6d4a33",{rough:.62}),Ki=Cr("#3c2a22",{rough:.7}),Ji=Cr("#2b2c33",{rough:.5,metal:.4}),wb=Cr("#1d2338",{rough:.62,carve:.8,rim:1.1}),Sb=Cr("#c47a35",{rough:.8,carve:.15}),wm=Cr("#f2b13c",{rough:.3,metal:.35,carve:0,grain:.3,emissive:"#7a4405",emissiveIntensity:.55}),Eb=Cr("#8d93b8",{rough:.35,metal:.5,carve:0,grain:.3}),Tb=new zi({color:new Wt(3,1.75,.72)});function be(i,t,{at:e=[0,0,0],turn:n=[0,0,0],to:s}={}){let r=new me(i,t);return r.position.set(...e),r.rotation.set(...n),r.castShadow=r.receiveShadow=!0,s?.add(r),r}var Bn=(i,t,e)=>new ks(i,t,e),Ab={wide:{step:[2.5,.6,.22],half:.95,barrel:.78,stairs:3,box:[1.52,.02,.2],size:1},tall:{step:[1.3,1.3,.42],half:.62,barrel:-.62,stairs:5,box:[.52,0,.52],size:.74}},Rb=({step:[i,t,e]})=>[0,1,2,3].map(n=>nr((n-1.5)*i,(3-n)*t,(n-1.5)*e));function Cb({half:i},t){let[e,n]=[215,90],s=new fi(30,13,e,n).rotateX(-Math.PI/2),{position:r}=s.attributes,[o,a]=[t[0],t[3]],l=c=>{if(c<o.x-i)return[o.y+nn((o.x-i-c)/5)*2.2,o.z];if(c>a.x)return[a.y-nn((c-a.x-6.5)/2.4)*5,a.z];let u=t.findLastIndex(v=>v.x<=c+.001);if(u<0)return[o.y,o.z];let[h,d]=[t[u],t[Math.min(3,u+1)]],m=d===h?0:(c-h.x)/(d.x-h.x);return[ie(h.y,d.y,m),ie(h.z,d.z,m)]};for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getZ(c),[d,m]=l(u),v=Math.max(0,h-m-.75),M=Math.max(0,m-1-h),p=bo(u*.42+9,h*.42,6)-.3,f=fe(.25+v*.6+M*.5);r.setX(c,u+(xn(u*.9,h*.9+5)-.5)*.5*f),r.setY(c,Math.max(-6,d-.42+p*1.9*f-v*(.9+.8*xn(u*.7,3.3))-M*.7))}return s.computeVertexNormals(),be(s,wb)}function Sm(i,t=1.7){let e=new De,n=hn(Math.round(i*900)),s=Math.round(i*2/.24);for(let r=0;r<s;r++){let o=i*2/s;be(Bn(o-.018,.06,t+(n()-.5)*.07),r%3?Rr:Ki,{at:[-i+o*(r+.5),-.03+(n()-.5)*.012,0],turn:[0,(n()-.5)*.012,0],to:e})}for(let r of[-1,1])be(Bn(i*2+.06,.13,.1),Ki,{at:[0,-.13,r*(t/2-.06)],to:e});for(let r of[-1,1])for(let o of[-1,1])be(Bn(.13,3.4,.13),Ki,{at:[r*(i-.08),-1.75,o*(t/2-.12)],to:e});return e}function Ib(){let i=new De;be(new Yn(.035,.045,2.3,10),Ki,{at:[0,1.15,0],to:i}),be(Bn(.34,.045,.045),Ki,{at:[.13,2.2,0],to:i});let t=new De;t.position.set(.27,1.96,0),i.add(t);let e=be(new Yn(.075,.06,.2,12),Tb.clone(),{to:t});e.castShadow=!1;for(let s of[-.12,.12])be(new Yn(.1,.09,.03,12),Ji,{at:[0,s,0],to:t});be(new da(.1,.09,12),Ji,{at:[0,.18,0],to:t});let n=new Ws("#ffac55",0,46,1.7);return n.position.set(0,-.02,.16),t.add(n),{group:i,lamp:t,glass:e,light:n,is:0,wanted:0}}var Em={high:.66,wide:.25};function Lb(){let i=new De,t=[[.2,0],[.235,.16],[.25,.33],[.235,.5],[.205,.65],[0,.65]].map(([e,n])=>new At(e,n));be(new fs(t,20),Rr,{to:i});for(let e of[.13,.5])be(new ps(.238,.014,6,24),Ji,{at:[0,e,0],turn:[Math.PI/2,0,0],to:i});return i}function Tm(i=.27,t=.135){let e=new zs(1,40,26),{position:n}=e.attributes;for(let s=0;s<n.count;s++){let[r,o,a]=[n.getX(s),n.getY(s),n.getZ(s)],l=o>0?Math.max(0,Math.cos(r*7.4))**9*.16*o:0;n.setXYZ(s,r*i,(o>0?o*.9-l:o*.5)*t,a*t)}return e.computeVertexNormals(),be(e,Sb)}function Pb(i){let t=new De,e=new ao(i);return e.colorSpace=Pn,be(Bn(.46,.46,.03),Rr,{at:[0,.27,-.02],to:t}),be(new fi(.4,.4),new Ai({map:e,roughness:.9}),{at:[0,.27,.001],to:t}).castShadow=!1,t.rotation.x=-.16,t}var Ph={wide:.88,high:.5,deep:.46};function Db(){let i=new De,{wide:t,high:e,deep:n}=Ph;be(Bn(t+.1,.06,n+.1),Rr,{at:[0,-.03,0],to:i});for(let o of[-1,1])be(Bn(.07,1.1,n),Ki,{at:[o*(t/2-.04),-.6,0],to:i});be(Bn(t,.04,n),Ki,{at:[0,.02,0],to:i});for(let o of[-1,1])for(let a of[-1,1])be(Bn(.035,e,.035),Ji,{at:[o*(t/2-.017),e/2,a*(n/2-.017)],to:i});for(let o of[-1,1])be(Bn(t,.03,.035),Ji,{at:[0,e-.015,o*(n/2-.017)],to:i});let s=new Yn(.011,.011,e,8);for(let o of[-.31,-.2,.2,.31])be(s,Ji,{at:[o,e/2,n/2-.017],to:i});for(let o of[-1,1])for(let a of[-.1,0,.1])be(s,Ji,{at:[o*(t/2-.017),e/2,a],to:i});let r=new De;r.position.set(0,e+.005,-n/2),be(Bn(t+.05,.05,n+.05),Rr,{at:[0,.025,n/2],to:r});for(let o of[-.29,.29])be(Bn(.05,.056,n+.06),Ji,{at:[o,.027,n/2],to:r});return i.add(r),{group:i,lid:r}}function Nb(i){let t=new De,e=be(new Yn(.155,.155,.07,36),Eb,{turn:[Math.PI/2,0,0],to:t});e.castShadow=!0;let n=new Ai({map:i,emissive:"#ffffff",emissiveMap:i,emissiveIntensity:.3,roughness:.8});be(new ua(.13,36),n,{at:[0,0,.037],to:t}).castShadow=!1;let s=new De;be(new ps(.085,.022,8,20,Math.PI),Ji,{at:[0,.07,0],to:s});for(let r of[-1,1])be(new Yn(.022,.022,.1,8),Ji,{at:[r*.085,.03,0],to:s});return s.position.y=.12,t.add(s),{group:t,bow:s,material:n}}var Ub=18,Yd=.15,Lh=.056,Fb=[{who:"ida",props:!1,turn:.5},{seed:9,props:!1,turn:.22,look:{garment:"coat",head:"beanie",hair:"bob",beard:0,belly:0,hunch:0,scarf:!0,shawl:!1,height:1.68,colors:{coat:"#3f7f56",accent:"#e0c690",legs:"#2b3b3a",skin:"#c98860",hair:"#3a2419"}}},{seed:33,props:!1,turn:-.12,look:{garment:"jacket",hem:.72,flare:.035,belt:!1,collar:!0,head:"hat",hair:"short",beard:.9,belly:.4,hunch:0,scarf:!1,shawl:!1,height:1.76,colors:{coat:"#3a6ea5",accent:"#a5432f",legs:"#33364a",skin:"#8a5436",hair:"#2c1a14"}}},{who:"tomas",props:!1,turn:-.42}];function Am(i,t,e){let n=new De;n.scale.setScalar(_n),n.position.set(Ee.x,Ee.y,Ee.z),i.add(n);let s=new ga("#7d8ad6","#2b2230",.9),r=(_,S)=>(_.castShadow=!0,_.shadow.mapSize.set(1024,1024),Object.assign(_.shadow.camera,{left:-S,right:S,top:S*.8,bottom:-S*.8,near:10,far:320}),_.shadow.normalBias=.12,_.shadow.radius=4,_.target.position.set(Ee.x+4,Ee.y+4,Ee.z),i.add(_,_.target),_);r(new co("#ffd0a0",1.5),34).position.set(Ee.x-60,Ee.y+66,Ee.z+110);let a=r(new co("#b9a2ff",0),34);a.position.set(Ee.x+80,Ee.y+90,Ee.z-110),i.add(s);let l=Fb.map(({turn:_,...S})=>{let w=vm(S);return w.turn=w.turnTo=_,n.add(w.group),w}),c=l.map(()=>n.add(Lb()).children.at(-1)),u=l.map(()=>Ib());n.add(...u.map(_=>_.group));let h=new De;be(Bn(1.3,.06,.62),Rr,{at:[0,.79,0],to:h}),be(Bn(1.34,.12,.04),Ki,{at:[0,.72,.3],to:h});for(let _ of[-.58,.58])for(let S of[-.24,.24])be(Bn(.07,.78,.07),Ki,{at:[_,.39,S],to:h});for(let[_,S,w,g]of[[.12,.88,-.1,.3],[.44,.88,-.02,-.3],[.28,.88,.18,.05],[.28,1.06,.03,.5]]){let E=Tm();E.position.set(_,S,w),E.rotation.y=g,h.add(E)}let d=Pb(t);d.position.set(-.36,.82,.02),d.visible=!1,h.add(d),n.add(h);let m=Object.fromEntries(Object.entries(Ab).map(([_,S])=>{let w=Rb(S),g=new De;g.add(Cb(S,w)),w.forEach((B,O)=>{let D=Sm(S.half);if(D.position.copy(B),g.add(D),O===3){let H=Sm(1);H.position.set(B.x+S.half+1.02,B.y,B.z),g.add(H);return}let z=w[O+1],K=B.x+S.half,q=z.x-S.half;for(let H=1;H<=S.stairs;H++){let X=H/(S.stairs+1),et=Math.max(.3,(q-K)/S.stairs+.04);be(Bn(et,.07,.95),H%2?Rr:Ki,{at:[ie(K,q,X),ie(B.y,z.y,X)-.03,ie(B.z,z.z,X)],to:g})}}),n.add(g);let E=(B,O,D)=>({x:Ee.x+B*_n,y:Ee.y+O*_n,z:Ee.z+D*_n}),[P,C]=[w[0],w[3]],U=Ih([{...E(P.x-S.half-1.5,P.y-.3,P.z-2.9),size:2.5,turn:.1,luck:.3},{...E(C.x+S.half+4.4,C.y-.3,C.z-3.4),size:2.4,turn:-.12,luck:.7}]);return i.add(U.mesh),U.light(0,.42),U.light(1,.42),[_,{layout:S,spots:w,own:g,huts:U.mesh}]})),v,M=Array.from({length:Ub},()=>{let _=be(new Yn(Yd*.985,Yd,Lh*.74,28),wm,{to:n});return be(new ps(Yd*.8,.011,6,28),wm,{at:[0,Lh*.37,0],turn:[Math.PI/2,0,0],to:_}),_.visible=!1,{mesh:_,owner:void 0,place:0,turn:Math.random()*6}}),p=new ao(e);p.colorSpace=Pn,p.anisotropy=8;let f=[Jt,se,Ie].map(()=>{let _={...Db(),lock:Nb(p),is:0,wanted:0,lift:1,isOpen:!0,shine:0,rattle:0,place:nr()};return Object.assign(_.lock,{is:0,wanted:0,bowIs:0,isOpen:!1,way:void 0}),n.add(_.group,_.lock.group),_}),y=Tm(.3,.15);l[Le].hold(y,"both"),y.position.set(0,.02,.1);let T={group:n,people:l,lanterns:u,coins:M,code:d,boxes:f,get spots(){return v.spots},get half(){return v.layout.half},lay(_){v=m[_?"tall":"wide"];for(let g of Object.values(m))g.own.visible=g.huts.visible=g===v;let{spots:S,layout:w}=v;l.forEach((g,E)=>{g.guest||(g.group.position.copy(S[E]),c[E].position.set(S[E].x+w.barrel,S[E].y,S[E].z+.42),u[E].group.position.set(S[E].x-(w.half-.12)*Math.sign(w.barrel),S[E].y,S[E].z-.62),u[E].group.scale.x=Math.sign(w.barrel))}),f.forEach((g,E)=>g.place.set(...w.box).add(S[E])),h.position.set(S[3].x+w.half+.72,S[3].y,S[3].z+.1),l[Jt].guest&&T.visit(!0)},at(_,S=0,w=0,g=0){let E=v.spots[_];return{x:Ee.x+(E.x+S)*_n,y:Ee.y+(E.y+w)*_n,z:Ee.z+(E.z+g)*_n}},pile:_=>M.filter(S=>S.owner===_),till(_,S=0){let{x:w,y:g,z:E}=c[_].position;return{x:Ee.x+w*_n,y:Ee.y+(g+Em.high+S)*_n,z:Ee.z+E*_n}},deal(_,{drops:S=!1,only:w}={}){if(!w)for(let g of M)g.owner=g.way=void 0;_.forEach((g,E)=>{if(!(w&&!w.includes(E))){for(let P of T.pile(E))P.owner=void 0;M.filter(P=>P.owner===void 0).slice(0,g).forEach((P,C)=>Object.assign(P,{owner:E,place:C,way:S?{t:-C*.09,seconds:.4,from:void 0}:void 0}))}})},give(_,S,w=1/0,{seconds:g=.75,apart:E=.07,onLand:P=()=>{}}={}){let C=T.pile(_).sort((B,O)=>O.place-B.place).slice(0,w),U=T.pile(S).length;return C.forEach((B,O)=>Object.assign(B,{owner:S,place:U+O,way:{t:-O*E,seconds:g,from:B.mesh.position.clone(),onLand:()=>P(O)}})),C.length*E+g},visit(_){let S=l[Jt];if(S.guest=_,!_)return T.lay(v===m.tall);S.group.position.set(v.spots[3].x+v.layout.half+1.72,v.spots[3].y,v.spots[3].z+.12)},lockAt:_=>f[_].lock.group.getWorldPosition(nr()),overBox(_,S=0){let{x:w,y:g,z:E}=f[_].place;return{x:Ee.x+w*_n,y:Ee.y+(g+(Ph.high+S)*v.layout.size)*_n,z:Ee.z+E*_n}},showLock(_){let{lock:S}=f[Ie];S.held=nr(..._),S.isOpen=!1,S.wanted=1},handOutLock(_){let S=f[Ie].lock.held??f[Ie].lock.from,{lock:w}=f[_];Object.assign(w,{held:void 0,from:S,isOpen:!0,wanted:1,is:_===Ie?w.is:1,way:{t:0}})},box(_,{isThere:S,isOpen:w,isLocked:g}){let E=f[_];S!==void 0&&(E.wanted=E.lock.wanted=S?1:0),w!==void 0&&(E.isOpen=w),g!==void 0&&(E.lock.isOpen=!g)},handOver(){let[_,S]=[l[Jt],l[Le]],w=n.worldToLocal(y.getWorldPosition(nr()));S.hold(null,"both"),n.add(y),T.loafWay={t:0,from:w,done:()=>(_.hold(y,"both"),y.position.set(0,.02,.1))}},loaf:(_=nr())=>y.getWorldPosition(_),update(_,S,w){a.intensity=7*w,l.forEach((C,U)=>{if(!C.group.visible)return;let B=C.guest?void 0:v.spots[U];C.back=Ke(C.back??0,C.backTo??0,_,3.2),B&&C.group.position.set(B.x,B.y,B.z-C.back*.75),C.now=Ke(C.now??C.turn,C.turnTo,_,4.5),C.group.rotation.y=C.now,C.update(_)}),u.forEach((C,U)=>{C.is=Ke(C.is,C.wanted,_,3.5);let B=C.is*(1+.05*Math.sin(S*9+U*2)*Math.sin(S*4.1+U));C.light.intensity=46*B,C.glass.material.color.setRGB(.06+3*B,.05+1.75*B,.05+.72*B),C.lamp.rotation.z=Math.sin(S*1.3+U)*.05});let{size:g}=v.layout;f.forEach((C,U)=>{let{group:B,lid:O,lock:D,place:z}=C;C.is=Ke(C.is,C.wanted,_,7),C.lift=Ke(C.lift,C.isOpen?1:0,_,9),C.shine=Ke(C.shine,0,_,1.3),C.rattle=Math.max(0,C.rattle-_),B.visible=C.is>.02,B.position.copy(z),B.scale.setScalar(Math.max(.001,C.is*g)),O.rotation.x=-1.75*C.lift,D.is=Ke(D.is,D.wanted,_,7),D.bowIs=Ke(D.bowIs,D.isOpen?1:0,_,16),D.bow.position.y=.12+.07*D.bowIs,D.bow.rotation.y=.9*D.bowIs,D.material.emissiveIntensity=.3+.7*C.shine,D.group.visible=D.is>.02&&(B.visible||!!(D.held||D.way));let K=nr(0,Ph.high-.1,Ph.deep/2+.05).multiplyScalar(g).add(z),q=g;if(D.held)D.group.position.copy(v.spots[Le]).add(D.held),q=1.45;else if(D.way){D.way.t+=_/.95;let X=Fn(fe(D.way.t));D.group.position.copy(v.spots[Le]).add(D.from).lerp(K,X),D.group.position.y+=Math.sin(X*Math.PI)*.5,q=ie(1.45,g,X),D.way.t>=1&&(D.way=void 0)}else D.group.position.copy(K);let H=Math.sin(C.rattle*42)*Math.min(1,C.rattle*2.5);D.group.rotation.set(0,0,H*.28),O.rotation.x-=Math.abs(H)*.05,D.group.scale.setScalar(Math.max(.001,D.is*q))});let E=(C,U,B)=>{if(C>=Ar){let{x:K,y:q,z:H}=f[C-Ar].place;return[K+(U%2?.215:-.215)*g,q+(.04+Lh*(Math.floor(U/2)+.5))*g,H+.02*g]}let{x:O,y:D,z}=c[C].position;return[O+Math.sin(B*5)*.03,D+Em.high+Lh*(U+.5),z+Math.cos(B*5)*.03]};for(let C of M){let{mesh:U,owner:B,place:O,way:D}=C;if(U.visible=B!==void 0&&!(D&&!D.from&&D.t<0),B===void 0)continue;let z=E(B,O,C.turn);if(U.scale.setScalar(Ke(U.scale.x,B>=Ar?g:1,_,6)),D){D.t+=_/D.seconds;let K=fe(D.t),q=D.from??nr(z[0],z[1]+.9,z[2]),H=D.from?Fn(K):K*K;U.position.set(ie(q.x,z[0],H),ie(q.y,z[1],H)+(D.from?Math.sin(K*Math.PI)*.55:0),ie(q.z,z[2],H)+(D.from?Math.sin(K*Math.PI)*.45:0)),U.rotation.set(D.from?Math.sin(K*Math.PI)*1.3:0,C.turn,D.from?K*Math.PI*2:0),K>=1&&(C.way=void 0,D.onLand?.())}else U.position.set(...z),U.rotation.set(0,C.turn,0)}let{loafWay:P}=T;if(P){P.t+=_/1.1;let C=fe(P.t),U=l[Jt].group.position;y.position.set(ie(P.from.x,U.x-.3,Fn(C)),ie(P.from.y,U.y+.8,Fn(C))+Math.sin(C*Math.PI)*.22,ie(P.from.z,U.z+.3,Fn(C))),C>=1&&(T.loafWay=void 0,P.done())}}};return T}var Rm=[46,26,40],Eo={time:Ne.time,wet:Ne.wet,eye:Ne.eye,blur:{value:1},shape:{value:new At},turn:{value:new Xt}};function Cm(i){let t=hn(3),e=new $n;e.setAttribute("position",new ke(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=Float32Array.from({length:i*4},(r,o)=>o%4<3?t()*Rm[o%4]:t());e.setAttribute("spot",new di(n,4)),e.instanceCount=i;let s=new me(e,new we({uniforms:Eo,side:bn,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xs,blendSrc:Hi,blendDst:ya,vertexShader:`attribute vec4 spot; uniform float time, blur, wet; uniform vec3 eye; uniform vec2 shape; uniform mat3 turn;
varying vec2 u; varying float along, a; flat varying vec2 side;
const vec3 box = vec3(${Rm.join(".,")}.);
void main(){
  vec3 dir = normalize(vec3(.10, -1., .03));
  float fast = 8.5 + 1.5 * spot.w;
  // The block of rain hangs before the eye and repeats itself.
  vec3 ahead = turn * vec3(0., 0., -box.z * .52);
  vec3 p = mod(spot.xyz + dir * fast * time - eye - ahead + box * .5, box) - box * .5 + ahead + eye;
  float size = mix(.0075, .017, spot.w * spot.w) + .040 * pow(fract(spot.w * 7.13), 14.), half_ = size + fast * blur * .5;
  vec4 A = projectionMatrix * viewMatrix * vec4(p - dir * (half_ - size), 1.), B = projectionMatrix * viewMatrix * vec4(p + dir * (half_ - size), 1.);
  if (A.w < .9 || B.w < .9 || fract(spot.w * 91.7) > wet) { gl_Position = vec4(2.); return; }
  vec2 s = shape * .5, P = A.xy / A.w * s, Q = B.xy / B.w * s, d = Q - P; float l = length(d); d = l > .01 ? d / l : vec2(0., -1.);
  float r = size / A.w * projectionMatrix[1][1] * s.y, wide = max(r, .55);
  u = vec2(position.x, position.y); along = 1. + l * .5 / wide; side = vec2(-d.y, d.x);
  a = min(1., r / wide) * mix(1., mix(1., .22, smoothstep(1.2, 4., r)), smoothstep(1., 8., l / wide)) * mix(1., .30, smoothstep(0., 8., l / wide)) * smoothstep(1., 2.6, A.w) * smoothstep(box.z, box.z * .7, A.w);
  gl_Position = vec4((mix(P, Q, position.y * .5 + .5) + side * position.x * wide + d * position.y * wide) / s, 0., 1.);
}`,fragmentShader:`varying vec2 u; varying float along, a; flat varying vec2 side;
void main(){
  vec2 q = vec2(u.x, sign(u.y) * max(abs(u.y) * along - along + 1., 0.));
  float r = dot(q, q); if (r > 1.) discard;
  vec2 way = vec2(side.y, -side.x);
  float edge = smoothstep(1., .72, r), k = a * edge;
  // A ball of water turns the picture round.
  vec2 off = -(side * q.x + way * q.y) * (.16 + .30 * r);
  float bright = pow(max(1. - length(q - vec2(-.38, .42)), 0.), 6.) * 1.8 + pow(r, 4.) * .30 + smoothstep(1.5, 6., along) * .8;
  gl_FragColor = vec4(off * k, bright * k, k);
}`}));return s.frustumCulled=!1,s}var Dh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ob=new ms(-1,1,1,-1,0,1),$d=class extends on{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},Bb=new $d,Nh=class{constructor(t){this._mesh=new me(Bb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ob)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Uh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Im={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var To=class i extends Dh{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new pn(r,o,{type:cn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new pn(r,o,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Im;this.highPassUniforms=La.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=La.clone(Uh.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Uh.vertexShader,fragmentShader:Uh.fragmentShader,premultipliedAlpha:!0,blending:gs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new zi,this._fsQuad=new Nh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new we({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};To.BlurDirectionX=new At(1,0);To.BlurDirectionY=new At(0,1);var kb=document.querySelector("#storm"),Oe=new lh({canvas:kb,powerPreference:"high-performance",antialias:!1});Oe.outputColorSpace=mr;Oe.setClearColor(0,0);Oe.autoClear=!1;var Me=new wn(46,1,1,9e3),pi=new wn(46,1,1,9e3),Ir=new ki,Oh=new ki,Bh=new ki,Jd=new ki,zb=new ki,Dm=new ki;Dm.add(Cm(innerWidth<700?2600:5200));var Zd=new me(new fi(2,2));Zd.frustumCulled=!1;var Hb=new ms(-1,1,1,-1,0,1),Vb="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",Lr=i=>new pn(4,4,{type:cn,...i}),nl=Lr({samples:4,depthTexture:new Ti(4,4,ni)}),Kd=Lr({depthBuffer:!1}),zh=Lr({depthBuffer:!1}),jd=Lr({}),Qd=Lr({depthBuffer:!1}),kh=Lr({depthBuffer:!1}),tf=Lr({depthBuffer:!1});wr.mirror.value=jd.texture;wr.sky.value=zh.texture;var ef=(i,t,e={})=>new we({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:Vb,fragmentShader:i,...e}),Nm=ef(`varying vec2 uv_; uniform sampler2D picture; uniform vec2 dot_;
void main(){ vec4 c = texture2D(picture, uv_) * .25;
for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 d = vec2(cos(a), sin(a)); c += texture2D(picture, uv_ + d * dot_ * 1.2) * .115; c += texture2D(picture, uv_ + vec2(d.x - d.y, d.x + d.y) * dot_ * 1.3) * .0725; }
gl_FragColor = c; }`,{picture:{value:Kd.texture},dot_:{value:new At}}),Lm=ef(`varying vec2 uv_;
uniform sampler2D picture, depth, clouds, flashes; uniform mat4 back; uniform float thick;
${Ii}
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, z) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - eye; float far = length(ray); ray /= far;
  vec3 above = texture2D(clouds, uv_).rgb, c;
  if (z >= 1.) { c = above; far = 2600.; }
  else {
    c = texture2D(picture, uv_).rgb;
    vec3 p = at.xyz;
    // The mountain goes up into the clouds, and rain hangs before all that is far.
    float wisp = texture2D(noise, p.xy * .0021 + time * .002).r + .5 * texture2D(noise, p.xy * .0083 - time * .004).g;
    float into = smoothstep(${ws-170}., ${ws+30}., p.y + (wisp - .75) * 210.);
    float veil = 1. - exp(-pow(far / 1250., 1.7) * (.55 + .5 * wet));
    // Banks of mist lie on the slope.
    float bank = smoothstep(.62, 1.15, wisp) * smoothstep(20., 120., p.y) * .30 * wet;
    vec3 mist = vec3(.028,.033,.058) + glow * .42 * mix(vec3(1.), VIOLET, .85);
    c = mix(c, mist, clamp(bank * smoothstep(120., 500., far), 0., 1.));
    c = mix(c, mist * 1.05, veil * (p.y < .5 ? mix(.72, 1., smoothstep(700., 2300., far)) : 1.));
    c = mix(c, above, into);
  }
  // Every light hangs in the wet air.
  for (int i = 0; i < ${Jn}; i++) {
    if (i >= lampCount) break;
    if (lampAt[i].w < 0.) continue;
    vec3 v = lampAt[i].xyz - eye; float b = dot(v, ray), size = lampAt[i].w * .6 + 6., q = sqrt(max(dot(v, v) - b * b, 0.) + size * size);
    float s = (atan((far - b) / q) + atan(b / q)) / q;
    c += lampIs[i] * mix(vec3(.80,.72,1.), VIOLET, clamp(q / 200., 0., .9)) * s * thick * exp(-q * .0016) * (.35 + .65 * wet) * smoothstep(${ws+260}., ${ws-60}., lampAt[i].y);
  }
  vec4 f = texture2D(flashes, uv_);
  c = c * (1. - clamp(f.a, 0., 1.)) + f.rgb;
  gl_FragColor = vec4(c, 1.);
}`,{...Ne,picture:{value:nl.texture},depth:{value:nl.depthTexture},clouds:{value:zh.texture},flashes:{value:Qd.texture},back:{value:new Gt},thick:{value:.1}}),Ao=new To(new At(256,256),.4,.72,1),il={picture:{value:kh.texture},drops:{value:tf.texture},clock:{value:0},light:{value:1},shape:{value:1},wideGlow:{value:new V}},Gb=ef(`varying vec2 uv_; uniform sampler2D picture, drops; uniform float clock, light, shape; uniform vec3 wideGlow;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main(){
  vec4 w = texture2D(drops, uv_);
  vec2 d = uv_ - .5; vec2 e = d * vec2(min(shape, 1.), min(1. / shape, 1.) * .5 + .5); float r = dot(e, e);
  vec2 off = w.a > .001 ? w.xy / vec2(max(shape, 1.), max(1. / shape, 1.)) : vec2(0.);
  vec2 u = clamp(uv_ + off, .003, .997);
  vec3 c = vec3(texture2D(picture, u - d * r * .0026).r, texture2D(picture, u).g, texture2D(picture, u + d * r * .0026).b);
  c = mix(c, c * 1.2 + (vec3(.075,.088,.135) + wideGlow * 7.) * w.z / max(w.a, .001), w.a);
  c *= 1. - smoothstep(.12, .62, r) * .55;
  c = film(c * light);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .5);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(clock * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .026 * (1. - .5 * c), 1.);
}`,il),tl=1,el=1;function Um({W:i,H:t,ratio:e}){[tl,el]=[i,t],Oe.setPixelRatio(e),Oe.setSize(tl,el,!1);let[n,s]=[Math.round(tl*e),Math.round(el*e)];for(let l of[nl,Qd,kh,tf])l.setSize(n,s);jd.setSize(Math.round(n*.4),Math.round(s*.4));let r=Math.min(.5,470/Math.max(n,s)),[o,a]=[Math.round(n*r),Math.round(s*r)];Kd.setSize(o,a),zh.setSize(o,a),Nm.uniforms.dot_.value.set(1/o,1/a),Ao.setSize(n>>1,s>>1),Qs.shape.value.set(n,s),Qs.thin.value=e,Eo.shape.value.set(n,s),il.shape.value=tl/el,Me.aspect=tl/el}var Fm=new Set,Fh=(i,t)=>{Fm.has(i)||(Zd.material=i,Oe.setRenderTarget(t),Oe.render(Zd,Hb))},Pm=new Gt().makeScale(1,-1,1),Wb=new Gt().makeScale(-1,1,1);function Om(i){Me.updateProjectionMatrix(),Me.updateMatrixWorld(),Ne.eye.value.copy(Me.position);let t=new Gt().multiplyMatrices(Me.matrixWorld,Me.projectionMatrixInverse);Xa.uniforms.back.value.copy(t),Xa.uniforms.frame.value=(Xa.uniforms.frame.value+1)%64,Lm.uniforms.back.value.copy(t),wr.skyBy.value.multiplyMatrices(Me.projectionMatrix,new Gt().extractRotation(Me.matrixWorldInverse)),Eo.turn.value.setFromMatrix4(Me.matrixWorld),Fh(Xa,Kd),Fh(Nm,zh),pi.projectionMatrix.multiplyMatrices(Wb,Me.projectionMatrix),pi.projectionMatrixInverse.copy(pi.projectionMatrix).invert(),pi.matrixWorldInverse.multiplyMatrices(Me.matrixWorldInverse,Pm),pi.matrixWorld.copy(pi.matrixWorldInverse).invert(),pi.matrixAutoUpdate=pi.matrixWorldAutoUpdate=!1,wr.mirrorBy.value.multiplyMatrices(pi.projectionMatrix,Me.matrixWorldInverse).multiply(Pm),Oe.setRenderTarget(jd),Oe.clear();for(let e of Ir.children)e.userData.thin?.(.35);Oe.render(Ir,pi);for(let e of Ir.children)e.userData.thin?.(1);Oe.render(Oh,pi),Qs.depth.value=null,Qs.isMirror.value=1,Oe.render(Bh,pi),Qs.isMirror.value=0,Oe.setRenderTarget(nl),Oe.clear(),Oe.render(Ir,Me),Oe.render(Jd,Me),Oe.render(Oh,Me),Qs.depth.value=nl.depthTexture,Oe.setRenderTarget(Qd),Oe.clear(),Oe.render(Bh,Me),Oe.render(zb,Me),Fh(Lm,kh),Fm.has(Ao)||Ao.render(Oe,null,kh,i,!1),Oe.setRenderTarget(tf),Oe.clear(),Oe.render(Dm,Me),Fh(Gb,null)}var Bm={en:{title:"The Flash Runs Back",slow:"You want to buy bread with bitcoin. The next page of the book comes in about ten minutes, and it has room for only a few thousand payments. For the whole world.",idea:"So small payments are passed along from hand to hand, between people who have set some bitcoin aside for it. Only much later is it written into the book. That is called Lightning.",problem:"But the people in between are strangers. What if one of them simply keeps the money?",stepOne:"Tom\xE1s, the baker, thinks of a secret word. And he hands out a lock that only this word can open.",stepTwo:"Ida puts the money for the bread into a box with that lock. The next one does the same with a box of their own, all the way to Tom\xE1s.",stepThree:"Tom\xE1s opens the last box with his word, and is paid. Now the one before him knows the word too, opens the next box, and so on, back to Ida.",safe:"Without the word, no box opens. So nobody can run off with the money. And if somebody drops out, each box goes back to whoever filled it.",quick:"You notice nothing of all this. You scan, a few seconds, and it is paid.",take:"You can pay through strangers without having to trust them.",next:"And who gets to see what you buy?",s1:"A word and a lock",s2:"Money in locked boxes",s3:"The word runs back",cues:{page:"The next page",room:"it has room",world:"For the whole",aside:"people who",later:"Only much",name:"That is called",keep:"one of them",lock:"And he hands",only:"only this word",another:"The next one",learns:"Now the one",run:"nobody can run",drops:"if somebody",back:"each box",scan:"You scan",few:"a few",paid:"it is paid"},ida:"Ida",tomas:"Tom\xE1s, baker",stranger:"a stranger",page:"The next page of the book",book:"The book",minutes:"in about 10 minutes",full:"full",bread:"Ida\u2019s bread",waits:"has to wait",aside:"set aside for this",written:"written down, much later",keeps:"keeps it",nothing:"gets nothing",secret:"his secret word",fill:"Put the money in",paid:"paid",extra:"one coin more",shut:"stays shut",gone:"drops out",returned:"back with Ida",scan:"Scan to pay",wait:"One moment",done:"Paid",pool:["cinnamon","driftwood","lullaby","thimble","buttermilk","marmalade","sparrow","moonrise","chestnut","windmill","sourdough","nutmeg","feather","honeycomb","rosemary","starfish"],truth:["The baker\u2019s word stands for a real secret: 32 random bytes, made on your device. The lock is its fingerprint (a SHA-256), and the sign on it is drawn from that. At every box the word was really checked against the lock before a coin moved. The boxes, the coins, the phone and its code are only drawn.","In the real network, computers do all this for people, usually in a few seconds. Each one on the way knows only its two neighbours. How much they keep for passing a payment on is up to them. One coin each is here so that you can see it.","The bright part of a lightning flash really runs from the ground up into the cloud, at about a third of the speed of light. The charge flows down, the light climbs. Here it is slowed down very much.","Nobody here had to be good or to be trusted. Each did what was good for them, and it held. Adam Ferguson saw in 1767 that much of what holds us together was made by people and planned by nobody.","One honest limit: it needs a way with enough money on it, and somebody at home at the other end. If not, it fails and nobody has paid. In a bad case the money stays locked in for hours or days, until the time of the lock has run out and each box goes back."]},de:{title:"Der Blitz l\xE4uft zur\xFCck",slow:"Du willst Brot mit Bitcoin bezahlen. Die n\xE4chste Seite im Buch kommt in etwa zehn Minuten, und auf sie passen nur ein paar Tausend Zahlungen. F\xFCr die ganze Welt.",idea:"Kleine Zahlungen gehen deshalb von Hand zu Hand, \xFCber Leute, die daf\xFCr etwas Bitcoin beiseitegelegt haben. Ins Buch geschrieben wird erst viel sp\xE4ter. Das Ganze hei\xDFt Lightning.",problem:"Nur sind die Leute dazwischen Fremde. Was, wenn einer von ihnen das Geld einfach beh\xE4lt?",stepOne:"Tom\xE1s, der B\xE4cker, denkt sich ein geheimes Wort aus. Und er verteilt ein Schloss, das nur dieses Wort \xF6ffnet.",stepTwo:"Ida legt das Geld f\xFCr das Brot in eine Kiste mit diesem Schloss. Der N\xE4chste macht dasselbe mit einer eigenen Kiste, bis hin zu Tom\xE1s.",stepThree:"Tom\xE1s \xF6ffnet die letzte Kiste mit seinem Wort und bekommt sein Geld. Jetzt kennt auch der vor ihm das Wort, \xF6ffnet die n\xE4chste Kiste, und so weiter, zur\xFCck bis zu Ida.",safe:"Ohne das Wort geht keine Kiste auf. Also kann auch keiner mit dem Geld abhauen. Und steigt einer aus, geht jede Kiste an den zur\xFCck, der sie gef\xFCllt hat.",quick:"Du merkst von alldem nichts. Du scannst, ein paar Sekunden, und es ist bezahlt.",take:"Du kannst \xFCber Fremde bezahlen, ohne ihnen vertrauen zu m\xFCssen.",next:"Und wer bekommt zu sehen, was du kaufst?",s1:"Ein Wort und ein Schloss",s2:"Geld unter Verschluss",s3:"Das Wort l\xE4uft zur\xFCck",cues:{page:"Die n\xE4chste Seite",room:"auf sie passen",world:"F\xFCr die ganze",aside:"\xFCber Leute",later:"Ins Buch",name:"Das Ganze",keep:"einer von ihnen",lock:"Und er verteilt",only:"nur dieses Wort",another:"Der N\xE4chste",learns:"Jetzt kennt",run:"Also kann",drops:"Und steigt",back:"geht jede Kiste",scan:"Du scannst",few:"ein paar",paid:"es ist bezahlt"},ida:"Ida",tomas:"Tom\xE1s, B\xE4cker",stranger:"ein Fremder",page:"Die n\xE4chste Seite im Buch",book:"Das Buch",minutes:"in etwa 10 Minuten",full:"voll",bread:"Idas Brot",waits:"muss warten",aside:"daf\xFCr beiseitegelegt",written:"aufgeschrieben, viel sp\xE4ter",keeps:"beh\xE4lt es",nothing:"bekommt nichts",secret:"sein geheimes Wort",fill:"Geld hineinlegen",paid:"bezahlt",extra:"eine M\xFCnze mehr",shut:"bleibt zu",gone:"steigt aus",returned:"wieder bei Ida",scan:"Scannen und zahlen",wait:"Einen Moment",done:"Bezahlt",pool:["Zimtstern","Treibholz","Wiegenlied","Fingerhut","Buttermilch","Marmelade","Spatz","Mondschein","Kastanie","Windm\xFChle","Sauerteig","Muskat","Feder","Honigwabe","Rosmarin","Seestern"],truth:["Hinter dem Wort des B\xE4ckers steckt ein echtes Geheimnis: 32 zuf\xE4llige Bytes, entstanden auf deinem Ger\xE4t. Das Schloss ist sein Fingerabdruck (ein SHA-256), und das Zeichen darauf ist daraus gezeichnet. An jeder Kiste wurde das Wort wirklich am Schloss gepr\xFCft, bevor eine M\xFCnze flog. Die Kisten, die M\xFCnzen, das Handy und sein Code sind nur gezeichnet.","Im echten Netz erledigen das Computer f\xFCr die Leute, meist in wenigen Sekunden. Wer unterwegs weiterreicht, kennt nur seine beiden Nachbarn. Wie viel er daf\xFCr beh\xE4lt, bestimmt er selbst. Hier ist es je eine M\xFCnze, damit man es sieht.","Der helle Teil eines Blitzes l\xE4uft wirklich vom Boden hinauf in die Wolke, mit rund einem Drittel der Lichtgeschwindigkeit. Die Ladung flie\xDFt hinunter, das Licht klettert hinauf. Hier ist er stark verlangsamt.","Niemand musste hier gut sein, und niemand musste vertrauen. Jeder tat, was ihm selbst n\xFCtzt, und es trug. Adam Ferguson sah schon 1767, dass vieles, was uns zusammenh\xE4lt, von Menschen gemacht und von niemandem geplant ist.","Und ehrlich: Es braucht einen Weg, auf dem genug Geld liegt, und am anderen Ende jemanden, der da ist. Sonst klappt es nicht, und niemand hat bezahlt. Im schlechten Fall liegt das Geld Stunden oder Tage fest, bis die Zeit des Schlosses abl\xE4uft und jede Kiste zur\xFCckgeht."]}};var nf={en:{slow:9.95,idea:11.14,problem:4.92,stepOne:6.72,stepTwo:8.17,stepThree:10.8,safe:9.06,quick:4.67,take:2.97,next:2.21},de:{slow:8.39,idea:9.11,problem:4.61,stepOne:5.9,stepTwo:6.66,stepThree:9.35,safe:7.71,quick:4.3,take:3.03,next:1.95}};var cl=Math.min(innerWidth,innerHeight)<600,{sin:si,max:xi,min:Do,hypot:zm,random:Lo,abs:Wh,PI:hl}=Math,Xb=5,Yb=[Jt,se,Ie,Le],Bo=new Va(4,[[Jt,se],[se,Ie],[Ie,Le]],()=>.5);for(let i of Bo.channels)i.money={[i.a]:100,[i.b]:100};for(let i of Bo.fee)Object.assign(i,{base:1,part:0});var vi={word:Ld()};vi.lock=Pd(vi.word);vi.steps=Bo.along(Yb,Xb);var gi=vi.steps.map(({amount:i})=>i);V0(vi.lock);G0(vi.lock);var Hm=Ih(Qt),Vm=_m(Qt),Rs=bm(700),Gm=Mm(Qt),sl=new Float32Array(Qt.length).fill(9),No=new Th(1,Sr.map(([i,t])=>[Bd(Qt[i]),Bd(Qt[t])])),re=new Eh(0),$t=Am(Ir,yh,Cd),{people:$e,lanterns:Po}=$t;Ir.add(sm(Qt),rm(Qt,cl?3400:6500),Hm.mesh,Vm.mesh,Gm.mesh);Oh.add(Rs.mesh);Bh.add(re.mesh,No.mesh);Jd.add(om());var Co=hn(2009),al=new Va(Qt.length,Sr,Co),Pr=new Float32Array(Qt.length).fill(1),rl=new Float32Array(Qt.length).fill(1),$b=Qt.map(({luck:i})=>.35+i*.8),Wm=34,qm=Math.tan(Wm*hl/360)*2,Zb=()=>at.isTall?[.2,.63]:at.H<480?[.15,.62]:[.17,.7];function Io(i,t,e,n,s=0){let[r,o]=Zb(),a=xi((n-e)/(o-r),(t-i)/(at.W/at.H)),l=(o-r)*a-(n-e),[c,u]=[(i+t)/2,e-l/2+(o-.5)*a],h=[Ee.x+c*_n,Ee.y+u*_n,Ee.z+s*_n];return{at:[h[0],h[1]+.9,h[2]+a*_n/qm],to:h,fov:Wm,tall:a}}var He=i=>$t.spots[i],$h={all:()=>Io(He(0).x-$t.half-.1,He(3).x+$t.half+.5,He(3).y,He(0).y+1.7),first:()=>sf(0),second:()=>sf(1),third:()=>sf(2),baker:()=>Io(He(3).x-1.1,He(3).x+1.7,He(3).y,He(3).y+2.05,He(3).z),counter:()=>Io(He(3).x-.75,He(3).x+$t.half+2.25,He(3).y,He(3).y+2.1,He(3).z),calm:()=>at.isTall?Io(He(1).x-.9,He(3).x+3.15,He(3).y,He(1).y+1.8):Io(He(0).x+.8,He(3).x+4,He(3).y,He(0).y+1.6),sky:()=>at.isTall?{at:[Ee.x+14,24,776],to:[Ee.x+26,190,80],fov:58}:{at:[Ee.x+52,34,740],to:[Ee.x+72,176,80],fov:58},bay:()=>at.isTall?{at:[-10,330,700],to:[16,112,-60],fov:60}:{at:[-86,236,800],to:[-50,104,0],fov:55}},sf=i=>Io(He(i).x-.95,He(i+1).x+.95,He(i+1).y,He(i).y+1.7),df=()=>at.H/$h.all().tall<88,ll=(i,t="all")=>df()?i:t,We={at:new V,to:new V,fov:50,shake:0},jn={from:void 0,name:"all",k:1};function ai(i,t=0){if(i===jn.name&&jn.k>=1)return at.wait(0);jn={from:t?{at:We.at.clone(),to:We.to.clone(),fov:We.fov}:void 0,name:i,k:t?0:1};let e=jn;return t?at.during(ze?t*.8:t,n=>e===jn&&(e.k=n)):void 0}var Dr=new V;function Jb(i){let t=$h[jn.name](),e=Fn(jn.k);We.at.fromArray(t.at),We.to.fromArray(t.to),We.fov=t.fov,jn.from&&jn.k<1&&(We.at.lerpVectors(jn.from.at,Dr.copy(We.at),e),We.to.lerpVectors(jn.from.to,Dr.copy(We.to),e),We.fov=ie(jn.from.fov,t.fov,e)),Me.position.copy(We.at);let n=xi(.06,We.at.distanceTo(We.to)*.0016);ze||(Me.position.x+=(si(i*.31)+.5*si(i*.73+1))*n*1.6,Me.position.y+=(si(i*.27+2)+.5*si(i*.61))*n,Me.position.x+=si(i*41)*We.shake*n,Me.position.y+=si(i*37+1)*We.shake*n),Me.position.y=xi(Me.position.y,6),Me.fov=We.fov,Me.lookAt(We.to),Me.updateProjectionMatrix(),Me.updateMatrixWorld()}var li=({x:i,y:t,z:e})=>(Dr.set(i,t,e).project(Me),{x:(Dr.x*.5+.5)*at.W,y:(.5-Dr.y*.5)*at.H}),ff=({x:i,y:t,z:e})=>_n*at.H/(2*Math.tan(Me.fov*hl/360)*Dr.set(i,t,e).distanceTo(Me.position)),Uo=(i,t,e,n=.4,s=0)=>()=>{let r=$t.at(i,t,e,n),o=fe(ff(r)/128,.78,1.25),{x:a,y:l}=li(r);return{x:a,y:l-s*o,k:o}},Xm=(i,t,e)=>()=>{let[n,s,r]=[i(),t(),Fn(e())];return{x:ie(n.x,s.x,r),y:ie(n.y,s.y,r)-si(r*hl)*34,k:ie(n.k,s.k,r)}},Is={light:0,wanted:0,at:{x:-126,y:632,z:80}},ol=[],Ro=(i,t,e,n=[1,.95,1.1])=>e>.003&&ol.push({at:i,size:t,strong:e,tint:n}),Kb=(i,t,e)=>i>t?0:.3+.9*Math.exp(-(t-i)/(e*.22))+.55*Math.exp(-(t-i)/e),ji={value:0,last:-9};function jb(i,t,e){let n=!ze&&i>ji.value+.25&&e-ji.last>1.1;n&&(ji.last=e);let s=n||e-ji.last<.09?60:ze?.9:1.6;return ji.value=i>ji.value?Do(i,ji.value+s*t):xi(i,ji.value-(ze?.8:2.4)*t),ji.value}var Hh=0,mi={t:3,at:{x:0,y:900,z:-1400},light:0,wanted:0};function Qb(i,t){ol=[],Is.light=Ke(Is.light,Is.wanted,i,2.2),Ro(Is.at,60,Is.light*(.85+.15*si(t*2.1)*si(t*.9))*.95),mi.t-=i*(.3+.7*Do(1,Wh(Qi.now))),mi.t<0&&(mi.t=2.4+Co()*4,mi.at={x:-1500+Co()*2600,y:780+Co()*350,z:-900-Co()*900},mi.wanted=(ze?1.6:3.4)*(.5+Co()*.6));let e=xi(0,mi.light);mi.wanted=Ke(mi.wanted,0,i,ze?.8:2.4),mi.light=Ke(mi.light,mi.wanted,i,6),Ro(mi.at,160,e*3*ir.wet);let n=0,{back:s,bright:r,faint:o,out:a,long:l,tail:c}=re.state;if(re.isMet){if(r>.004&&s>0){for(let[h,d]of[[.9,2.4],[.72,1.5],[.45,.8],[.2,.6],[.02,.5]]){let m=Kb(l*h,s,c)*r;m>0&&Ro(re.place(l*h),34,m*d*cf.value),n+=m*d/5}s<l&&Ro(re.place(s),16,r*.9)}o>.05&&a>0&&Ro(Ym(a),12,o*.1)}for(let h of pf)Ro(h.at,h.size,h.strong,h.tint),n+=h.strong*.05;let u=jb(n,i,t);cf.value=n>.001?fe(u/n,.02,1):1,Hh=u*.017+e*.0016,Ne.glow.value.set(Hh*.92,Hh*.86,Hh*1.1),ol.sort((h,d)=>d.strong-h.strong),Ne.lampCount.value=Do(Jn,ol.length);for(let h=0;h<Jn;h++){let d=ol[h];d&&Ne.lampAt.value[h].set(d.at.x,d.at.y,d.at.z,d.size),Ne.lampIs.value[h].set(...d?d.tint.map(m=>m*d.strong):[0,0,0])}return Vh.value=Ke(Vh.value,1.5/(1+u*.42),i,u>.6?7:.9),il.light.value=Vh.value,Ao.strength=Ke(Ao.strength,sr.length>5?.24:.4,i,1.5),il.wideGlow.value.copy(Ne.glow.value).multiplyScalar(2.2),fe(u)}var cf={value:1},Vh={value:1.5},pf=[],Qi={now:1,wanted:1,soon:5},ir={wet:.55,wanted:.55},Gh=(i,t=5)=>Object.assign(Qi,{wanted:i,soon:t}),Fo=[],km=i=>(Fo.find(t=>t.y<=i)??Fo.at(-1)).out,Ym=i=>Fo.findLast(t=>t.out<=i)??Fo[0],tM=i=>(re.path.findLast(t=>t.y<=i)??re.path[0]).back;async function eM(){let i=$h.all(),t=i.at[0]+(at.isTall?.27:.195)*qm*(at.W/at.H)*(i.at[2]-80);for(let e=5;!re.isMet;e++){Is.at={x:t+24,y:632,z:80},Fo=[],re.begin({from:Is.at,to:{x:t,y:0,z:80},cell:13,seed:e,pull:.5,sharp:2.3,most:1450}),re.state.faint=0;let n=()=>re.growth.distance(re.tip)<22;await at.until(()=>{re.grow(9);let{x:s,y:r,z:o}=re.tip;return Fo.push({x:s,y:r,z:o,out:re.length}),n()||re.growth.sites.length>=1440}),n()&&re.meet()}re.state.out=0}async function nM(i,t){let e=re.state.out||km(230),n=i<=0?re.length:km(i);re.state.tail=420;let s=0;await at.during(t,r=>{let o=Math.floor(r*9)/9;if(re.state.out=ie(e,n,ze?r:o+(r-o)*.25),re.state.faint=Ke(re.state.faint,1,1/60,2),o!==s){s=o;let{x:a,y:l}=li(Ym(re.state.out));Se.step(a/at.W,l/at.H,Zm)}}),re.state.out=n}function iM(i,t){let e=xi(0,re.state.back),n=i>=600?re.state.long*1.04:tM(i);return at.during(t,s=>re.state.back=ie(e,n,nn(s)))}var qh=new Map;function sM({channel:i,from:t},e){let{id:n}=i,s=qh.get(n),r=(e.bright??0)*3+(e.faint??0);s&&s.weight>r||qh.set(n,{weight:r,state:{...e,isTurned:i.a===t?0:1}})}var rM=({channel:i,from:t},e)=>No.place(i.id,i.a===t?e:1-e);function oM(i,{out:t,back:e=0,faint:n=0,bright:s=0,isTurned:r}){let o=No.long[i],a=xi(3,Math.ceil(o/16));for(let l=0;l<=a;l++){let c=l/a,u=r?c*o:(1-c)*o,h=(u<=e?s*.34:0)+(o-u<=t?n*.045:0);h>.004&&wh.put(No.place(i,c),h*cf.value)}}var hf=i=>No.long[i.channel.id];function aM(i){i.steps.forEach((t,e)=>{let n=hf(t),s=fe(i.at-e)*n*1.02,r=fe(i.back-(i.steps.length-1-e))*n*1.02;s>0&&sM(t,{out:s,back:r,faint:i.faint*Xh*(i.back>0?.6:1),bright:r>0?i.bright*Xh:0,tail:n*1.6,warm:i.warm})})}var uf=0,$m=0,Xh=0,Oo=0,rf=0,sr=[];function lM(i,t){if(i===t||sr.length>(cl?34:60))return;let{steps:e}=al.search(i,t,1e3+Math.floor(Lo()**3*4e6));if(!e||e.length>14)return;let n=Ld(),s=Pd(n);if(!e.every(r=>al.lock(r,s)))return void e.forEach(r=>al.giveBack(r));sr.push({steps:e,word:n,at:0,back:0,bright:0,faint:.55,warm:Lo()**2*.9,t:0,opened:0})}function cM(){let i=Math.floor(Lo()*Qt.length),t=Qt.map((e,n)=>n).filter(e=>e!==i&&(Lo()<.12||zm(Qt[e].x-Qt[i].x,Qt[e].z-Qt[i].z)<420));t.length&&lM(i,t[Math.floor(Lo()*t.length)])}function of(i,t){if(!al.open(t,i.word))throw new Error("A promise stayed shut for the right word")}function hM(i){for(rf+=i*Oo;rf>1;rf--)cM();let t=ze?.55:1;Xh=Ke(Xh,jn.name==="bay"?1:.22,i,.4);let e=0;for(let n of sr){let{steps:s}=n;if(n.at<s.length)n.at=Do(s.length,n.at+i*1150*t/hf(s[Math.floor(n.at)]));else if(n.back<s.length){n.bright=.34;let r=Math.floor(n.back),o=s[s.length-1-r];for(;n.opened<r;n.opened++)of(n,s[s.length-1-n.opened]);if(n.opened===r&&(of(n,o),n.opened++,rl[o.to]=2,sl[o.to]=0,uf>(r===0?.03:.075)&&(uf=0,Se.paid(Qt[o.to].y/300,li(Qt[o.to]).x/at.W,.07))),n.back=Do(s.length,n.back+i*1900*t/hf(o)),n.back===s.length)for(;n.opened<s.length;n.opened++)of(n,s[s.length-1-n.opened]);e<6&&(e++,pf.push({at:rM(o,1-(n.back-r)),size:-22,strong:.36,tint:[1,.95,1.1]}))}else n.t+=i,n.bright=.34*xi(0,1-n.t/.55)**1.4,n.faint=.55*xi(0,1-n.t/.5);aM(n)}for(let n=sr.length-1;n>=0;n--)sr[n].t>.55&&(sr.splice(n,1),$m++)}var Zm=0,at=E0({resize(i){Um(i),$t.lay(at.isTall)},step(i,t){Zm=t,Qi.now=Ke(Qi.now,Qi.wanted,i,Qi.soon),ir.wet=Ke(ir.wet,ir.wanted,i,.7),Ne.time.value+=i*Qi.now,Ne.wet.value=ir.wet,Eo.blur.value=Wh(Qi.now)*.017,We.shake=Ke(We.shake,0,i,2.6),Jb(t),Se.weather(Qi.now,ir.wet),uf+=i,qh.clear(),pf=[],hM(i),$t.update(i,t,Qb(i,t)),re.show(),wh.begin(),Sr.forEach((e,n)=>{let s=qh.get(n);s&&oM(n,s.state),(s||af.has(n))&&No.tell(n,s?s.state:{}),s?af.add(n):af.delete(n)}),wh.end(),uM(i,t),q0(at.W,at.H,at.H*(at.isTall?.74:at.H<480?.75:.82))},draw:i=>at.isBlind||Om(i)}),af=new Set,En=L0(at,Dt,Bm,()=>W0()),rr=C0(at,Dt,En,nf),{tell:es}=rr,or=(i,t)=>{let e=En.of(i),n=e.indexOf(En.of("cues")[t]);if(n<0)throw new Error(`${i} does not say ${t}`);return .3+n/e.length*nf[En.language][i]},ri=(i,t,e=0)=>at.wait(xi(0,or(i,t)-e)),oi="";function uM(i,t){Rs.begin();let e=at.isTall?1.25:1,n=s=>fe(zm(s.x-We.at.x,s.y-We.at.y,s.z-We.at.z)/420,.02,1);Qt.forEach((s,r)=>{let o=Pr[r];Pr[r]=Ke(Pr[r],rl[r]*$b[r],i,3),rl[r]=Ke(rl[r],Do(rl[r],1.35),i,.8),Wh(o-Pr[r])>.002&&(s.isBoat?Vm:Hm).light(r,Pr[r]),sl[r]+=i,Gm.set(r,sl[r]<.9?Wh(si(sl[r]/.45*hl))*.55*(1-sl[r]):0,.35+Pr[r]*.8);let a=Pr[r]*(.93+.07*si(t*3+r*9))*n(s)*.7;if(s.isBoat){let[l,c]=[Math.cos(s.turn)*1.08*s.size,si(s.turn)*1.08*s.size],u=s.y+(5.1+si(Ne.time.value*1.1+s.z)*.16)*s.size;Rs.put(s.x+l,u,s.z-c,12*e,.55*a,.27*a,.085*a),Rs.put(s.x+l,u,s.z-c,20,.12*a,.055*a,.016*a);return}for(let l of[-1,1])Rs.put(s.x+l*2.35*s.size,s.y+2.75*s.size,s.z+3.6*s.size,9*e,.34*a,.155*a,.045*a);Rs.put(s.x,s.y+3*s.size,s.z+5*s.size,24,.085*a,.036*a,.01*a)});for(let s of Po){if(s.is<.01)continue;let{x:r,y:o,z:a}=s.light.getWorldPosition(Dr);Rs.put(r,o,a,3.6,.26*s.is,.14*s.is,.048*s.is),Rs.put(r,o,a,11,.035*s.is,.017*s.is,.006*s.is)}Rs.end()}var un=(i,t)=>$e[i].lookAt(t===void 0?null:$e[t]);function Zh(i,t,e=1.1){let n=$t.at(t,0,1,.3);$e[i].reachFor(new V(n.x,n.y,n.z)),$e[i].pose("reach",.85,{seconds:.35}),at.wait(e).then(()=>$e[i].pose("stand",1,{seconds:.5}))}function mf(i,t=!0){let e=$e[i];if(Po[i].wanted=t?1:0,t){e.group.visible=!0,e.back=1,e.backTo=0,e.turnTo=e.turn,at.during(.35,n=>e.group.scale.setScalar(xi(.001,nn(n))));return}e.turnTo=e.turn+hl,e.backTo=1}var Ls=[],Yh=i=>(Ls[i]??=js("name",Uo(i,0,-.17,.95),{text:()=>En.of(["ida","stranger","stranger","tomas"][i]),lean:[-1,1.2,-1.2,1][i]}),Ls[i]),ts=(i,t,e="",n={})=>js(`note ${e}`,i,{text:()=>En.of(t),lean:Lo()*3-1.5,...n}),lf=i=>Uo(i,0,at.H<480?.7:.8,.5),Jm=i=>()=>({...li($t.lockAt(i)),k:.3}),Nr=i=>li($t.at(i)).x/at.W,Jh=(i,t)=>()=>{let e=$t.till(i,0),n=fe(ff(e)/128,.78,1.25),{x:s,y:r}=li(e);return{x:s,y:r+t*n,k:n}},dM=()=>En.of("pool")[vi.word[0]%En.of("pool").length],Kh=i=>t=>Se.coin(t,li($t.at(i)).x/at.W);async function fM(){oi="slow",$e[se].group.visible=$e[Ie].group.visible=!1,Po[Jt].wanted=Po[Le].wanted=1,$t.deal([gi[0],0,0,0]),un(Jt,Le),un(Le,Jt),eM().catch(wM),rr.ready("slow","idea","problem"),await A0(at,{to:()=>({...li(Po[Jt].light.getWorldPosition(new V)),size:34})}),Dt.mood("night",{loud:.45,open:560,seconds:2});let i=es("slow",{rest:.7});Yh(Jt),at.wait(.7).then(()=>Yh(Le)),await ri("slow","page");let t=()=>({x:at.W*(at.isTall?.62:.52),y:at.H*(at.isTall?.26:at.H<480?.35:.33),k:at.isTall?.86:at.H<480?.68:1}),e=Id(t,En);Se.paper(.5),await ri("slow","room",or("slow","page"));let n=0;await at.during(1.7,o=>{e.fillUp(o),Math.floor(o*14)!==n&&(n=Math.floor(o*14),Se.scratch(n))}),Se.stamp(),await at.wait(.5);let s=()=>{let{x:o,y:a,k:l}=t();return{x:o,y:a+152*l,k:l*1.1}},r=[ts(s,"bread","",{lean:-1}),ts(()=>({...s(),y:s().y+32*s().k}),"waits","bad",{lean:1,late:.5})];Se.no(.5),$e[Jt].pose("look",.4),await i,ii(e,...r),$e[Jt].pose("stand")}async function pM(){oi="idea",Dt.mood("open",{loud:.5,open:800,seconds:2});let i=es("idea",{rest:.9});for(let r of[se,Ie])mf(r),Se.hop(r,r/3),at.wait(.5).then(()=>Yh(r)),await at.wait(.45);await ri("idea","aside",.9),$t.deal([0,gi[1],gi[2]],{drops:!0,only:[se,Ie]});for(let r of[se,Ie])for(let o=0;o<gi[r];o++)Se.coin(o,r/3,.35+o*.09+(r-1)*.04);let t=[se,Ie].map(r=>ts(Jh(r,at.isTall?26:-84),"aside","good",{late:.7}));await ri("idea","later",or("idea","aside")),ii(...t),await at.wait(.2);let e=()=>at.isTall?{x:at.W*.56,y:at.H*.15,k:.8}:at.H<480?{x:at.W*.9,y:at.H*.24,k:.6}:{x:at.W*.71,y:at.H*.17,k:.9},n=Id(e,En,{isLater:!0});n.fillUp(.1);let s=ts(()=>{let{x:r,y:o,k:a}=e();return{x:r,y:o+a*128,k:at.H<480?.8:1}},"written","",{lean:1});Se.paper(.5),await ri("idea","name",.2+or("idea","later")),ii(n,s),ns(!0),Oo=cl?9:15,ai("bay",3.2),Dt.mood("lift",{loud:.65,open:1200,seconds:2}),await i,await at.wait(2)}var ns=i=>Ls.forEach(t=>t?.box.classList.toggle("shown",!i));async function mM(){oi="problem",Oo=0,rr.ready("stepOne","stepTwo","stepThree"),Dt.mood("tense",{loud:.45,open:480,seconds:1.5}),ai(ll("first"),2.4).then(()=>ns(!1));let i=es("problem",{rest:.9});await at.wait(1.1),Zh(Jt,se,1.6),un(Jt,se),un(se,Jt),await ri("problem","keep",1.1),await at.wait($t.give(Jt,se,1/0,{onLand:Kh(se)})),$e[se].lookAt(null),$e[se].turnTo=$e[se].turn+2.5,$e[se].backTo=.5,Se.no(.4);let t=[ts(Jh(se,at.isTall?26:-118),"keeps","bad")];df()||t.push(ts(Uo(Le,0,2.12,0,0),"nothing","bad",{late:.5})),await i,await at.wait(1.1),ii(...t),Se.rewind(),$e[se].turnTo=$e[se].turn,$e[se].backTo=0,await at.wait($t.give(se,Jt,gi[0],{seconds:.5,apart:.04}))}var Cs;async function Km(i,t,e=1){let n={k:0};Cs.at=Xm(t,Jm(i),()=>n.k),await at.during(e,s=>n.k=s),Cs.show(!1),$t.boxes[i].shine=1,Se.click(Nr(i)),$t.box(i,{isLocked:!1})}async function gM(){oi="one",Dt.mood("night",{loud:.5,open:640,seconds:1.5}),rr.steps(["s1","s2","s3"],1),un(se),un(Jt),un(Le),ai("baker",2);let i=es("stepOne",{rest:.9});await at.wait(1.6),ns(!0);let t=at.isTall?Uo(Le,-.3,.62,.7):Uo(Le,-.78,1.42,.5);Cs=Y0(t,En,dM),Se.word(.8),await ri("stepOne","lock",1.6),$t.showLock(at.isTall?[.62,.55,.75]:[-.78,.68,.5]),Se.snap(.5),await ri("stepOne","only",or("stepOne","lock")),await Km(Ie,t,.8),await at.wait(.7),ai("all",1.6).then(()=>ns(!1));for(let e of[Jt,se,Ie])$t.box(e,{isThere:!0,isOpen:!0});await at.wait(.5);for(let e of[Jt,se,Ie])$t.handOutLock(e),Se.hop(4-e*2,.6),await at.wait(.3);await i,await at.wait(1)}async function xM(){oi="two",rr.steps(["s1","s2","s3"],2),ai(ll("first"),1.4),un(Jt,se),un(se,Jt);let i=es("stepTwo",{rest:.5}),t=!1;await at.wait(1.2);let e=X0(()=>{let{x:n,y:s}=li($t.overBox(Jt,.42));return{x:n+(at.isTall?92:0),y:s-44,k:at.H<480?.85:1}},()=>En.of("fill"),()=>(at.touched(),t=!0));at.waits="fill",await at.until(()=>t,xi(5.6,or("stepTwo","another")-1.2)),at.waits=void 0,at.isTouched=t,ii(e);for(let n of[Jt,se,Ie]){if(n>0&&(ai(ll(["first","second","third"][n]),1),un(n,n+1),un(n+1,n),await at.wait(.6)),!Bo.lock(vi.steps[n],vi.lock))throw new Error("Somebody has too little money for the box");Zh(n,n+1,1.3);let s=$t.give(n,Ar+n,gi[n],{seconds:.6,onLand:r=>Se.coin(r,Nr(n))});await at.wait(s+.1),$t.box(n,{isOpen:!1}),await at.wait(.4),$t.box(n,{isLocked:!0}),$t.boxes[n].shine=.5,Se.snap(Nr(n)),await at.wait(.55)}await i,await at.wait(.5)}async function vM(){oi="three",rr.steps(["s1","s2","s3"],3),Dt.mood("warm",{loud:.5,open:900,seconds:1.5}),rr.ready("safe","quick","take","next");let i=es("stepThree",{rest:.4});ns(!0),Cs.brief(),Cs.at=lf(Le),Cs.show(!0),Se.word(.9),$e[Le].pose("sing",.6,{seconds:.3}),await at.wait(1.1),$e[Le].pose("stand");for(let t of[Ie,se,Jt]){if(un(t+1,t),un(t,t+1),Zh(t+1,t,1.6),!Bo.open(vi.steps[t],vi.word))throw new Error("The right word did not open the lock");await Km(t,lf(t+1),.95),Se.right(2-t,Nr(t)),await at.wait(.3),$t.box(t,{isOpen:!0}),await at.wait(.3);let e=$t.give(Ar+t,t+1,gi[t],{onLand:Kh(t+1)});await at.wait(e*.9);let n=ts(Jh(t+1,at.isTall?26:-(38+gi[t]*8)),t===Ie?"paid":"extra","good");await at.wait(.6),t===Ie&&await ri("stepThree","learns",4.4),ii(n),t>Jt&&ai(ll(["first","second","third"][t-1]),1);let s={k:0},r=Jm(t);Cs.at=Xm(r,lf(t),()=>s.k),Cs.show(!0),Se.word(Nr(t)),await at.during(.8,o=>s.k=o),await at.wait(.5)}await i,await at.wait(.3),rr.noSteps(),ii(Cs)}async function _M(){oi="sky",ns(!0),En.hush(),Dt.hush(.3),Gh(.35,1.5),Is.wanted=.8,ai("sky",3.8),await nM(0,1.9),Se.rise(1.2,.16),Gh(.06,2),re.state.tail=520,re.state.bright=.6,await iM(632,ze?2.6:1.7),Dt.mood("home",{loud:.85,open:1500,seconds:.4}),Dt.theme("string",{beat:.42,loud:.36}),Dt.thump({note:26,loud:.8,seconds:2.6}),Se.thunder(.9,.5),at.wait(.5).then(()=>We.shake=1),re.state.tail=1500,await at.during(3,i=>{re.state.bright=ze?.8*(1-.6*i):ie(1.35,.42,nn(i*1.4))+.5*Math.exp(-(((i*3-.9)/.13)**2))}),Gh(.8,1.6),await at.during(1,i=>{re.state.bright=.42*(1-i)**1.5,re.state.faint=.6*(1-i)}),re.state.bright=re.state.faint=re.state.back=0,Is.wanted=0}async function yM(){oi="safe",Dt.mood("open",{loud:.45,open:760,seconds:2}),$t.deal([0,0,0,0,...gi]);for(let s of[Jt,se,Ie])$t.box(s,{isOpen:!1,isLocked:!0});ai(ll("second"),2).then(()=>ns(!1));let i=es("safe",{rest:1});await at.wait(1.9),un(Ie,se),Zh(Ie,se,1.6),await at.wait(.3),$t.boxes[se].rattle=1,Se.rattle(Nr(se));let t=ts(()=>({...li($t.overBox(se,.24)),k:1}),"shut","bad",{late:.3});await ri("safe","drops",2.2),ii(t),ai("all",1.4),mf(Ie,!1),Se.no(.62);let e=ts(Uo(Ie,0,1.95,0),"gone","bad");await ri("safe","back",or("safe","drops"));for(let s of[Ie,se,Jt])$t.box(s,{isOpen:!0,isLocked:!1}),Se.back(s*2,Nr(s)),at.wait(.25).then(()=>$t.give(Ar+s,s,gi[s],{onLand:Kh(s)})),await at.wait(.35);await at.wait(1);let n=ts(Jh(Jt,at.isTall?26:-94),"returned","good");Se.right(3,.1),un(Jt),await i,await at.wait(.4),ii(n,e)}async function bM(){oi="quick",Dt.mood("warm",{loud:.5,open:900,seconds:1.5}),ir.wanted=.25,Gh(1,1),await at.wait(.2),ns(!0);for(let e of[Jt,se,Ie])$t.box(e,{isThere:!1});$t.visit(!0),$e[Jt].turnTo=-.55,un(Jt,Le),un(Le,Jt),$e[Le].turnTo=.5,mf(Ie),$t.code.visible=!0,ai("counter",0),Oo=cl?2:4;let i=es("quick",{rest:.9});await at.wait(.5),Ls[Jt]=ii(Ls[Jt]),Ls[Le]=ii(Ls[Le]),Ls[Jt]=js("name",()=>{let e=$t.at(Le,$t.half+1.72,-.17,.95);return{...li(e),k:fe(ff(e)/128,.78,1.25)}},{text:()=>En.of("ida"),lean:-1}),Yh(Le);let t=$0(()=>{let e=$t.at(Le,$t.half+(at.isTall?.95:1.02),at.isTall?2.1:1.52,.3);return{...li(e),k:at.H<480?.56:at.isTall?.78:1}},En);$e[Jt].pose("reach",.8),await ri("quick","few",.5),t.show("waits"),Se.right(0,.6),await ri("quick","paid",or("quick","few")),t.show("done");for(let e=0;e<3;e++)$t.give(e,e+1,gi[e],{apart:.03,onLand:e===2?Kh(Le):void 0});Se.right(3,.6),Dt.thump({note:45,loud:.3}),$e[Jt].pose("stand"),await at.wait(.7),$t.handOver(),Se.paper(.6),await i,await at.wait(.8),ii(t)}async function MM(){oi="home",Oo=cl?4:7,Dt.mood("home",{loud:.6,open:1e3,seconds:2}),ir.wanted=.08,ai("calm",3.4),at.wait(1.6).then(()=>ns(!1)),un(Le),un(Jt),await es("take",{rest:1.6}),oi="next",Oo=0,Dt.mood("open",{loud:.4,open:700,seconds:2});let i=es("next",{rest:.9});await at.wait(.6);for(let t of[Le,Ie,se])un(t,Jt),await at.wait(.25);$e[Jt].turnTo=.9,await i,ns(!0),await En.end({from:()=>({...li($t.loaf()),size:60})}),oi="over"}var wM=i=>setTimeout(()=>{throw i});document.fonts?.load?.("400 24px Fraunces").catch(()=>{});$t.lay(innerWidth<innerHeight*.95);at.start(Oe);ai("all");globalThis.film=Object.assign(at,{path:$t,hands:Bo,deal:vi,amounts:gi,crowd:sr,words:En,view:We,guard:ji,flash:re,tempo:Qi,eye:Vh,names:Ls,net:al,SHOTS:$h,lanterns:Po,isClose:df,async to(i,t=240){at.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.05)await at.run(.05,.05);return at.isBlind=!1,e}});Object.defineProperties(at,{act:{get:()=>oi},paid:{get:()=>$m},shot:{get:()=>jn},line:{get:()=>document.getElementById("together-line").textContent}});for(let i of[fM,pM,mM,gM,xM,vM,_M,yM,bM,MM])await i();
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
*/
