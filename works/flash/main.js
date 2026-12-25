await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var ap=0,Fu=1,lp=2;var _a=1,cp=2,po=3,qs=0,Gn=1,Mn=2,vr=0,mo=1,ms=2,Ou=3,Bu=4,Xs=5;var _r=100,hp=101,up=102,dp=103,xc=104,fp=200,zi=201,pp=202,mp=203,ku=204,ya=205,gp=206,xp=207,vp=208,_p=209,yp=210,bp=211,Mp=212,wp=213,Sp=214,ql=0,Xl=1,Yl=2,to=3,$l=4,Zl=5,Jl=6,Kl=7,zu=0,Ep=1,Tp=2,Hi=0,Hu=1,Vu=2,Gu=3,Wu=4,qu=5,Xu=6,Yu=7,Au="attached",Ap="detached",$u=300,gs=301,Ys=302,ba=303,Ma=304,cs=1e3,Ni=1001,jl=1002,Ze=1003,vc=1004;var Zu=1005;var Ye=1006,Rp=1007;var xs=1008;var Zn=1009,Ju=1010,Ku=1011,go=1012,_c=1013,ni=1014,Nn=1015,cn=1016,yc=1017,bc=1018,yr=1020,ju=35902,Qu=35899,td=1021,ed=1022,En=1023,Fi=1026,Vi=1027,wa=1028,Mc=1029,$s=1030,wc=1031;var Sc=1033,Sa=33776,Ea=33777,Ta=33778,Aa=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Lc=37496,Pc=37488,Dc=37489,Ra=37490,Nc=37491,Uc=37808,Fc=37809,Oc=37810,Bc=37811,kc=37812,zc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,$c=37821,Zc=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Ca=36285,th=36286;var Zo=2300,Ql=2301,Gl=2302,Ru=2303,Cu=2400,Iu=2401,Lu=2402;var Cp=3200;var eh=0,Ip=1,vs="",Pn="srgb",mr="srgb-linear",Jo="linear",Ae="srgb";var Wl=7680;var Lp=519,Pp=512,Dp=513,Np=514,nd=515,Up=516,Fp=517,id=518,sd=519,rd=35044,xo=35048;var Ia="300 es",hi=2e3,eo=2001;function ig(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=Ko("canvas");return i.style.display="block",i}var Af={},no=null;function jo(...i){let t="THREE."+i.shift();no?no("log",t,...i):console.log(t,...i)}function Bp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Bp(i);let t="THREE."+i.shift();if(no)no("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Bp(i);let t="THREE."+i.shift();if(no)no("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ui(...i){let t=i.join(" ");t in Af||(Af[t]=!0,kt(...i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zp={[ql]:ql,[Yl]:Jl,[$l]:$l,[to]:Zl,[Xl]:Xl,[Jl]:Yl,[Kl]:Kl,[Zl]:to},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,tc=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function og(i,t){return(i%t+t)%t}function eu(i,t,e){return(1-e)*i+e*t}function nh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],v=r[o+2],b=r[o+3];if(h!==b||l!==d||c!==p||u!==v){let m=l*d+c*p+u*v+h*b;m<0&&(d=-d,p=-p,v=-v,b=-b,m=-m);let f=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);f=Math.sin(f*y)/E,a=Math.sin(a*y)/E,l=l*f+d*a,c=c*f+p*a,u=u*f+v*a,h=h*f+b*a}else{l=l*f+d*a,c=c*f+p*a,u=u*f+v*a,h=h*f+b*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+u*h+l*p-c*d,t[e+1]=l*v+u*d+c*h-a*p,t[e+2]=c*v+u*p+a*d-l*h,t[e+3]=u*v-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"YXZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"ZXY":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"ZYX":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"YZX":this._x=d*u*h+c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h-d*p*v;break;case"XZY":this._x=d*u*h-c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h+d*p*v;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new V,Rf=new fn,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],v=n[8],b=s[0],m=s[3],f=s[6],y=s[1],E=s[4],_=s[7],S=s[2],w=s[5],g=s[8];return r[0]=o*b+a*y+l*S,r[3]=o*m+a*E+l*w,r[6]=o*f+a*_+l*g,r[1]=c*b+u*y+h*S,r[4]=c*m+u*E+h*w,r[7]=c*f+u*_+h*g,r[2]=d*b+p*y+v*S,r[5]=d*m+p*E+v*w,r[8]=d*f+p*_+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,v=e*h+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return t[0]=h*b,t[1]=(s*c-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new qt,Cf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var de=ag();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=Ko("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var cg=0,ru=new V,Vn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Ye,o=xs,a=En,l=Zn,c=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Zs(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=$u;Vn.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],v=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(p+1)/2,S=(f+1)/2,w=(u+d)/4,g=(h+b)/4,T=(v+m)/4;return E>_&&E>S?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=g/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-v)*(m-v)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(h-b)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,p,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,p,v,b,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,p,v,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=v,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,v=a*u,b=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+v*c,e[5]=d-b*c,e[9]=-a*l,e[2]=b-d*c,e[6]=v+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,v=c*u,b=c*h;e[0]=d+b*a,e[4]=v*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-v,e[6]=b+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,v=c*u,b=c*h;e[0]=d-b*a,e[4]=-o*h,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,v=a*u,b=a*h;e[0]=l*u,e[4]=v*c-p,e[8]=d*c+b,e[1]=l*h,e[5]=b*c+d,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,v=a*l,b=a*c;e[0]=l*u,e[4]=b-d*h,e[8]=v*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+v,e[10]=d-b*h}else if(t.order==="XZY"){let d=o*l,p=o*c,v=a*l,b=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+b,e[5]=o*u,e[9]=p*h-v,e[2]=v*h-p,e[6]=a*u,e[10]=b*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ds.crossVectors(n,Qn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ds.crossVectors(n,Qn)),Ds.normalize(),pl.crossVectors(Qn,Ds),s[0]=Ds.x,s[4]=pl.x,s[8]=Qn.x,s[1]=Ds.y,s[5]=pl.y,s[9]=Qn.y,s[2]=Ds.z,s[6]=pl.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],v=n[2],b=n[6],m=n[10],f=n[14],y=n[3],E=n[7],_=n[11],S=n[15],w=s[0],g=s[4],T=s[8],I=s[12],R=s[1],D=s[5],B=s[9],U=s[13],P=s[2],z=s[6],$=s[10],W=s[14],H=s[3],X=s[7],nt=s[11],pt=s[15];return r[0]=o*w+a*R+l*P+c*H,r[4]=o*g+a*D+l*z+c*X,r[8]=o*T+a*B+l*$+c*nt,r[12]=o*I+a*U+l*W+c*pt,r[1]=u*w+h*R+d*P+p*H,r[5]=u*g+h*D+d*z+p*X,r[9]=u*T+h*B+d*$+p*nt,r[13]=u*I+h*U+d*W+p*pt,r[2]=v*w+b*R+m*P+f*H,r[6]=v*g+b*D+m*z+f*X,r[10]=v*T+b*B+m*$+f*nt,r[14]=v*I+b*U+m*W+f*pt,r[3]=y*w+E*R+_*P+S*H,r[7]=y*g+E*D+_*z+S*X,r[11]=y*T+E*B+_*$+S*nt,r[15]=y*I+E*U+_*W+S*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],v=t[3],b=t[7],m=t[11],f=t[15],y=l*p-c*d,E=a*p-c*h,_=a*d-l*h,S=o*p-c*u,w=o*d-l*u,g=o*h-a*u;return e*(b*y-m*E+f*_)-n*(v*y-m*S+f*w)+s*(v*E-b*S+f*g)-r*(v*_-b*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],v=t[12],b=t[13],m=t[14],f=t[15],y=e*a-n*o,E=e*l-s*o,_=e*c-r*o,S=n*l-s*a,w=n*c-r*a,g=s*c-r*l,T=u*b-h*v,I=u*m-d*v,R=u*f-p*v,D=h*m-d*b,B=h*f-p*b,U=d*f-p*m,P=y*U-E*B+_*D+S*R-w*I+g*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(a*U-l*B+c*D)*z,t[1]=(s*B-n*U-r*D)*z,t[2]=(b*g-m*w+f*S)*z,t[3]=(d*w-h*g-p*S)*z,t[4]=(l*R-o*U-c*I)*z,t[5]=(e*U-s*R+r*I)*z,t[6]=(m*_-v*g-f*E)*z,t[7]=(u*g-d*_+p*E)*z,t[8]=(o*B-a*R+c*T)*z,t[9]=(n*R-e*B-r*T)*z,t[10]=(v*w-b*_+f*y)*z,t[11]=(h*_-u*w-p*y)*z,t[12]=(a*I-o*D-l*T)*z,t[13]=(e*D-n*I+s*T)*z,t[14]=(b*E-v*S-m*y)*z,t[15]=(u*S-h*E+d*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,v=r*h,b=o*u,m=o*h,f=a*h,y=l*c,E=l*u,_=l*h,S=n.x,w=n.y,g=n.z;return s[0]=(1-(b+f))*S,s[1]=(p+_)*S,s[2]=(v-E)*S,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(d+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(v+E)*g,s[9]=(m-y)*g,s[10]=(1-(d+b))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,u=1/a,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,e.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),v,b;if(l)v=r/(o-r),b=o*r/(o-r);else if(a===hi)v=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===eo)v=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),v,b;if(l)v=1/(o-r),b=o/(o-r);else if(a===hi)v=-2/(o-r),b=-(o+r)/(o-r);else if(a===eo)v=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new V,Mi=new Vt,hg=new V(0,0,0),ug=new V(1,1,1),Ds=new V,pl=new V,Qn=new V,Lf=new Vt,Pf=new fn,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Df=new V,Br=new fn,ns=new Vt,ml=new V,zo=new V,fg=new V,pg=new fn,Nf=new V(1,0,0),Uf=new V(0,1,0),Ff=new V(0,0,1),Of={type:"added"},mg={type:"removed"},kr={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,lu=!0,Dn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ui,n=new fn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new qt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ml.copy(t):ml.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(zo,ml,this.up):ns.lookAt(ml,zo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(ns),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),kr.child=t,this.dispatchEvent(kr),kr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=t}};Dn.DEFAULT_UP=new V(0,1,0);var Pe=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=og(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=Gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return de.workingToColorSpace(Ln.copy(this),t),Math.round(le(Ln.r*255,0,255))*65536+Math.round(le(Ln.g*255,0,255))*256+Math.round(le(Ln.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Pn){de.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(hr),wi.s===0&&(wi.h=hr.h),hr.s===0&&(hr.h=wi.h);let n=eu(wi.h,hr.h,e),s=eu(wi.s,hr.s,e),r=eu(wi.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Gt;Gt.NAMES=Gp;var Bi=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new V,is=new V,hu=new V,ss=new V,zr=new V,Hr=new V,Bf=new V,uu=new V,du=new V,fu=new V,pu=new me,mu=new me,gu=new me,ro=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),is.subVectors(n,e),hu.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(is),l=Si.dot(hu),c=is.dot(is),u=is.dot(hu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,n),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),is.subVectors(t,e),Si.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Si.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),Hr.subVectors(r,n),uu.subVectors(t,n);let l=zr.dot(uu),c=Hr.dot(uu);if(l<=0&&c<=0)return e.copy(n);du.subVectors(t,s);let u=zr.dot(du),h=Hr.dot(du);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(zr,o);fu.subVectors(t,r);let p=zr.dot(fu),v=Hr.dot(fu);if(v>=0&&p<=v)return e.copy(r);let b=p*c-l*v;if(b<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Hr,a);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return Bf.subVectors(r,s),a=(h-u)/(h-u+(p-v)),e.copy(s).addScaledVector(Bf,a);let f=1/(m+b+d);return o=b*f,a=d*f,e.copy(n).addScaledVector(zr,o).addScaledVector(Hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(t.matrixWorld),this.union(gl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ho),xl.subVectors(this.max,Ho),Vr.subVectors(t.a,Ho),Gr.subVectors(t.b,Ho),Wr.subVectors(t.c,Ho),!xu(xg,Vr,Gr,Wr,xl)))return!1;Ns.subVectors(Gr,Vr),Us.subVectors(Wr,Gr),ur.subVectors(Vr,Wr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ur.z,ur.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ur.z,0,-ur.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ur.y,ur.x,0];return xu(e,Vr,Gr,Wr,xl)?(vl.crossVectors(Ns,Us),e=[vl.x,vl.y,vl.z],xu(e,Vr,Gr,Wr,xl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new V,new V,new V,new V,new V,new V,new V,new V],Ei=new V,gl=new hs,Vr=new V,Gr=new V,Wr=new V,Ns=new V,Us=new V,ur=new V,Ho=new V,xl=new V,vl=new V,dr=new V,xg=[1,0,0,0,1,0,0,0,1];function xu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=t.dot(dr),c=e.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new V,_l=new At,vg=0,ke=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_l.fromBufferAttribute(this,e),_l.applyMatrix3(t),this.setXY(e,_l.x,_l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var ea=class extends ke{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var na=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},_g=new hs,Vo=new V,vu=new V,Os=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_g.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(vu)),this.expandByPoint(Vo.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,ci=new Vt,_u=new Dn,qr=new V,ti=new hs,Go=new hs,Pi=new V,yl=new V,bl=new V,sn=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?ia:na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,ti.min),bl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(yl.addVectors(ti.min,Go.min),bl.addVectors(ti.max,Go.max),ti.expandByPoint(yl),ti.expandByPoint(bl)):(ti.expandByPoint(Go.min),ti.expandByPoint(Go.max))}ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Pi.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(t,c),Pi.add(qr)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new V,l[I]=new V;let u=new V,h=new V,d=new V,p=new At,v=new At,b=new At,m=new V,f=new V;function y(I,R,D){c[I]=c[R]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,R),b.fromBufferAttribute(r,D),h.sub(u),d.sub(u),v.sub(p),b.sub(p);let B=1/(v.x*b.y-b.x*v.y);isFinite(B)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(d,-v.y).multiplyScalar(B),f.copy(d).multiplyScalar(v.x).addScaledVector(h,-b.x).multiplyScalar(B),a[I].add(m),a[R].add(m),a[D].add(m),l[I].add(f),l[R].add(f),l[D].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,R=E.length;I<R;++I){let D=E[I],B=D.start,U=D.count;for(let P=B,z=Math.min(t.count,B+U);P<z;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new V,S=new V,w=new V,g=new V;function T(I){w.fromBufferAttribute(s,I),g.copy(w);let R=a[I];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),S.crossVectors(g,R);let B=S.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,v=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*u;for(let f=0;f<u;f++)d[v++]=c[p++]}return new ke(d,u,h)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new V,sa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ih(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.data.array)}},yu=new V,bg=new V,Mg=new qt,Ti=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yu.subVectors(n,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wg=0,us=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=mo,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=ya,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xr=class extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,Wo=new V,Yr=new V,$r=new V,Zr=new At,qo=new At,Wp=new Vt,Ml=new V,Xo=new V,wl=new V,zf=new At,bu=new At,Hf=new At,oo=class extends Dn{constructor(t=new xr){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new sn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ic(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new sa(n,3,0,!1)),Xr.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sl(Ml.set(-.5,-.5,0),$r,o,Yr,s,r),Sl(Xo.set(.5,-.5,0),$r,o,Yr,s,r),Sl(wl.set(.5,.5,0),$r,o,Yr,s,r),zf.set(0,0),bu.set(1,0),Hf.set(1,1);let a=t.ray.intersectTriangle(Ml,Xo,wl,!1,Wo);if(a===null&&(Sl(Xo.set(-.5,.5,0),$r,o,Yr,s,r),bu.set(0,1),a=t.ray.intersectTriangle(Ml,wl,Xo,!1,Wo),a===null))return;let l=t.ray.origin.distanceTo(Wo);l<t.near||l>t.far||e.push({distance:l,point:Wo.clone(),uv:ro.getInterpolation(Wo,Ml,Xo,wl,zf,bu,Hf,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Sl(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qo.x=r*Zr.x-s*Zr.y,qo.y=s*Zr.x+r*Zr.y):qo.copy(Zr),i.copy(t),i.x+=qo.x,i.y+=qo.y,i.applyMatrix4(Wp)}var os=new V,Mu=new V,El=new V,Tl=new V,ra=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mu.copy(t).add(e).multiplyScalar(.5),El.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(El),a=Tl.dot(this.direction),l=-Tl.dot(El),c=Tl.lengthSq(),u=Math.abs(1-o*o),h,d,p,v;if(u>0)if(h=o*l-a,d=o*a-l,v=r*u,h>=0)if(d>=-v)if(d<=v){let b=1/u;h*=b,d*=b,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mu).addScaledVector(El,d),p}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,v=e.x-o.x,b=e.y-o.y,m=e.z-o.z,f=n.x-o.x,y=n.y-o.y,E=n.z-o.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(u),g,T,I,R,D,B,U,P,z,$,W,H;if(_>=S&&_>=w?(I=l,B=h,z=v,H=f,l>=0?(g=c,T=u,R=d,D=p,U=b,P=m,$=y,W=E):(g=u,T=c,R=p,D=d,U=m,P=b,$=E,W=y)):S>=w?(I=c,B=d,z=b,H=y,c>=0?(g=u,T=l,R=p,D=h,U=m,P=v,$=E,W=f):(g=l,T=u,R=h,D=p,U=v,P=m,$=f,W=E)):(I=u,B=p,z=m,H=E,u>=0?(g=l,T=c,R=h,D=d,U=v,P=b,$=f,W=y):(g=c,T=l,R=d,D=h,U=b,P=v,$=y,W=f)),I===0)return null;let X=g/I,nt=T/I,pt=1/I,_t=R-X*B,Ht=D-nt*B,it=U-X*z,mt=P-nt*z,wt=$-X*H,Ut=W-nt*H,Mt=wt*mt-Ut*it,Xt=_t*Ut-Ht*wt,Ke=it*Ht-mt*_t;if(s){if(Mt<0||Xt<0||Ke<0)return null}else if((Mt<0||Xt<0||Ke<0)&&(Mt>0||Xt>0||Ke>0))return null;let Ot=Mt+Xt+Ke;if(Ot===0)return null;let oe=pt*(Mt*B+Xt*z+Ke*H);return(Ot>0?oe<0:oe>0)?null:this.at(oe/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vf=new Vt,fr=new ra,Al=new Os,Gf=new V,Rl=new V,Cl=new V,Il=new V,Wf=new V,qf=new V,Xf=new V,Ll=new At,Pl=new At,Dl=new At,wu=new me,Nl=new me,Yf=new V,Ul=new V,pe=class extends Dn{constructor(t=new sn,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Nl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(wu.fromBufferAttribute(o[c],e),a?Nl.addScaledVector(wu,h):Nl.addScaledVector(wu.sub(n),h))}n.add(Nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(Al.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Al,Gf)===null||fr.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,b=d.length;v<b;v++){let m=d[v],f=o[m.materialIndex],y=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=E;_<S;_+=3){let w=a.getX(_),g=a.getX(_+1),T=a.getX(_+2);s=Fl(this,f,t,n,c,u,h,w,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=v,f=b;m<f;m+=3){let y=a.getX(m),E=a.getX(m+1),_=a.getX(m+2);s=Fl(this,o,t,n,c,u,h,y,E,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,b=d.length;v<b;v++){let m=d[v],f=o[m.materialIndex],y=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=E;_<S;_+=3){let w=_,g=_+1,T=_+2;s=Fl(this,f,t,n,c,u,h,w,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=v,f=b;m<f;m+=3){let y=m,E=m+1,_=m+2;s=Fl(this,o,t,n,c,u,h,y,E,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,o,a){let l;if(t.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qs,a),l===null)return null;Ul.copy(a),Ul.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ul);return c<e.near||c>e.far?null:{distance:c,point:Ul.clone(),object:i}}function Fl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Rl),i.getVertexAttribute("position",l,Cl),i.getVertexAttribute("position",c,Il);let u=Sg(i,t,e,n,Rl,Cl,Il,Yf);if(u){let h=new V;ro.getBarycoord(Yf,Rl,Cl,Il,h),s&&(i.getVertexAttribute("uv",a,Ll),i.getVertexAttribute("uv",l,Pl),i.getVertexAttribute("uv",c,Dl),u.uv=new At().addScaledVector(Ll,h.x).addScaledVector(Pl,h.y).addScaledVector(Dl,h.z)),r&&(i.getVertexAttribute("uv1",a,Ll),i.getVertexAttribute("uv1",l,Pl),i.getVertexAttribute("uv1",c,Dl),u.uv1=new At().addScaledVector(Ll,h.x).addScaledVector(Pl,h.y).addScaledVector(Dl,h.z)),o&&(i.getVertexAttribute("normal",a,Wf),i.getVertexAttribute("normal",l,qf),i.getVertexAttribute("normal",c,Xf),u.normal=new V().addScaledVector(Wf,h.x).addScaledVector(qf,h.y).addScaledVector(Xf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ro.getNormal(Rl,Cl,Il,d.normal),u.face=d,u.barycoord=h}return u}var Yo=new me,$f=new me,Zf=new me,Jf=new me,$o=new me,Ol=new V,Su=new Os,Kf=new Vt,Eu=new ra,oa=class extends pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ol),this.boundingBox.expandByPoint(Ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Os),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ol),this.boundingSphere.expandByPoint(Ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),t.ray.intersectsSphere(Su)!==!1&&(Kf.copy(s).invert(),Eu.copy(t.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Eu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&($o.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,$o),n.x=$o.x,n.y=$o.y,n.z=$o.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$f.fromBufferAttribute(s.attributes.skinIndex,t),Zf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Yo.copy(e),e.set(0,0,0,0)):(Yo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Yo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zf.getComponent(r);if(o!==0){let a=$f.getComponent(r);Jf.copy(Yo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Jf,o)}}return e.isVector4&&(e.w=Yo.w),e.applyMatrix4(this.bindMatrixInverse)}},ao=class extends Dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,u=Ze,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new Vt,Eg=new Vt,aa=class i{constructor(t=[],e=[]){this.uuid=Zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Eg;jf.multiplyMatrices(a,e[r]),jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xn(e,t,t,En,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(kt("Skeleton: No bone found with UUID:",r),o=new ao),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},di=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var pr=new Os,Tg=new At(.5,.5),Bl=new V,Bs=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],v=r[8],b=r[9],m=r[10],f=r[11],y=r[12],E=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,f-v,S-y).normalize(),s[1].setComponents(c+o,p+u,f+v,S+y).normalize(),s[2].setComponents(c+a,p+h,f+b,S+E).normalize(),s[3].setComponents(c-a,p-h,f-b,S-E).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,f-m,S-_).normalize();else if(s[4].setComponents(c-l,p-d,f-m,S-_).normalize(),e===hi)s[5].setComponents(c+l,p+d,f+m,S+_).normalize();else if(e===eo)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=Tg.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bl.x=s.normal.x>0?t.max.x:t.min.x,Bl.y=s.normal.y>0?t.max.y:t.min.y,Bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Vt,sc=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var la=class extends Vn{constructor(t=[],e=gs,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Vn{constructor(t,e,n=ni,s,r,o,a=Ze,l=Ze,c,u=Fi,h=1){if(u!==Fi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Ai{constructor(t,e=ni,n=gs,s,r,o=Ze,a=Ze,l,c=Fi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function v(b,m,f,y,E,_,S,w,g,T,I){let R=_/g,D=S/T,B=_/2,U=S/2,P=w/2,z=g+1,$=T+1,W=0,H=0,X=new V;for(let nt=0;nt<$;nt++){let pt=nt*D-U;for(let _t=0;_t<z;_t++){let Ht=_t*R-B;X[b]=Ht*y,X[m]=pt*E,X[f]=P,c.push(X.x,X.y,X.z),X[b]=0,X[m]=0,X[f]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(_t/g),h.push(1-nt/T),W+=1}}for(let nt=0;nt<T;nt++)for(let pt=0;pt<g;pt++){let _t=d+pt+z*nt,Ht=d+pt+z*(nt+1),it=d+(pt+1)+z*(nt+1),mt=d+(pt+1)+z*nt;l.push(_t,Ht,mt),l.push(Ht,it,mt),H+=6}a.addGroup(p,H,I),p+=H,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class i extends sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,u=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class i extends sn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],v=0,b=[],m=n/2,f=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(p,2));function y(){let _=new V,S=new V,w=0,g=(e-t)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,D=R*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,P=U*l+a,z=Math.sin(P),$=Math.cos(P);S.x=D*z,S.y=-R*n+m,S.z=D*$,h.push(S.x,S.y,S.z),_.set(z,g,$).normalize(),d.push(_.x,_.y,_.z),p.push(U,1-R),I.push(v++)}b.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=b[I][T],D=b[I+1][T],B=b[I+1][T+1],U=b[I][T+1];(t>0||I!==0)&&(u.push(R,D,U),w+=3),(e>0||I!==r-1)&&(u.push(D,B,U),w+=3)}c.addGroup(f,w,0),f+=w}function E(_){let S=v,w=new At,g=new V,T=0,I=_===!0?t:e,R=_===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),v++;let D=v;for(let B=0;B<=s;B++){let P=B/s*l+a,z=Math.cos(P),$=Math.sin(P);g.x=I*$,g.y=m*R,g.z=I*z,h.push(g.x,g.y,g.z),d.push(0,R,0),w.x=z*.5+.5,w.y=$*.5*R+.5,p.push(w.x,w.y),v++}for(let B=0;B<s;B++){let U=S+B,P=D+B;_===!0?u.push(P,P+1,U):u.push(P+1,P,U),T+=3}c.addGroup(f,T,_===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class i extends Yn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ds=class i extends sn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new V,d=new At,p=new V,v=new V,b=new V,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,b.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),l.push(p.x,p.y,p.z),b.copy(v)}for(let y=0;y<=e;y++){let E=n+y*u*s,_=Math.sin(E),S=Math.cos(E);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*_,h.y=t[w].y,h.z=t[w].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let g=l[3*w+0]*_,T=l[3*w+1],I=l[3*w+0]*S;c.push(g,T,I)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let _=E+y*t.length,S=_,w=_+t.length,g=_+t.length+1,T=_+1;r.push(S,w,T),r.push(g,T,w)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fi=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,p=[],v=[],b=[],m=[];for(let f=0;f<u;f++){let y=f*d-o;for(let E=0;E<c;E++){let _=E*h-r;v.push(_,-y,0),b.push(0,0,1),m.push(E/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let E=y+c*f,_=y+c*(f+1),S=y+1+c*(f+1),w=y+1+c*f;p.push(E,_,w),p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(b,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zs=class i extends sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,p=[],v=[],b=[],m=[];for(let f=0;f<=n;f++){let y=[],E=f/n,_=o+E*a,S=t*Math.cos(_),w=Math.sqrt(t*t-S*S),g=0;f===0&&o===0?g=.5/e:f===n&&l===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let I=T/e,R=s+I*r;h.x=-w*Math.cos(R),h.y=S,h.z=w*Math.sin(R),v.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(I+g,1-E),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let E=u[f][y+1],_=u[f][y],S=u[f+1][y],w=u[f+1][y+1];(f!==0||o>0)&&p.push(E,_,w),(f!==n-1||l<Math.PI)&&p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(b,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class i extends sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new V,p=new V,v=new V;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let f=0;f<=s;f++){let y=f/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),h.push(f/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let f=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,E=(s+1)*(b-1)+m,_=(s+1)*b+m;l.push(f,y,_),l.push(y,E,_)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var La={clone:br,merge:Un},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rc=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,a=2*e-n;break;case Lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:o=t,l=2*n-e;break;case Lu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),b=v*v,m=b*v,f=-d*m+2*d*b-d*v,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*v+1,E=(-1-p)*m+(1.5+p)*b+.5*v,_=p*m-p*b;for(let S=0;S!==a;++S)r[S]=f*o[u+S]+y*o[c+S]+E*o[l+S]+_*o[h+S];return r}},ac=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},lc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-e)/(s-e),b=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*v;return r}let d=a*2,p=t-1;for(let v=0;v!==a;++v){let b=o[c+v],m=o[l+v],f=p*d+v*2,y=h[f],E=h[f+1],_=t*d+v*2,S=u[_],w=u[_+1],g=Lg(n,e,y,S,s);r[v]=qp(g,b,E,w,m)}return r}};function qp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=qp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ig(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kl(t.settings)&&(n.settings={inTangents:Jr(t.settings.inTangents,Array),outTangents:Jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kl(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let v=0;v!==n;++v){let b=e[h+v];if(b!==e[d+v]||b!==e[p+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ql;var Vs=class extends ei{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Zo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="number";var dc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ei{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Zo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new Vt,ip=new V,sp=new V,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===eo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=new V,Hl=new fn,Di=new V,va=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,Hl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Hl,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zl,Hl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,Hl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new V,rp=new At,op=new At,Sn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pu=class extends xa{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends co{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ps=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Du=class extends xa{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $n=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kr=-90,jr=1,uo=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Kr,jr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Kr,jr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(Kr,jr,t,e);a.layers=this.layers,this.add(a);let l=new Sn(Kr,jr,t,e);l.layers=this.layers,this.add(l);let c=new Sn(Kr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},gc=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ad="\\[\\]\\.:\\/",Pg=new RegExp("["+ad+"]","g"),ld="[^"+ad+"]",Dg="[^"+ad.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",ld),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),Bg=new RegExp("^"+Ng+Ug+Fg+Og+"$"),kg=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],Nu=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(e.objectIndex)||Vl.includes(s)||Vl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Nu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Uu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var as=zg();function zg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Hg(i){Math.abs(i)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),i=le(i,-65504,65504),as.floatView[0]=i;let t=as.uint32View[0],e=t>>23&511;return as.baseTable[e]+((t&8388607)>>as.shiftTable[e])}function Vg(i){let t=i>>10;return as.uint32View[0]=as.mantissaTable[as.offsetTable[t]+(i&1023)]+as.exponentTable[t],as.floatView[0]}var fo=class{static toHalfFloat(t){return Hg(t)}static fromHalfFloat(t){return Vg(t)}};function cd(i,t,e,n){let s=Gg(n);switch(e){case td:return i*t;case wa:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case $s:return i*t*2/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Ic:case Pc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Ra:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(i){switch(i){case Zn:case Ju:return{byteLength:1,components:1};case go:case Ku:case cn:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case ni:case _c:case Nn:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function p0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let v=1;v<d.length;v++){let b=d[p],m=d[v];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++p,d[p]=m)}d.length=p+1;for(let v=0,b=d.length;v<b;v++){let m=d[v];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Yg=`#ifdef USE_ALPHAHASH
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
}`,Kt={alphahash_fragment:Yg,alphahash_pars_fragment:$g,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:_x,emissivemap_fragment:yx,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:wx,envmap_fragment:Sx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Ix,fog_fragment:Lx,fog_pars_fragment:Px,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Wx,lights_fragment_begin:qx,lights_fragment_maps:Xx,lights_fragment_end:Yx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:_v,opaque_fragment:yv,packing:bv,premultiplied_alpha_fragment:Mv,project_vertex:wv,dithering_fragment:Sv,dithering_pars_fragment:Ev,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Pv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:Bv,tonemapping_pars_fragment:kv,transmission_fragment:zv,transmission_pars_fragment:Hv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:qv,background_vert:Xv,background_frag:Yv,backgroundCube_vert:$v,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:Kv,depth_vert:jv,depth_frag:Qv,distance_vert:t_,distance_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:o_,meshbasic_frag:a_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:d_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:v_,meshtoon_frag:__,points_vert:y_,points_frag:b_,shadow_vert:M_,shadow_frag:w_,sprite_vert:S_,sprite_frag:E_},Na=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:vr});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=Ye),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new uo(1,10,null),this._boxMesh=new pe(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gs||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(i,t,e){return new Na(i,{minFilter:xs,generateMipmaps:t,type:cn,colorSpace:mr,depthBuffer:e})}function _o(i,t,e){return new ye({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Gn,blending:vr,depthTest:!1,depthWrite:!1})}function Yp(i){return _o(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $p(i){return _o(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T_=256,Zp=256,A_=512,dd=class{constructor(t){this._cubeMapGenerator=new oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(nh(6/r),16),T_),a=Math.min(2*o,Zp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ah(o,!1,!1),n.texture.minFilter=Ye);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gs||t.mapping===Ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nh(s),Zp),A_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function R_(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Wi={basic:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Un([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Un([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Un([Et.points,Et.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Un([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Un([Et.common,Et.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Un([Et.sprite,Et.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:Un([Et.common,Et.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:Un([Et.lights,Et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Wi.physical={uniforms:Un([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var sh={r:0,b:0,g:0},C_=new Vt,m0=new qt;m0.set(-1,0,0,0,1,0,0,0,1);function I_(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,v=null;function b(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let g=w.mapping;(g===gs||g===Ys||g===ba||g===Ma)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=t.get(w)}return w}function m(S){let w=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let T=S.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==T){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;v===null&&(v=new dd(i)),g.renderTarget=v.fromTexture(w,T,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function f(S){let w=!1,g=b(S);g===null?E(o,a):g&&g.isColor&&(E(g,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,w){let g=b(w);g&&g.isCubeTexture?(c===void 0&&(c=new pe(new ks(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:br(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m0),c.material.toneMapped=de.getTransfer(g.colorSpace)!==Ae,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new pe(new fi(2,2),new ye({name:"BackgroundMaterial",uniforms:br(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,w){S.getRGB(sh,od(i)),e.buffers.color.setClear(sh.r,sh.g,sh.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,E(o,a)},render:f,addToRenderList:y,dispose:_}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,B,U,P,z){let $=!1,W=h(D,P,U,B);r!==W&&(r=W,c(r.object)),$=p(D,P,U,z),$&&v(D,P,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(D,B,U,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,B,U,P){let z=P.wireframe===!0,$=n[B.id];$===void 0&&($={},n[B.id]=$);let W=D.isInstancedMesh===!0?D.id:0,H=$[W];H===void 0&&(H={},$[W]=H);let X=H[U.id];X===void 0&&(X={},H[U.id]=X);let nt=X[z];return nt===void 0&&(nt=d(l()),X[z]=nt),nt}function d(D){let B=[],U=[],P=[];for(let z=0;z<e;z++)B[z]=0,U[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,B,U,P){let z=r.attributes,$=B.attributes,W=0,H=U.getAttributes();for(let X in H)if(H[X].location>=0){let pt=z[X],_t=$[X];if(_t===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function v(D,B,U,P){let z={},$=B.attributes,W=0,H=U.getAttributes();for(let X in H)if(H[X].location>=0){let pt=$[X];pt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),z[X]=_t,W++}r.attributes=z,r.attributesNum=W,r.index=P}function b(){let D=r.newAttributes;for(let B=0,U=D.length;B<U;B++)D[B]=0}function m(D){f(D,0)}function f(D,B){let U=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;U[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),z[D]!==B&&(i.vertexAttribDivisor(D,B),z[D]=B)}function y(){let D=r.newAttributes,B=r.enabledAttributes;for(let U=0,P=B.length;U<P;U++)B[U]!==D[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function E(D,B,U,P,z,$,W){W===!0?i.vertexAttribIPointer(D,B,U,z,$):i.vertexAttribPointer(D,B,U,P,z,$)}function _(D,B,U,P){b();let z=P.attributes,$=U.getAttributes(),W=B.defaultAttributeValues;for(let H in $){let X=$[H];if(X.location>=0){let nt=z[H];if(nt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){let pt=nt.normalized,_t=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;let it=Ht.buffer,mt=Ht.type,wt=Ht.bytesPerElement,Ut=mt===i.INT||mt===i.UNSIGNED_INT||nt.gpuType===_c;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Xt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ke=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ot=0;Ot<X.locationSize;Ot++)f(X.location+Ot,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)m(X.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Ot=0;Ot<X.locationSize;Ot++)E(X.location+Ot,_t/X.locationSize,mt,pt,Xt*wt,(Ke+_t/X.locationSize*Ot)*wt,Ut)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)f(X.location+Mt,nt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Mt=0;Mt<X.locationSize;Mt++)E(X.location+Mt,_t/X.locationSize,mt,pt,_t*wt,_t/X.locationSize*Mt*wt,Ut)}}else if(W!==void 0){let pt=W[H];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}y()}function S(){I();for(let D in n){let B=n[D];for(let U in B){let P=B[U];for(let z in P){let $=P[z];for(let W in $)u($[W].object),delete $[W];delete P[z]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let U in B){let P=B[U];for(let z in P){let $=P[z];for(let W in $)u($[W].object),delete $[W];delete P[z]}}delete n[D.id]}function g(D){for(let B in n){let U=n[B];for(let P in U){let z=U[P];if(z[D.id]===void 0)continue;let $=z[D.id];for(let W in $)u($[W].object),delete $[W];delete z[D.id]}}}function T(D){for(let B in n){let U=n[B],P=D.isInstancedMesh===!0?D.id:0,z=U[P];if(z!==void 0){for(let $ in z){let W=z[$];for(let H in W)u(W[H].object),delete W[H];delete z[$]}delete U[P],Object.keys(U).length===0&&delete n[B]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function P_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function D_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==En&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let T=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Zn&&g!==Nn&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:S,samples:w}}function N_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ti,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let v=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,E=y*4,_=f.clippingState||null;l.value=_,_=u(v,d,E,p);for(let S=0;S!==E;++S)_[S]=e[S];f.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,v){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let f=p+b*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,_=p;E!==b;++E,_+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Jp=256,U_=3,F_=20,g0=256,x0=16,O_=3,B_=new V,k_=new Gt,lh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=B_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(k_));let m=new uo(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=v,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jp,nh(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Ys?this._setSize(t.image.length===0?Jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ah(t,!1,!1),n=Math.log2(t)-U_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z_(),this._integrationMaterial=H_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/x0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-O_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(g0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function z_(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function H_(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x0}},`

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
	`)}function V_(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function G_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ba||p===Ma)if(t.has(d)){let v=t.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let b=new Na(v.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===ba||p===Ma,b=p===gs||p===Ys;if(v||b){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new lh(i)),m=v?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return v&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new lh(i)),m=v?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===ba?d.mapping=gs:p===Ma&&(d.mapping=Ys),d}function l(d){let p=0,v=6;for(let b=0;b<v;b++)d[b]!==void 0&&p++;return p===v}function c(d){let p=d.target;p.removeEventListener("dispose",c);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function W_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let b=r.get(v);b&&(t.remove(b),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),e.memory.geometries++),b}function u(v){let b=v.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function h(v){let b=v.index,m=v.attributes.position,f=0;if(m===void 0)return;let y=b!==null?b.count:m.count-1,E=m.count>=65535?ia:na,_=new E(Math.ceil(y/3)*6,1),S=_.array;if(b!==null){let g=b.array;f=b.version;for(let T=0,I=0;T<y;T+=3){let R=g[T+0],D=g[T+1],B=g[T+2];S[I++]=R,S[I++]=D,S[I++]=D,S[I++]=B,S[I++]=B,S[I++]=R}}else{f=m.version;for(let g=0,T=0;g<y;g+=3){let I=g+0,R=g+1,D=g+2;S[T++]=I,S[T++]=R,S[T++]=R,S[T++]=D,S[T++]=D,S[T++]=I}}_.version=f;let w=r.get(v);w&&t.remove(w),r.set(v,_)}function d(v){let b=r.get(v);if(b){let m=v.index;m!==null&&b.version<m.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in s){let b=s[v].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function X_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let b=0;for(let m=0;m<p;m++)b+=d[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),b===!0&&(E=3);let _=a.attributes.position.count*E,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*h),g=new Qo(w,_,S,h);g.type=Nn,g.needsUpdate=!0;let T=E*4;for(let R=0;R<h;R++){let D=m[R],B=f[R],U=y[R],P=_*S*4*R;for(let z=0;z<D.count;z++){let $=z*T;p===!0&&(s.fromBufferAttribute(D,z),w[P+$+0]=s.x,w[P+$+1]=s.y,w[P+$+2]=s.z,w[P+$+3]=0),v===!0&&(s.fromBufferAttribute(B,z),w[P+$+4]=s.x,w[P+$+5]=s.y,w[P+$+6]=s.z,w[P+$+7]=0),b===!0&&(s.fromBufferAttribute(U,z),w[P+$+8]=s.x,w[P+$+9]=s.y,w[P+$+10]=s.z,w[P+$+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new At(_,S)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var J_={[Hu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function K_(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new sn;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(u,h),p=new ps(-1,1,1,-1,0,1),v=null,b=null,m=!1,f,y=null,E=[],_=!1,S=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(w,g)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;let g=o.width,T=o.height;E.length>0&&a===null&&(a=new pn(g,T,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(g,T,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ai(g,T),r===!0&&(c.format=Vi,c.type=yr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let D=E[R];D.setSize&&D.setSize(g,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===Hi&&E.length===0)return!1;if(y=g,g!==null){let T=g.width,I=g.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return _===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Hi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=f,m=!0;let g=performance.now(),T=(g-S)/1e3;S=g;let I=o,R=a;for(let D=0;D<E.length;D++){let B=E[D];B.enabled!==!1&&(B.render(w,R,I,T),B.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(v!==w.outputColorSpace||b!==w.toneMapping){v=w.outputColorSpace,b=w.toneMapping,h.defines={},de.getTransfer(v)===Ae&&(h.defines.SRGB_TRANSFER="");let D=J_[b];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var v0=new Vn,_0=new Ai(1,1),y0=new ca(1),b0=new Qo,M0=new gr,w0=new la,Kp=[],jp=[],Qp=new Float32Array(16),t0=new Float32Array(9),e0=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function n1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;e0.set(n),i.uniformMatrix2fv(this.addr,!1,e0),gn(e,n)}}function i1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;t0.set(n),i.uniformMatrix3fv(this.addr,!1,t0),gn(e,n)}}function s1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),gn(e,n)}}function r1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function uh(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uh(_0):r=v0,e.setTexture2D(t||r,s)}function p1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||M0,s)}function m1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uh(y0):r=w0,e.setTextureCube(t||r,s)}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||b0,s)}function x1(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function v1(i,t){i.uniform1fv(this.addr,t)}function _1(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function y1(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function b1(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function M1(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S1(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E1(i,t){i.uniform1iv(this.addr,t)}function T1(i,t){i.uniform2iv(this.addr,t)}function A1(i,t){i.uniform3iv(this.addr,t)}function R1(i,t){i.uniform4iv(this.addr,t)}function C1(i,t){i.uniform1uiv(this.addr,t)}function I1(i,t){i.uniform2uiv(this.addr,t)}function L1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function D1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uh(_0):o=v0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function N1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||M0,r[o])}function U1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uh(y0):o=w0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function F1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||b0,r[o])}function O1(i){switch(i){case 5126:return v1;case 35664:return _1;case 35665:return y1;case 35666:return b1;case 35674:return M1;case 35675:return w1;case 35676:return S1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return I1;case 36295:return L1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return F1}}var fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},pd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function n0(i,t){i.seq.push(t),i.map[t.id]=t}function B1(i,t,e){let n=i.name,s=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),o=hd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){n0(e,c===void 0?new fd(a,i,t):new pd(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new md(a),n0(e,h)),e=h}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function i0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k1=37297,z1=0;function H1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var s0=new qt;function V1(i){de._getMatrix(s0,de.workingColorSpace,i);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function r0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H1(i.getShaderSource(t),a)}else return r}function G1(i,t){let e=V1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W1={[Hu]:"Linear",[Vu]:"Reinhard",[Gu]:"Cineon",[Wu]:"ACESFilmic",[Xu]:"AgX",[Yu]:"Neutral",[qu]:"Custom"};function q1(i,t){let e=W1[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new V;function X1(){de.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function $1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Da(i){return i!==""}function o0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(i){return i.replace(J1,K1)}function K1(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(j1,Q1)}function Q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ty={[_a]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Ys]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[zu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function ry(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function oy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iy(e),h=ry(e),d=Y1(e),p=$1(r),v=s.createProgram(),b,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(b=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[c0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),X1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=gd(o),o=o0(o,e),o=a0(o,e),a=gd(a),a=o0(a,e),a=a0(a,e),o=l0(o),a=l0(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+b+o,E=f+m+a,_=i0(s,s.VERTEX_SHADER,y),S=i0(s,s.FRAGMENT_SHADER,E);s.attachShader(v,_),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",P=D.trim(),z=B.trim(),$=U.trim(),W=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,S);else{let X=r0(s,_,"vertex"),nt=r0(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+nt)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(z===""||$==="")&&(H=!1);H&&(R.diagnostics={runnable:W,programLog:P,vertexShader:{log:z,prefix:b},fragmentShader:{log:$,prefix:m}})}s.deleteShader(_),s.deleteShader(S),g=new vo(s,v),T=Z1(s,v)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,k1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=S,this}var ay=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vd(t),e.set(t,n)),n}},vd=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function ly(i){return i===$s||i===Ra||i===Ca}function cy(i,t,e,n,s,r){let o=new ta,a=new xd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,T,I,R,D,B){let U=R.fog,P=D.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=t.get(g.envMap||z,$),H=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,pt=nt!==void 0?nt.length:0,_t=0;P.morphAttributes.position!==void 0&&(_t=1),P.morphAttributes.normal!==void 0&&(_t=2),P.morphAttributes.color!==void 0&&(_t=3);let Ht,it,mt,wt;if(H){let St=Wi[H];Ht=St.vertexShader,it=St.fragmentShader}else{Ht=g.vertexShader,it=g.fragmentShader;let St=a.getVertexShaderStage(g),te=a.getFragmentShaderStage(g);a.update(g,St,te),mt=St.id,wt=te.id}let Ut=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Xt=D.isInstancedMesh===!0,Ke=D.isBatchedMesh===!0,Ot=!!g.map,oe=!!g.matcap,Ee=!!W,se=Ee&&W.isPMREMTexture===!0,Xe=!!g.aoMap,Ie=!!g.lightMap,Zt=!!g.bumpMap&&g.wireframe===!1,Te=!!g.normalMap,on=!!g.displacementMap,he=!!g.emissiveMap,An=!!g.metalnessMap,je=!!g.roughnessMap,kn=g.anisotropy>0,q=g.clearcoat>0,yn=g.diffuseRoughness>0,Ne=g.dispersion>0,Ue=g.retroreflectivity>0,gt=g.iridescence>0,Le=g.sheen>0,N=g.transmission>0,F=kn&&!!g.anisotropyMap,M=q&&!!g.clearcoatMap,x=q&&!!g.clearcoatNormalMap,C=q&&!!g.clearcoatRoughnessMap,k=yn&&!!g.diffuseRoughnessMap,O=gt&&!!g.iridescenceMap,K=gt&&!!g.iridescenceThicknessMap,tt=Le&&!!g.sheenColorMap,Y=Le&&!!g.sheenRoughnessMap,Z=!!g.specularMap,rt=!!g.specularColorMap,ot=!!g.specularIntensityMap,L=N&&!!g.transmissionMap,et=N&&!!g.thicknessMap,ct=!!g.gradientMap,ht=!!g.alphaMap,ft=g.alphaTest>0,vt=!!g.alphaHash,Ft=!!g.extensions,ut=Hi;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Qt=se?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Dt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:it,defines:g.defines,customVertexShaderID:mt,customFragmentShaderID:wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Ke,batchingColor:Ke&&D._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&D.instanceColor!==null,instancingMorph:Xt&&D.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ot,matcap:oe,envMap:Ee,envMapMode:Ee&&W.mapping,envMapPMREM:se,envMapMaxLod:se?Qt.length-1:null,envMapSize:se?Qt[0].width:null,aoMap:Xe,lightMap:Ie,bumpMap:Zt,normalMap:Te,displacementMap:on,emissiveMap:he,normalMapObjectSpace:Te&&g.normalMapType===Ip,normalMapTangentSpace:Te&&g.normalMapType===eh,packedNormalMap:Te&&g.normalMapType===eh&&ly(g.normalMap.format),metalnessMap:An,roughnessMap:je,anisotropy:kn,anisotropyMap:F,clearcoat:q,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:C,diffuseRoughness:yn,diffuseRoughnessMap:k,dispersion:Ne,retroreflection:Ue,iridescence:gt,iridescenceMap:O,iridescenceThicknessMap:K,sheen:Le,sheenColorMap:tt,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:rt,specularIntensityMap:ot,transmission:N,transmissionMap:L,thicknessMap:et,gradientMap:ct,opaque:g.transparent===!1&&g.blending===mo&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:vt,combine:g.combine,mapUv:Ot&&p(g.map.channel),aoMapUv:Xe&&p(g.aoMap.channel),lightMapUv:Ie&&p(g.lightMap.channel),bumpMapUv:Zt&&p(g.bumpMap.channel),normalMapUv:Te&&p(g.normalMap.channel),displacementMapUv:on&&p(g.displacementMap.channel),emissiveMapUv:he&&p(g.emissiveMap.channel),metalnessMapUv:An&&p(g.metalnessMap.channel),roughnessMapUv:je&&p(g.roughnessMap.channel),anisotropyMapUv:F&&p(g.anisotropyMap.channel),clearcoatMapUv:M&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:O&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(g.sheenRoughnessMap.channel),specularMapUv:Z&&p(g.specularMap.channel),specularColorMapUv:rt&&p(g.specularColorMap.channel),specularIntensityMapUv:ot&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:et&&p(g.thicknessMap.channel),alphaMapUv:ht&&p(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||kn),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ot||ht),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:_t,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ot&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:he&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Mn,flipSided:g.side===Gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ft&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&g.extensions.multiDraw===!0||Ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function b(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)T.push(I),T.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(T,g),f(T,g)),T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function f(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let T=d[g.type],I;if(T){let R=Wi[T];I=La.clone(R.uniforms)}else I=g.uniforms;return I}function E(g,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new oy(i,T,g,s),c.push(I),u.set(T,I)),I}function _(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function hy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function h0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function u0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,v,b,m,f){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:v,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:f},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=v,y.materialVariant=o(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=f),t++,y}function l(d,p,v,b,m,f,y){y.reversedDepth===!0&&(m=-m);let E=a(d,p,v,b,m,f);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):e.push(E)}function c(d,p,v,b,m,f){let y=a(d,p,v,b,m,f);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,p){e.length>1&&e.sort(d||uy),n.length>1&&n.sort(p||h0),s.length>1&&s.sort(p||h0)}function h(){for(let d=t,p=i.length;d<p;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new u0,i.set(n,[o])):s>=r.length?(o=new u0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Gt};break;case"SpotLight":e={position:new V,direction:new V,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new fy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Vt,o=new Vt;function a(c){let u=0,h=0,d=0,p=0,v=0,b=0,m=0,f=0,y=0,E=0,_=0,S=0,w=0,g=0,T=0,I=0;c.sort(gy);for(let D=0,B=c.length;D<B;D++){let U=c[D],P=U.color,z=U.intensity,$=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===$s?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=P.r*z,h+=P.g*z,d+=P.b*z;else if(U.isSunLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,nt=e.get(U);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=nt,n.sunShadowMap[v]=W;let pt=X.getViewportCount();for(let _t=0;_t<pt;_t++)n.sunShadowMatrix[b+_t]=X.getMatrix(_t),n.sunShadowCascade[b+_t]=X._cascadeData[_t];b+=pt,v++}n.sun[p]=H,p++}else if(U.isDirectionalLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,nt=e.get(U);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=U.shadow.matrix,S++}n.directional[m]=H,m++}else if(U.isSpotLight){let H=t.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(P).multiplyScalar(z),H.distance=$,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[y]=H;let X=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,X.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[y]=X.matrix,U.castShadow){let nt=e.get(U);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=W,g++}y++}else if(U.isRectAreaLight){let H=t.get(U);H.color.copy(P).multiplyScalar(z),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=H,E++}else if(U.isPointLight){let H=t.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let X=U.shadow,nt=e.get(U);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,nt.shadowCameraNear=X.camera.near,nt.shadowCameraFar=X.camera.far,n.pointShadow[f]=nt,n.pointShadowMap[f]=W,n.pointShadowMatrix[f]=U.shadow.matrix,w++}n.point[f]=H,f++}else if(U.isHemisphereLight){let H=t.get(U);H.skyColor.copy(U.color).multiplyScalar(z),H.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[_]=H,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==_||R.numSunShadows!==v||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==g||R.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=f,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=_,R.numSunShadows=v,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=g,R.numSpotMaps=T,n.version=my++)}function l(c,u){let h=0,d=0,p=0,v=0,b=0,m=0,f=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let _=c[y];if(_.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),h++}else if(_.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(_.isSpotLight){let S=n.spot[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),v++}else if(_.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),b++}else if(_.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:n}}function d0(i){let t=new xy(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new d0(i),t.set(s,[a])):r>=o.length?(a=new d0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _y=`void main() {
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
}`,by=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],My=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],f0=new Vt,Pa=new V,ud=new V;function wy(i,t,e){let n=new Bs,s=new At,r=new At,o=new me,a=new fa,l=new pa,c={},u=e.maxTextureSize,h={[qs]:Gn,[Gn]:qs,[Mn]:Mn},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new sn;v.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new pe(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let f=this.type;this.render=function(w,g,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===cp&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(vr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=f!==this.type;U&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=w.length;P<z;P++){let $=w[P],W=$.shadow;if(W===void 0){kt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let H=W.getFrameExtents();s.multiply(H),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===po){if($.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pn(s.x,s.y,{format:$s,type:cn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Ai(s.x,s.y,Nn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Fi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ze,W.map.depthTexture.magFilter=Ze}else $.isPointLight?(W.map=new Na(s.x),W.map.depthTexture=new ca(s.x,ni)):(W.map=new pn(s.x,s.y),W.map.depthTexture=new Ai(s.x,s.y,ni)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Fi,this.type===_a?(W.map.depthTexture.compareFunction=X?id:nd,W.map.depthTexture.minFilter=Ye,W.map.depthTexture.magFilter=Ye):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ze,W.map.depthTexture.magFilter=Ze);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,T);let pt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let _t=0;_t<nt;_t++){let Ht=W.getCamera(_t);if($.isPointLight){let it=W.camera,mt=W.matrix,wt=$.distance||it.far;wt!==it.far&&(it.far=wt,it.updateProjectionMatrix()),Pa.setFromMatrixPosition($.matrixWorld),it.position.copy(Pa),ud.copy(it.position),ud.add(by[_t]),it.up.copy(My[_t]),it.lookAt(ud),it.updateMatrixWorld(),mt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),f0.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),W._frustum.setFromProjectionMatrix(f0,it.coordinateSystem,it.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(W.map),i.clear());let it=W.getViewport(_t);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),B.viewport(o)}n=W.getFrustum(_t),_(g,T,Ht,$,pt,this.type)}W.isPointLightShadow!==!0&&this.type===po&&y(W,T),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function y(w,g){let T=t.update(b);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new pn(s.x,s.y,{format:$s,type:cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,T,d,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,T,p,b,null)}function E(w,g,T,I){let R=null,D=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=R.uuid,U=g.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let z=P[U];z===void 0&&(z=R.clone(),P[U]=z,g.addEventListener("dispose",S)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,I===po?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:h[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=T}return R}function _(w,g,T,I,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let P=t.update(w),z=w.material;if(Array.isArray(z)){let $=P.groups;for(let W=0,H=$.length;W<H;W++){let X=$[W],nt=z[X.materialIndex];if(nt&&nt.visible){let pt=E(w,nt,I,D);w.onBeforeShadow(i,w,g,T,P,pt,X),i.renderBufferDirect(T,null,P,pt,w,X),w.onAfterShadow(i,w,g,T,P,pt,X)}}}else if(z.visible){let $=E(w,z,I,D);w.onBeforeShadow(i,w,g,T,P,$,null),i.renderBufferDirect(T,null,P,$,w,null),w.onAfterShadow(i,w,g,T,P,$,null)}}let U=w.children;for(let P=0,z=U.length;P<z;P++)_(U[P],g,T,I,R,D)}function S(w){w.target.removeEventListener("dispose",S);for(let T in c){let I=c[T],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Sy(i,t){function e(){let L=!1,et=new me,ct=null,ht=new me(0,0,0,0);return{setMask:function(ft){ct!==ft&&!L&&(i.colorMask(ft,ft,ft,ft),ct=ft)},setLocked:function(ft){L=ft},setClear:function(ft,vt,Ft,ut,Qt){Qt===!0&&(ft*=ut,vt*=ut,Ft*=ut),et.set(ft,vt,Ft,ut),ht.equals(et)===!1&&(i.clearColor(ft,vt,Ft,ut),ht.copy(et))},reset:function(){L=!1,ct=null,ht.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,ct=null,ht=null,ft=null;return{setReversed:function(vt){if(et!==vt){let Ft=t.get("EXT_clip_control");vt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),et=vt;let ut=ft;ft=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(vt){vt?Mt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(vt){ct!==vt&&!L&&(i.depthMask(vt),ct=vt)},setFunc:function(vt){if(et&&(vt=zp[vt]),ht!==vt){switch(vt){case ql:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=vt}},setLocked:function(vt){L=vt},setClear:function(vt){ft!==vt&&(ft=vt,et&&(vt=1-vt),i.clearDepth(vt))},reset:function(){L=!1,ct=null,ht=null,ft=null,et=!1}}}function s(){let L=!1,et=null,ct=null,ht=null,ft=null,vt=null,Ft=null,ut=null,Qt=null;return{setTest:function(Dt){L||(Dt?Mt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!L&&(i.stencilMask(Dt),et=Dt)},setFunc:function(Dt,St,te){(ct!==Dt||ht!==St||ft!==te)&&(i.stencilFunc(Dt,St,te),ct=Dt,ht=St,ft=te)},setOp:function(Dt,St,te){(vt!==Dt||Ft!==St||ut!==te)&&(i.stencilOp(Dt,St,te),vt=Dt,Ft=St,ut=te)},setLocked:function(Dt){L=Dt},setClear:function(Dt){Qt!==Dt&&(i.clearStencil(Dt),Qt=Dt)},reset:function(){L=!1,et=null,ct=null,ht=null,ft=null,vt=null,Ft=null,ut=null,Qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,v=[],b=null,m=!1,f=null,y=null,E=null,_=null,S=null,w=null,g=null,T=new Gt(0,0,0),I=0,R=!1,D=null,B=null,U=null,P=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=H>=2);let nt=null,pt={},_t=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),it=new me().fromArray(_t),mt=new me().fromArray(Ht);function wt(L,et,ct,ht){let ft=new Uint8Array(4),vt=i.createTexture();i.bindTexture(L,vt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<ct;Ft++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(et+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return vt}let Ut={};Ut[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(to),Te(!1),on(Fu),Mt(i.CULL_FACE),Ie(vr);function Mt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Xt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ke(L,et){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[L]===et?!1:(i.bindFramebuffer(L,et),d[L]=et,!0)}function Ot(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function oe(L,et){let ct=v,ht=!1;if(L){ct=p.get(et),ct===void 0&&(ct=[],p.set(et,ct));let ft=L.textures;if(ct.length!==ft.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ft=ft.length;vt<Ft;vt++)ct[vt]=i.COLOR_ATTACHMENT0+vt;ct.length=ft.length,ht=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ct)}function Ee(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let se={[_r]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};se[dp]=i.MIN,se[xc]=i.MAX;let Xe={[fp]:i.ZERO,[zi]:i.ONE,[pp]:i.SRC_COLOR,[ku]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[Mp]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(L,et,ct,ht,ft,vt,Ft,ut,Qt,Dt){if(L===vr){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),L!==Xs){if(L!==f||Dt!==R){if((y!==_r||S!==_r)&&(i.blendEquation(i.FUNC_ADD),y=_r,S=_r),Dt)switch(L){case mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}E=null,_=null,w=null,g=null,T.set(0,0,0),I=0,f=L,R=Dt}return}ft=ft||et,vt=vt||ct,Ft=Ft||ht,(et!==y||ft!==S)&&(i.blendEquationSeparate(se[et],se[ft]),y=et,S=ft),(ct!==E||ht!==_||vt!==w||Ft!==g)&&(i.blendFuncSeparate(Xe[ct],Xe[ht],Xe[vt],Xe[Ft]),E=ct,_=ht,w=vt,g=Ft),(ut.equals(T)===!1||Qt!==I)&&(i.blendColor(ut.r,ut.g,ut.b,Qt),T.copy(ut),I=Qt),f=L,R=!1}function Zt(L,et){L.side===Mn?Xt(i.CULL_FACE):Mt(i.CULL_FACE);let ct=L.side===Gn;et&&(ct=!ct),Te(ct),L.blending===mo&&L.transparent===!1?Ie(vr):Ie(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;a.setTest(ht),ht&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),An(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function on(L){L!==ap?(Mt(i.CULL_FACE),L!==B&&(L===Fu?i.cullFace(i.BACK):L===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),B=L}function he(L){L!==U&&(W&&i.lineWidth(L),U=L)}function An(L,et,ct){L?(Mt(i.POLYGON_OFFSET_FILL),(P!==et||z!==ct)&&(P=et,z=ct,o.getReversed()&&(et=-et,ct=-ct),i.polygonOffset(et,ct))):Xt(i.POLYGON_OFFSET_FILL)}function je(L){L?Mt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function kn(L){L===void 0&&(L=i.TEXTURE0+$-1),nt!==L&&(i.activeTexture(L),nt=L)}function q(L,et,ct){ct===void 0&&(nt===null?ct=i.TEXTURE0+$-1:ct=nt);let ht=pt[ct];ht===void 0&&(ht={type:void 0,texture:void 0},pt[ct]=ht),(ht.type!==L||ht.texture!==et)&&(nt!==ct&&(i.activeTexture(ct),nt=ct),i.bindTexture(L,et||Ut[L]),ht.type=L,ht.texture=et)}function yn(){let L=pt[nt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function gt(){try{i.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Le(){try{i.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function M(){try{i.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function C(){try{i.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function k(){try{i.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function O(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function K(L,et){h[L]!==et&&(i.pixelStorei(L,et),h[L]=et)}function tt(L){it.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),it.copy(L))}function Y(L){mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function Z(L,et){let ct=c.get(et);ct===void 0&&(ct=new WeakMap,c.set(et,ct));let ht=ct.get(L);ht===void 0&&(ht=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,ht,ht),ct.set(L,ht))}function rt(L,et,ct){let ft=c.get(et).get(L);l[ft]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,ct),l[ft]=ct)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},nt=null,pt={},d={},l={},p=new WeakMap,v=[],b=null,m=!1,f=null,y=null,E=null,_=null,S=null,w=null,g=null,T=new Gt(0,0,0),I=0,R=!1,D=null,B=null,U=null,P=null,z=null,it.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Xt,bindFramebuffer:Ke,getBoundFramebuffer:Ot,drawBuffers:oe,useProgram:Ee,setBlending:Ie,setMaterial:Zt,setFlipSided:Te,setCullFace:on,setLineWidth:he,setPolygonOffset:An,setScissorTest:je,activeTexture:kn,bindTexture:q,unbindTexture:yn,compressedTexImage2D:Ne,compressedTexImage3D:Ue,texImage2D:C,texImage3D:k,pixelStorei:K,getParameter:O,updateUBOMapping:Z,uniformBlockBinding:rt,texStorage2D:M,texStorage3D:x,texSubImage2D:gt,texSubImage3D:Le,compressedTexSubImage2D:N,compressedTexSubImage3D:F,scissor:tt,viewport:Y,reset:ot}}function Ey(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,h=new Set,d,p=new WeakMap,v=new Set,b=new FinalizationRegistry(M=>v.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,x){return m?new OffscreenCanvas(M,x):Ko("canvas")}function y(M,x,C){let k=1,O=F(M);if((O.width>C||O.height>C)&&(k=C/Math.max(O.width,O.height)),k<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let K=Math.floor(k*O.width),tt=Math.floor(k*O.height);d===void 0&&(d=f(K,tt));let Y=x?f(K,tt):d;return Y.width=K,Y.height=tt,Y.getContext("2d").drawImage(M,0,0,K,tt),kt("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+K+"x"+tt+")."),Y}else return"data"in M&&kt("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),M;return M}function E(M){return M.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function _(M){i.generateMipmap(M)}function S(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(M,x,C,k,O,K=!1){if(M!==null){if(i[M]!==void 0)return i[M];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let tt;k&&(tt=t.get("EXT_texture_norm16"),tt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(C===i.FLOAT&&(Y=i.R32F),C===i.HALF_FLOAT&&(Y=i.R16F),C===i.UNSIGNED_BYTE&&(Y=i.R8),C===i.UNSIGNED_SHORT&&tt&&(Y=tt.R16_EXT),C===i.SHORT&&tt&&(Y=tt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.R8UI),C===i.UNSIGNED_SHORT&&(Y=i.R16UI),C===i.UNSIGNED_INT&&(Y=i.R32UI),C===i.BYTE&&(Y=i.R8I),C===i.SHORT&&(Y=i.R16I),C===i.INT&&(Y=i.R32I)),x===i.RG&&(C===i.FLOAT&&(Y=i.RG32F),C===i.HALF_FLOAT&&(Y=i.RG16F),C===i.UNSIGNED_BYTE&&(Y=i.RG8),C===i.UNSIGNED_SHORT&&tt&&(Y=tt.RG16_EXT),C===i.SHORT&&tt&&(Y=tt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RG8UI),C===i.UNSIGNED_SHORT&&(Y=i.RG16UI),C===i.UNSIGNED_INT&&(Y=i.RG32UI),C===i.BYTE&&(Y=i.RG8I),C===i.SHORT&&(Y=i.RG16I),C===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),C===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),C===i.UNSIGNED_INT&&(Y=i.RGB32UI),C===i.BYTE&&(Y=i.RGB8I),C===i.SHORT&&(Y=i.RGB16I),C===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),C===i.UNSIGNED_INT&&(Y=i.RGBA32UI),C===i.BYTE&&(Y=i.RGBA8I),C===i.SHORT&&(Y=i.RGBA16I),C===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(C===i.UNSIGNED_SHORT&&tt&&(Y=tt.RGB16_EXT),C===i.SHORT&&tt&&(Y=tt.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=K?Jo:de.getTransfer(O);C===i.FLOAT&&(Y=i.RGBA32F),C===i.HALF_FLOAT&&(Y=i.RGBA16F),C===i.UNSIGNED_BYTE&&(Y=Z===Ae?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&tt&&(Y=tt.RGBA16_EXT),C===i.SHORT&&tt&&(Y=tt.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(M,x){let C;return M?x===null||x===ni||x===yr?C=i.DEPTH24_STENCIL8:x===Nn?C=i.DEPTH32F_STENCIL8:x===go&&(C=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===yr?C=i.DEPTH_COMPONENT24:x===Nn?C=i.DEPTH_COMPONENT32F:x===go&&(C=i.DEPTH_COMPONENT16),C}function T(M,x){return E(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ze&&M.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function I(M){let x=new WeakRef(M);n.get(M).__ref=x,v.add(x),b.register(M,x,x)}function R(M){let x=n.get(M).__ref;x!==void 0&&(v.delete(x),b.unregister(x))}function D(M){U(M.target)}function B(M){P(M.target)}function U(M){M.removeEventListener("dispose",D),R(M),$(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&h.delete(M)}function P(M){M.removeEventListener("dispose",B),R(M),H(M)}function z(){for(let M of v){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):U(x))}v.clear(),h.clear()}function $(M){let x=n.get(M);if(x.__webglInit===void 0)return;let C=M.source,k=p.get(C);if(k){let O=k[x.__cacheKey];O.usedTimes--,O.usedTimes===0&&W(M),Object.keys(k).length===0&&p.delete(C)}n.remove(M)}function W(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let C=M.source,k=p.get(C);delete k[x.__cacheKey],o.memory.textures--}function H(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let C=M.depthTexture;if(C&&C.renderTarget===M&&U(C),M.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(x.__webglFramebuffer[O]))for(let K=0;K<x.__webglFramebuffer[O].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[O][K]);else i.deleteFramebuffer(x.__webglFramebuffer[O]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[O])}else{if(Array.isArray(x.__webglFramebuffer))for(let O=0;O<x.__webglFramebuffer.length;O++)i.deleteFramebuffer(x.__webglFramebuffer[O]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let O=0;O<x.__webglColorRenderbuffer.length;O++)x.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[O]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=M.textures;for(let O=0,K=k.length;O<K;O++){let tt=n.get(k[O]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(k[O])}n.remove(M)}let X=0;function nt(){X=0}function pt(){return X}function _t(M){X=M}function Ht(){let M=X;return M>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,M}function it(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function mt(M,x){let C=n.get(M);if(M.isVideoTexture&&Le(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&C.__version!==M.version){let k=M.image;if(k===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(C,M,x);return}}else M.isExternalTexture&&(C.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+x)}function wt(M,x){let C=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&C.__version!==M.version){Ie(C,M,x);return}else M.isExternalTexture&&(C.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+x)}function Ut(M,x){let C=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&C.__version!==M.version){Ie(C,M,x);return}e.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+x)}function Mt(M,x){let C=n.get(M);if(M.version>0&&C.__version!==M.version){Zt(C,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+x)}let Xt={[cs]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[jl]:i.MIRRORED_REPEAT},Ke={[Ze]:i.NEAREST,[vc]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Rp]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},Ot={[Pp]:i.NEVER,[sd]:i.ALWAYS,[Dp]:i.LESS,[nd]:i.LEQUAL,[Np]:i.EQUAL,[id]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function oe(M,x){let C=x.magFilter,k=x.minFilter;if(x.type===Nn&&x.format!==Fi&&x.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((C!==Ze||k!==Ze&&k!==vc)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=Ze,k=k!==Ze&&k!==Ye&&x.mipmaps.length>0?vc:Ze),i.texParameteri(M,i.TEXTURE_WRAP_S,Xt[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Xt[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Xt[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Ke[C]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Ke[k]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ze||x.minFilter!==Zu&&x.minFilter!==xs||x.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ee(M,x){let C=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",D),I(x));let k=x.source,O=p.get(k);O===void 0&&(O={},p.set(k,O));let K=it(x);if(K!==M.__cacheKey){O[K]===void 0&&(O[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),O[K].usedTimes++;let tt=O[M.__cacheKey];tt!==void 0&&(O[M.__cacheKey].usedTimes--,tt.usedTimes===0&&W(x)),M.__cacheKey=K,M.__webglTexture=O[K].texture}return C}function se(M,x,C){return Math.floor(Math.floor(M/C)/x)}function Xe(M,x,C,k){let K=M.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,C,k,x.data);else{K.sort((ot,L)=>ot.start-L.start);let tt=0;for(let ot=1;ot<K.length;ot++){let L=K[tt],et=K[ot],ct=L.start+L.count,ht=se(et.start,x.width,4),ft=se(L.start,x.width,4);et.start<=ct+1&&ht===ft&&se(et.start+et.count-1,x.width,4)===ht?L.count=Math.max(L.count,et.start+et.count-L.start):(++tt,K[tt]=et)}K.length=tt+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ot=0,L=K.length;ot<L;ot++){let et=K[ot],ct=Math.floor(et.start/4),ht=Math.ceil(et.count/4),ft=ct%x.width,vt=Math.floor(ct/x.width),Ft=ht,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,ft,vt,Ft,ut,C,k,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Ie(M,x,C){let k=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(k=i.TEXTURE_3D);let O=Ee(M,x),K=x.source;e.bindTexture(k,M.__webglTexture,i.TEXTURE0+C);let tt=n.get(K);if(K.version!==tt.__version||O===!0){if(e.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ut=de.getPrimaries(de.workingColorSpace),Qt=x.colorSpace===vs?null:de.getPrimaries(x.colorSpace),Dt=x.colorSpace===vs||ut===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=y(x.image,!1,s.maxTextureSize);Z=N(x,Z);let rt=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),L=w(x.internalFormat,rt,ot,x.normalized,x.colorSpace,x.isVideoTexture);oe(k,x);let et,ct=x.mipmaps,ht=x.isVideoTexture!==!0,ft=tt.__version===void 0||O===!0,vt=K.dataReady,Ft=T(x,Z);if(x.isDepthTexture)L=g(x.format===Vi,x.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,rt,ot,null));else if(x.isDataTexture)if(ct.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Ft,L,ct[0].width,ct[0].height);for(let ut=0,Qt=ct.length;ut<Qt;ut++)et=ct[ut],ht?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,rt,ot,et.data):e.texImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,rt,ot,et.data);x.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,Ft,L,Z.width,Z.height),vt&&Xe(x,Z,rt,ot)):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,rt,ot,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,L,ct[0].width,ct[0].height,Z.depth);for(let ut=0,Qt=ct.length;ut<Qt;ut++)if(et=ct[ut],x.format!==En)if(rt!==null)if(ht){if(vt)if(x.layerUpdates.size>0){let Dt=cd(et.width,et.height,x.format,x.type);for(let St of x.layerUpdates){let te=et.data.subarray(St*Dt/et.data.BYTES_PER_ELEMENT,(St+1)*Dt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,St,et.width,et.height,1,rt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,Z.depth,rt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,Z.depth,0,et.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,Z.depth,rt,ot,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,L,et.width,et.height,Z.depth,0,rt,ot,et.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Ft,L,ct[0].width,ct[0].height);for(let ut=0,Qt=ct.length;ut<Qt;ut++)et=ct[ut],x.format!==En?rt!==null?ht?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,rt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,et.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,et.width,et.height,rt,ot,et.data):e.texImage2D(i.TEXTURE_2D,ut,L,et.width,et.height,0,rt,ot,et.data)}else if(x.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,L,Z.width,Z.height,Z.depth),vt)if(x.layerUpdates.size>0){let ut=cd(Z.width,Z.height,x.format,x.type);for(let Qt of x.layerUpdates){let Dt=Z.data.subarray(Qt*ut/Z.data.BYTES_PER_ELEMENT,(Qt+1)*ut/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,Z.width,Z.height,1,rt,ot,Dt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,rt,ot,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,rt,ot,Z.data);else if(x.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,Ft,L,Z.width,Z.height,Z.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,rt,ot,Z.data)):e.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,rt,ot,Z.data);else if(x.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,Ft,L,Z.width,Z.height);else{let ut=Z.width,Qt=Z.height;for(let Dt=0;Dt<Ft;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,L,ut,Qt,0,rt,ot,null),ut>>=1,Qt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ut){ut.appendChild(Z),h.add(x),ut.onpaint=te=>{let an=te.changedElements;for(let yi of h)an.includes(yi.image)&&(yi.needsUpdate=!0)},ut.requestPaint();return}let Qt;try{Qt=ut.getElementImageDefaultSize(Z)}catch(te){if(te.name!=="InvalidStateError")throw te;ut.requestPaint();return}let Dt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Dt===0||St===0)return;(ft||M.__width!==Dt||M.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Dt,M.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Dt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ht&&ft){let ut=F(ct[0]);e.texStorage2D(i.TEXTURE_2D,Ft,L,ut.width,ut.height)}for(let ut=0,Qt=ct.length;ut<Qt;ut++)et=ct[ut],ht?vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt,ot,et):e.texImage2D(i.TEXTURE_2D,ut,L,rt,ot,et);x.generateMipmaps=!1}else if(ht){if(ft){let ut=F(Z);e.texStorage2D(i.TEXTURE_2D,Ft,L,ut.width,ut.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,ot,Z)}else e.texImage2D(i.TEXTURE_2D,0,L,rt,ot,Z);E(x)&&x.mipmapsAutoUpdate===!0&&_(k),tt.__version=K.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Zt(M,x,C){if(x.image.length!==6)return;let k=Ee(M,x),O=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+C);let K=n.get(O);if(O.version!==K.__version||k===!0){e.activeTexture(i.TEXTURE0+C);let tt=de.getPrimaries(de.workingColorSpace),Y=x.colorSpace===vs?null:de.getPrimaries(x.colorSpace),Z=x.colorSpace===vs||tt===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,ot=x.image[0]&&x.image[0].isDataTexture,L=[];for(let St=0;St<6;St++)!rt&&!ot?L[St]=y(x.image[St],!0,s.maxCubemapSize):L[St]=ot?x.image[St].image:x.image[St],L[St]=N(x,L[St]);let et=L[0],ct=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),ft=w(x.internalFormat,ct,ht,x.normalized,x.colorSpace),vt=x.isVideoTexture!==!0,Ft=K.__version===void 0||k===!0,ut=O.dataReady,Qt=T(x,et);oe(i.TEXTURE_CUBE_MAP,x);let Dt;if(x.isDepthTexture){if(ft=g(x.format===Vi,x.type),Ft)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,et.width,et.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,et.width,et.height,0,ct,ht,null)}else if(rt){vt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,ft,et.width,et.height);for(let St=0;St<6;St++){Dt=L[St].mipmaps;for(let te=0;te<Dt.length;te++){let an=Dt[te];x.format!==En?ct!==null?vt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,an.width,an.height,ct,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,ft,an.width,an.height,0,an.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,0,0,an.width,an.height,ct,ht,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te,ft,an.width,an.height,0,ct,ht,an.data)}}}else{if(Dt=x.mipmaps,vt&&Ft){Dt.length>0&&Qt++;let St=F(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,ft,St.width,St.height)}for(let St=0;St<6;St++)if(ot){vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,ct,ht,L[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,L[St].width,L[St].height,0,ct,ht,L[St].data);for(let te=0;te<Dt.length;te++){let yi=Dt[te].image[St].image;vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,yi.width,yi.height,ct,ht,yi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,ft,yi.width,yi.height,0,ct,ht,yi.data)}}else{vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,ht,L[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,ct,ht,L[St]);for(let te=0;te<Dt.length;te++){let an=Dt[te];vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,0,0,ct,ht,an.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,te+1,ft,ct,ht,an.image[St])}}}E(x)&&x.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),K.__version=O.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Te(M,x,C,k,O,K){let tt=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),Z=w(C.internalFormat,tt,Y,C.normalized,C.colorSpace),rt=n.get(x),ot=n.get(C);if(ot.__renderTarget=x,!rt.__hasExternalTextures){let L=Math.max(1,x.width>>K),et=Math.max(1,x.height>>K);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,K,Z,L,et,x.depth,0,tt,Y,null):e.texImage2D(O,K,Z,L,et,0,tt,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),gt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,O,ot.__webglTexture,0,Ue(x)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,O,ot.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(M,x,C){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let k=x.depthTexture,O=k&&k.isDepthTexture?k.type:null,K=g(x.stencilBuffer,O),tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(x),K,x.width,x.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,M)}else{let k=x.textures;for(let O=0;O<k.length;O++){let K=k[O],tt=r.convert(K.format,K.colorSpace),Y=r.convert(K.type),Z=w(K.internalFormat,tt,Y,K.normalized,K.colorSpace);gt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(x),Z,x.width,x.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(M,x,C){let k=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(x.depthTexture);O.__renderTarget=x;let K=k?x.depthTexture.image[0]:x.depthTexture.image;(!O.__webglTexture||K.width!==x.width||K.height!==x.height)&&(K.width=x.width,K.height=x.height,x.depthTexture.needsUpdate=!0),k?Mt(x.depthTexture,0):mt(x.depthTexture,0);let tt=O.__webglTexture,Y=Ue(x),Z=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,rt=x.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Fi)gt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,tt,0);else if(x.depthTexture.format===Vi)gt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(M){let x=n.get(M),C=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let k=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),k){let O=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,k.removeEventListener("dispose",O)};k.addEventListener("dispose",O),x.__depthDisposeCallback=O}x.__boundDepthTexture=k}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(C)for(let k=0;k<6;k++)he(x.__webglFramebuffer[k],M,k);else M.texture.mipmaps.length>0?he(x.__webglFramebuffer[0],M,0):he(x.__webglFramebuffer,M,0);else if(C){x.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[k]),x.__webglDepthbuffer[k]===void 0)x.__webglDepthbuffer[k]=i.createRenderbuffer(),on(x.__webglDepthbuffer[k],M,!1);else{let O=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,K)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),on(x.__webglDepthbuffer,M,!1);else{let O=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(M,x,C){let k=n.get(M);x!==void 0&&Te(k.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&An(M)}function kn(M){let x=M.texture,C=n.get(M),k=n.get(x);M.addEventListener("dispose",B),I(M);let O=M.textures,K=M.isWebGLCubeRenderTarget===!0,tt=O.length>1;if(tt||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=x.version,o.memory.textures++),K){C.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){C.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)C.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else C.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){C.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)C.__webglFramebuffer[Y]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(tt)for(let Y=0,Z=O.length;Y<Z;Y++){let rt=n.get(O[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&gt(M)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let Y=0;Y<O.length;Y++){let Z=O[Y];C.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[Y]);let rt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),L=w(Z.internalFormat,rt,ot,Z.normalized,Z.colorSpace,M.isXRRenderTarget===!0),et=Ue(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,L,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,C.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),on(C.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),oe(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)Te(C.__webglFramebuffer[Y][Z],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Te(C.__webglFramebuffer[Y],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?_(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let Y=0,Z=O.length;Y<Z;Y++){let rt=O[Y],ot=n.get(rt),L=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(L=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,ot.__webglTexture),oe(L,rt),Te(C.__webglFramebuffer,M,rt,i.COLOR_ATTACHMENT0+Y,L,0),E(rt)&&_(L)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Y=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,k.__webglTexture),oe(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)Te(C.__webglFramebuffer[Z],M,x,i.COLOR_ATTACHMENT0,Y,Z);else Te(C.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,Y,0);E(x)?_(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&An(M)}function q(M){let x=M.textures;for(let C=0,k=x.length;C<k;C++){let O=x[C];if(E(O)&&O.mipmapsAutoUpdate===!0){let K=S(M),tt=n.get(O).__webglTexture;e.bindTexture(K,tt),_(K),e.unbindTexture()}}}let yn=[];function Ne(M){if(M.samples>0){if(gt(M)===!1){let x=M.textures,C=M.width,k=M.height,O=i.COLOR_BUFFER_BIT,K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(M),Y=x.length>1;if(Y)for(let rt=0;rt<x.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[rt]);let ot=n.get(x[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,C,k,0,0,C,k,O,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+rt),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&yn.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<x.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[rt]);let ot=n.get(x[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ue(M){return Math.min(s.maxSamples,M.samples)}function gt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Le(M){let x=o.render.frame;u.get(M)!==x&&(u.set(M,x),M.update())}function N(M,x){let C=M.colorSpace,k=M.format,O=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||C!==mr&&C!==vs&&(de.getTransfer(C)===Ae?(k!==En||O!==Zn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",C)),x}function F(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=nt,this.getTextureUnits=pt,this.setTextureUnits=_t,this.setTexture2D=mt,this.setTexture2DArray=wt,this.setTexture3D=Ut,this.setTextureCube=Mt,this.rebindTextures=je,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=gt,this.dispose=z}function Ty(i,t){function e(n,s=vs){let r,o=de.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===En)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Sa||n===Ea||n===Ta||n===Aa)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Lc||n===Pc||n===Dc||n===Ra||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Ca||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ay=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,v=null,b=typeof XRWebGLBinding<"u",m=new _d,f={},y=e.getContextAttributes(),E=null,_=null,S=[],w=[],g=new At,T=null,I=null,R=new Sn;R.viewport=new me;let D=new Sn;D.viewport=new me;let B=[R,D],U=new gc,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let mt=S[it];return mt===void 0&&(mt=new so,S[it]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(it){let mt=S[it];return mt===void 0&&(mt=new so,S[it]=mt),mt.getGripSpace()},this.getHand=function(it){let mt=S[it];return mt===void 0&&(mt=new so,S[it]=mt),mt.getHandSpace()};function $(it){let mt=w.indexOf(it.inputSource);if(mt===-1)return;let wt=S[mt];wt!==void 0&&(wt.update(it.inputSource,it.frame,c||o),wt.dispatchEvent({type:it.type,data:it.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",H);for(let it=0;it<S.length;it++){let mt=w[it];mt!==null&&(w[it]=null,S[it].disconnect(mt))}P=null,z=null,m.reset();for(let it in f)delete f[it];if(t.setRenderTarget(E),p=null,d=null,h=null,s=null,_=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),I!==null){let it=I.camera;it.fov=I.fov,it.zoom=I.zoom,it.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?Vi:Fi,Ut=y.stencil?yr:ni);let Xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:En,type:Zn,depthTexture:new Ai(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new pn(p.framebufferWidth,p.framebufferHeight,{format:En,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(it){for(let mt=0;mt<it.removed.length;mt++){let wt=it.removed[mt],Ut=w.indexOf(wt);Ut>=0&&(w[Ut]=null,S[Ut].disconnect(wt))}for(let mt=0;mt<it.added.length;mt++){let wt=it.added[mt],Ut=w.indexOf(wt);if(Ut===-1){for(let Xt=0;Xt<S.length;Xt++)if(Xt>=w.length){w.push(wt),Ut=Xt;break}else if(w[Xt]===null){w[Xt]=wt,Ut=Xt;break}if(Ut===-1)break}let Mt=S[Ut];Mt&&Mt.connect(wt)}}function X(it,mt){mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let mt=it.near,wt=it.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),U.near=D.near=R.near=mt,U.far=D.far=R.far=wt,(P!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,z=U.far),U.layers.mask=it.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Ut=it.parent,Mt=U.cameras;X(U,Ut);for(let Xt=0;Xt<Mt.length;Xt++)X(Mt[Xt],Ut);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&it.isPerspectiveCamera&&(I={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,U,Ut)};function nt(it,mt,wt){wt===null?it.matrix.copy(mt.matrixWorld):(it.matrix.copy(wt.matrixWorld),it.matrix.invert(),it.matrix.multiply(mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=tc*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(it){return f[it]};let pt=null;function _t(it,mt){if(u=mt.getViewerPose(c||o),v=mt,u!==null){let wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Ut=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let Ot=0;Ot<wt.length;Ot++){let oe=wt[Ot],Ee=null;if(p!==null)Ee=p.getViewport(oe);else{let Xe=h.getViewSubImage(d,oe);Ee=Xe.viewport,Ot===0&&(t.setRenderTargetTextures(_,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(_))}let se=B[Ot];se===void 0&&(se=new Sn,se.layers.enable(Ot),se.viewport=new me,B[Ot]=se),se.matrix.fromArray(oe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(oe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ot===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(se)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Ot=h.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(Mt&&Mt.includes("camera-access")&&b){t.state.unbindTexture(),h=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let oe=wt[Ot].camera;if(oe){let Ee=f[oe];Ee||(Ee=new ha,f[oe]=Ee);let se=h.getCameraImage(oe);Ee.sourceTexture=se}}}}for(let wt=0;wt<S.length;wt++){let Ut=w[wt],Mt=S[wt];Ut!==null&&Mt!==void 0&&Mt.update(Ut,mt,c||o)}pt&&pt(it,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),v=null}let Ht=new p0;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(it){pt=it},this.dispose=function(){}}},Cy=new Vt,S0=new qt;S0.set(-1,0,0,0,1,0,0,0,1);function Iy(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,od(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,E,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Gn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Gn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),E=y.envMap,_=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(S0),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ly(i,t,e,n){let s={},r={};function o(y,E){let _=E.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,E){let _=s[y.id];_===void 0&&(v(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let S=E.program;n.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,g=_.length;w<g;w++){let T=_[w];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)u(T[I],w,I,S);else u(T,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,_,S){if(d(y,E,_,S)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let T=0;for(let I=0;I<g.length;I++){let R=g[I],D=b(R,!0);h(R,y.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function d(y,E,_,S){let w=y.value,g=E+"_"+_;if(Array.isArray(w)){S[g]===void 0&&(S[g]=[]);let T=S[g],I=!1;for(let R=0;R<w.length;R++)p(w[R],T,R)===!0&&(I=!0);return I}return p(w,S,g)}function p(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{let S=E[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function v(y){let E=y.uniforms,_=0,S=16;for(let g=0,T=E.length;g<T;g++){let I=Array.isArray(E[g])?E[g]:[E[g]];for(let R=0,D=I.length;R<D;R++){let B=I[R],U=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(E[g])||Array.isArray(B.value),z=_;for(let W=0,H=U.length;W<H;W++){let X=U[W],nt=b(X,P),pt=_%S,_t=pt%nt.boundary,Ht=pt+_t;_+=_t,Ht!==0&&S-Ht<nt.storage&&(_+=S-Ht),W===0&&(z=_),_+=nt.storage}let $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((_-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function b(y,E){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Dy(){return Gi===null&&(Gi=new Xn(Py,16,16,$s,cn),Gi.name="DFG_LUT",Gi.minFilter=Ye,Gi.magFilter=Ye,Gi.wrapS=Ni,Gi.wrapT=Ni,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ch=class{constructor(t={}){let{canvas:e=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Zn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let b=p,m=new Set([Sc,wc,Mc]),f=new Set([Zn,ni,go,yr,yc,bc]),y=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,g=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,B=null,U=null,P=null,z=null;this._outputColorSpace=Pn;let $=0,W=0,H=null,X=-1,nt=null,pt=new me,_t=new me,Ht=null,it=new Gt(0),mt=0,wt=e.width,Ut=e.height,Mt=1,Xt=null,Ke=null,Ot=new me(0,0,wt,Ut),oe=new me(0,0,wt,Ut),Ee=!1,se=new Bs,Xe=new sc,Ie=!1,Zt=!1,Te=new Vt,on=new V,he=new me,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function kn(){return H===null?Mt:1}let q=n;function yn(A,G){return e.getContext(A,G)}let Ne,Ue,gt,Le,N,F,M,x,C,k,O,K,tt,Y,Z,rt,ot,L,et,ct,ht,ft,vt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),q===null){let G="webgl2";if(q=yn(G,A),q===null)throw yn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),zt("WebGLRenderer: "+A.message),A}function Ft(){Ne=new W_(q),Ne.init(),ht=new Ty(q,Ne),Ue=new D_(q,Ne,t,ht),gt=new Sy(q,Ne),Ue.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),U=q.createFramebuffer(),P=q.createFramebuffer(),z=q.createFramebuffer(),Le=new Y_(q),N=new hy,F=new Ey(q,Ne,gt,N,Ue,ht,Le),M=new G_(R),x=new Xg(q),ft=new L_(q,x),C=new q_(q,x,Le,ft),k=new Z_(q,C,x,ft,Le),L=new $_(q,Ue,F),Z=new N_(N),O=new cy(R,M,Ne,Ue,ft,Z),K=new Iy(R,N),tt=new dy,Y=new vy(Ne),ot=new I_(R,M,gt,k,v,l),rt=new wy(R,k,Ue),vt=new Ly(q,Le,Ue,gt),et=new P_(q,Ne,Le),ct=new X_(q,Ne,Le),Le.programs=O.programs,R.capabilities=Ue,R.extensions=Ne,R.properties=N,R.renderLists=tt,R.shadowMap=rt,R.state=gt,R.info=Le}b!==Zn&&(I=new K_(b,e.width,e.height,a,s,r));let ut=new yd(R,q);this.xr=ut,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=Ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(A){A===void 0||A===Mt||(Mt=A,this.setSize(wt,Ut,!1))},this.getSize=function(A){return A.set(wt,Ut)},this.setSize=function(A,G,st=!0){if(ut.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Ut=G,e.width=Math.floor(A*Mt),e.height=Math.floor(G*Mt),st===!0&&(e.style.width=A+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(wt*Mt,Ut*Mt).floor()},this.setDrawingBufferSize=function(A,G,st){wt=A,Ut=G,Mt=st,e.width=Math.floor(A*st),e.height=Math.floor(G*st),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(b===Zn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pt)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,G,st,j){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,G,st,j),gt.viewport(pt.copy(Ot).multiplyScalar(kn()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,G,st,j){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,G,st,j),gt.scissor(_t.copy(oe).multiplyScalar(kn()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){gt.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){Xt=A},this.setTransparentSort=function(A){Ke=A},this.getClearColor=function(A){return A.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,st=!0){let j=0;if(A){let Q=!1;if(H!==null){let yt=H.texture.format;Q=m.has(yt)}if(Q){let yt=H.texture.type,It=f.has(yt),bt=ot.getClearColor(),Tt=ot.getClearAlpha(),Bt=bt.r,Wt=bt.g,ue=bt.b;It?(y[0]=Bt,y[1]=Wt,y[2]=ue,y[3]=Tt,q.clearBufferuiv(q.COLOR,0,y)):(E[0]=Bt,E[1]=Wt,E[2]=ue,E[3]=Tt,q.clearBufferiv(q.COLOR,0,E))}else j|=q.COLOR_BUFFER_BIT}G&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),ot.dispose(),tt.dispose(),Y.dispose(),F.dispose(),N.dispose(),M.dispose(),k.dispose(),C.dispose(),ft.dispose(),vt.dispose(),O.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",xf),ut.removeEventListener("sessionend",vf),ar.stop()};function Qt(A){A.preventDefault(),jo("WebGLRenderer: Context Lost."),D=!0}function Dt(){jo("WebGLRenderer: Context Restored."),D=!1;let A=Le.autoReset,G=rt.enabled,st=rt.autoUpdate,j=rt.needsUpdate,Q=rt.type;Ft(),Le.autoReset=A,rt.enabled=G,rt.autoUpdate=st,rt.needsUpdate=j,rt.type=Q}function St(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){let G=A.target;G.removeEventListener("dispose",te),an(G)}function an(A){yi(A),N.remove(A)}function yi(A){let G=N.get(A).programs;G!==void 0&&(G.forEach(function(st){O.releaseProgram(st)}),(A.isShaderMaterial||A.isNodeMaterial)&&O.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,st,j,Q,yt){G===null&&(G=An);let It=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,bt=tg(A,G,st,j,Q);gt.setMaterial(j,It);let Tt=st.index,Bt=1;if(j.wireframe===!0){if(Tt=C.getWireframeAttribute(st),Tt===void 0)return;Bt=2}let Wt=st.drawRange,ue=st.attributes.position,Pt=Wt.start*Bt,ae=(Wt.start+Wt.count)*Bt;yt!==null&&(Pt=Math.max(Pt,yt.start*Bt),ae=Math.min(ae,(yt.start+yt.count)*Bt)),Tt!==null?(Pt=Math.max(Pt,0),ae=Math.min(ae,Tt.count)):ue!=null&&(Pt=Math.max(Pt,0),ae=Math.min(ae,ue.count));let Qe=ae-Pt;if(Qe<0||Qe===1/0)return;ft.setup(Q,j,bt,st,Tt);let Be,Fe=et;if(Tt!==null&&(Be=x.get(Tt),Fe=ct,Fe.setIndex(Be)),Q.isMesh)j.wireframe===!0?(gt.setLineWidth(j.wireframeLinewidth*kn()),Fe.setMode(q.LINES)):Fe.setMode(q.TRIANGLES);else if(Q.isLine){let Rn=j.linewidth;Rn===void 0&&(Rn=1),gt.setLineWidth(Rn*kn()),Q.isLineSegments?Fe.setMode(q.LINES):Q.isLineLoop?Fe.setMode(q.LINE_LOOP):Fe.setMode(q.LINE_STRIP)}else Q.isPoints?Fe.setMode(q.POINTS):Q.isSprite&&Fe.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Rn=Q._multiDrawStarts,Lt=Q._multiDrawCounts,zn=Q._multiDrawCount,Se=Tt?x.get(Tt).bytesPerElement:1,lr=N.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<zn;Cn++)lr.setValue(q,"_gl_DrawID",Cn),Fe.render(Rn[Cn]/Se,Lt[Cn])}else if(Q.isInstancedMesh)Fe.renderInstances(Pt,Qe,Q.count);else if(st.isInstancedBufferGeometry){let Rn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Lt=Math.min(st.instanceCount,Rn);Fe.renderInstances(Pt,Qe,Lt)}else Fe.render(Pt,Qe)};function gf(A,G,st,j){B!==null&&A.isNodeMaterial&&B.setObject(j,A),Ie===!0&&Z.setState(A,st,!1),A.transparent===!0&&A.side===Mn&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,ko(A,G,j),A.side=qs,A.needsUpdate=!0,ko(A,G,j),A.side=Mn):ko(A,G,j)}this.compile=function(A,G,st=null){st===null&&(st=A),B!==null&&B.renderStart(A,G,st),w=Y.get(st),w.init(G),T.push(w),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),A!==st&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Zt=this.localClippingEnabled,Ie=Z.init(this.clippingPlanes,Zt),Ie===!0&&Z.setGlobalState(this.clippingPlanes,G),B!==null&&rt.render(w.state.shadowsArray,st,G);let j=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let yt=Q.material;if(yt)if(Array.isArray(yt))for(let It=0;It<yt.length;It++){let bt=yt[It];gf(bt,st,G,Q),j.add(bt)}else gf(yt,st,G,Q),j.add(yt)}),w=T.pop(),B!==null&&B.renderEnd(),j},this.compileAsync=function(A,G,st=null){let j=this.compile(A,G,st);return new Promise(Q=>{function yt(){if(j.forEach(function(It){let Tt=N.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&j.delete(It)}),j.size===0){Q(A);return}setTimeout(yt,10)}Ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let jh=null;function jm(A){jh&&jh(A)}function xf(){ar.stop()}function vf(){ar.start()}let ar=new p0;ar.setAnimationLoop(jm),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(A){jh=A,ut.setAnimationLoop(A),A===null?ar.stop():ar.start()},ut.addEventListener("sessionstart",xf),ut.addEventListener("sessionend",vf),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(A,G);let st=ut.enabled===!0&&ut.isPresenting===!0,j=I!==null&&(H===null||st)&&I.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,H),w=Y.get(A,T.length),w.init(G),w.state.textureUnits=F.getTextureUnits(),T.push(w),Te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Xe.setFromArrayCamera(G):se.setFromProjectionMatrix(Te,hi,G.reversedDepth),Zt=this.localClippingEnabled,Ie=Z.init(this.clippingPlanes,Zt),S=tt.get(A,g.length),S.init(),g.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&Qh(It,G,-1/0,R.sortObjects)}Qh(A,G,0,R.sortObjects),S.finish(),B!==null&&B.updateLights(w.state.lightsArray),R.sortObjects===!0&&S.sort(Xt,Ke),je=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,je&&ot.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&Z.beginShadows();let Q=w.state.shadowsArray;if(rt.render(Q,A,G),Ie===!0&&Z.endShadows(),(j&&I.hasRenderPass())===!1){let It=S.opaque,bt=S.transmissive;if(w.setupLights(),G.isArrayCamera){let Tt=G.cameras;if(bt.length>0)for(let Bt=0,Wt=Tt.length;Bt<Wt;Bt++){let ue=Tt[Bt];yf(It,bt,A,ue)}je&&ot.render(A);for(let Bt=0,Wt=Tt.length;Bt<Wt;Bt++){let ue=Tt[Bt];_f(S,A,ue,ue.viewport)}}else bt.length>0&&yf(It,bt,A,G),je&&ot.render(A),_f(S,A,G)}H!==null&&W===0&&(F.updateMultisampleRenderTarget(H),F.updateRenderTargetMipmap(H)),j&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),ft.resetDefaultState(),X=-1,nt=null,T.pop(),T.length>0?(w=T[T.length-1],F.setTextureUnits(w.state.textureUnits),Ie===!0&&Z.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,B!==null&&B.renderEnd()};function Qh(A,G,st,j){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let It=G.isArrayCamera?Xe:se;if(!A.frustumCulled||A.intersectsFrustum(It)){j&&he.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let bt=k.update(A),Tt=A.material;Tt.visible&&S.push(A,bt,Tt,st,he.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let It=G.isArrayCamera?Xe:se;if(!A.frustumCulled||A.intersectsFrustum(It)){let bt=k.update(A),Tt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),he.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),he.copy(bt.boundingSphere.center)),he.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Tt)){let Bt=bt.groups;for(let Wt=0,ue=Bt.length;Wt<ue;Wt++){let Pt=Bt[Wt],ae=Tt[Pt.materialIndex];ae&&ae.visible&&S.push(A,bt,ae,st,he.z,Pt,G)}}else Tt.visible&&S.push(A,bt,Tt,st,he.z,null,G)}}}let yt=A.children;for(let It=0,bt=yt.length;It<bt;It++)Qh(yt[It],G,st,j)}function _f(A,G,st,j){let{opaque:Q,transmissive:yt,transparent:It}=A;w.setupLightsView(st),Ie===!0&&Z.setGlobalState(R.clippingPlanes,st),j&&gt.viewport(pt.copy(j)),Q.length>0&&dl(Q,G,st),yt.length>0&&dl(yt,G,st),It.length>0&&dl(It,G,st),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function yf(A,G,st,j){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let Pt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new pn(1,1,{generateMipmaps:!0,type:Pt?cn:Zn,minFilter:xs,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let yt=w.state.transmissionRenderTarget[j.id],It=j.viewport||pt;yt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let bt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(it),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),je&&ot.render(st);let Wt=R.toneMapping;R.toneMapping=Hi;let ue=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),Ie===!0&&Z.setGlobalState(R.clippingPlanes,j),dl(A,st,j),F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ae=0,Qe=G.length;ae<Qe;ae++){let Be=G[ae],{object:Fe,geometry:Rn,material:Lt,group:zn}=Be;if(Lt.side===Mn&&Fe.layers.test(j.layers)){let Se=Lt.side;Lt.side=Gn,Lt.needsUpdate=!0,bf(Fe,st,j,Rn,Lt,zn),Lt.side=Se,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt))}R.setRenderTarget(bt,Tt,Bt),R.setClearColor(it,mt),ue!==void 0&&(j.viewport=ue),R.toneMapping=Wt}function dl(A,G,st){let j=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,yt=A.length;Q<yt;Q++){let It=A[Q],{object:bt,geometry:Tt,group:Bt}=It,Wt=It.material;Wt.allowOverride===!0&&j!==null&&(Wt=j),bt.layers.test(st.layers)&&bf(bt,G,st,Tt,Wt,Bt)}}function bf(A,G,st,j,Q,yt){B!==null&&Q.isNodeMaterial&&B.setObject(A,Q),A.onBeforeRender(R,G,st,j,Q,yt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(R,G,st,j,A,yt),Q.transparent===!0&&Q.side===Mn&&Q.forceSinglePass===!1?(Q.side=Gn,Q.needsUpdate=!0,R.renderBufferDirect(st,G,j,Q,A,yt),Q.side=qs,Q.needsUpdate=!0,R.renderBufferDirect(st,G,j,Q,A,yt),Q.side=Mn):R.renderBufferDirect(st,G,j,Q,A,yt),A.onAfterRender(R,G,st,j,Q,yt)}function Mf(A){let G=0;for(let st of A)st.texture!==null&&G++;return G}function ko(A,G,st){G.isScene!==!0&&(G=An);let j=N.get(A),Q=w.state.lights,yt=w.state.shadowsArray,It=Q.state.version,bt=O.getParameters(A,Q.state,yt,G,st,w.state.lightProbeGridArray),Tt=O.getProgramCacheKey(bt),Bt=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let Wt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=M.get(A.envMap||j.environment,Wt),j.envMapRotation=j.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",te),Bt=new Map,j.programs=Bt,j.programVariants=new Map);let ue=Bt.get(Tt);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===It)return Sf(A,bt),ue}else bt.uniforms=O.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,st,bt),A.onBeforeCompile(bt,R),ue=O.acquireProgram(bt,Tt),Bt.set(Tt,ue),j.uniforms=bt.uniforms;let Pt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pt.clippingPlanes=Z.uniform),Sf(A,bt),j.needsLights=ng(A),j.lightsStateVersion=It,j.needsLights&&(Pt.ambientLightColor.value=Q.state.ambient,Pt.sunLights.value=Q.state.sun,Pt.sunLightShadows.value=Q.state.sunShadow,Pt.directionalLights.value=Q.state.directional,Pt.directionalLightShadows.value=Q.state.directionalShadow,Pt.spotLights.value=Q.state.spot,Pt.spotLightShadows.value=Q.state.spotShadow,Pt.rectAreaLights.value=Q.state.rectArea,Pt.ltc_1.value=Q.state.rectAreaLTC1,Pt.ltc_2.value=Q.state.rectAreaLTC2,Pt.pointLights.value=Q.state.point,Pt.pointLightShadows.value=Q.state.pointShadow,Pt.hemisphereLights.value=Q.state.hemi,Pt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Pt.sunShadowCascade.value=Q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Q.state.spotLightMatrix,Pt.spotLightMap.value=Q.state.spotLightMap,Pt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Mf(w.state.lightProbeGridArray),j.currentProgram=ue,j.uniformsList=null,ue}function Qm(A,G,st,j,Q){let yt=N.get(A),It=yt.currentProgram.id+","+j+","+Q,bt=yt.programVariants.get(It);return bt===void 0?(bt=ko(A,G,st),yt.programVariants.set(It,bt)):(yt.currentProgram=bt,yt.uniformsList=null,yt.outputColorSpace=j,yt.toneMapping=Q),bt}function wf(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=vo.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Sf(A,G){let st=N.get(A);st.outputColorSpace=G.outputColorSpace,st.batching=G.batching,st.batchingColor=G.batchingColor,st.instancing=G.instancing,st.instancingColor=G.instancingColor,st.instancingMorph=G.instancingMorph,st.skinning=G.skinning,st.morphTargets=G.morphTargets,st.morphNormals=G.morphNormals,st.morphColors=G.morphColors,st.morphTargetsCount=G.morphTargetsCount,st.numClippingPlanes=G.numClippingPlanes,st.numIntersection=G.numClipIntersection,st.vertexAlphas=G.vertexAlphas,st.vertexTangents=G.vertexTangents,st.toneMapping=G.toneMapping}function tg(A,G,st,j,Q){G.isScene!==!0&&(G=An),F.resetTextureUnits();let yt=G.fog,It=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,bt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:de.workingColorSpace,Tt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Bt=M.get(j.envMap||It,Tt),Wt=j.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ue=!!st.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Pt=!!st.morphAttributes.position,ae=!!st.morphAttributes.normal,Qe=!!st.morphAttributes.color,Be=Hi;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Fe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Rn=Fe!==void 0?Fe.length:0,Lt=N.get(j),zn=w.state.lights;if(Ie===!0&&(Zt===!0||A!==nt)){let Ge=A===nt&&j.id===X;Z.setState(j,A,Ge)}let Se=!1,lr=!1;j.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==zn.state.version||Q.isBatchedMesh&&Lt.batching===!1||!Q.isBatchedMesh&&Lt.batching===!0||Q.isBatchedMesh&&Lt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Lt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Lt.instancing===!1||!Q.isInstancedMesh&&Lt.instancing===!0||Q.isSkinnedMesh&&Lt.skinning===!1||!Q.isSkinnedMesh&&Lt.skinning===!0||Q.isInstancedMesh&&Lt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Lt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Lt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Lt.instancingMorph===!1&&Q.morphTexture!==null||Lt.envMap!==Bt||j.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==Wt||Lt.vertexTangents!==ue||Lt.morphTargets!==Pt||Lt.morphNormals!==ae||Lt.morphColors!==Qe||Lt.morphTargetsCount!==Rn||Lt.numLightProbeGrids!==Mf(w.state.lightProbeGridArray)?Se=!0:(Lt.outputColorSpace!==bt||Lt.toneMapping!==Be)&&(lr=!0):(Se=!0,Lt.__version=j.version);let Cn=Lt.currentProgram;(Se===!0||lr===!0)&&(Cn=lr===!0?Qm(j,G,Q,bt,Be):ko(j,G,Q),B&&j.isNodeMaterial&&B.onUpdateProgram(j,Cn,Lt));let fl=!1,Ps=!1,cr=!1,xe=Cn.getUniforms(),bn=Lt.uniforms;if(gt.useProgram(Cn.program)&&(fl=!0,Ps=!0,cr=!0),j.id!==X&&(X=j.id,Ps=!0),fl||nt!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(q,"projectionMatrix",A.projectionMatrix),xe.setValue(q,"viewMatrix",A.matrixWorldInverse);let dn=xe.map.cameraPosition;dn!==void 0&&dn.setValue(q,on.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&xe.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&xe.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,Ps=!0,cr=!0)}if(Lt.needsLights&&(zn.state.sunShadowMap.length>0&&xe.setValue(q,"sunShadowMap",zn.state.sunShadowMap,F),zn.state.directionalShadowMap.length>0&&xe.setValue(q,"directionalShadowMap",zn.state.directionalShadowMap,F),zn.state.spotShadowMap.length>0&&xe.setValue(q,"spotShadowMap",zn.state.spotShadowMap,F),zn.state.pointShadowMap.length>0&&xe.setValue(q,"pointShadowMap",zn.state.pointShadowMap,F)),Q.isSkinnedMesh){xe.setOptional(q,Q,"bindMatrix"),xe.setOptional(q,Q,"bindMatrixInverse");let Ge=Q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),xe.setValue(q,"boneTexture",Ge.boneTexture,F))}Q.isBatchedMesh&&(xe.setOptional(q,Q,"batchingTexture"),xe.setValue(q,"batchingTexture",Q._matricesTexture,F),xe.setOptional(q,Q,"batchingIdTexture"),xe.setValue(q,"batchingIdTexture",Q._indirectTexture,F),xe.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xe.setValue(q,"batchingColorTexture",Q._colorsTexture,F));let bi=st.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&L.update(Q,st,Cn),(Ps||Lt.receiveShadow!==Q.receiveShadow)&&(Lt.receiveShadow=Q.receiveShadow,xe.setValue(q,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(bn.envMapIntensity.value=G.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=Dy()),Ps){if(xe.setValue(q,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&eg(bn,cr),yt&&j.fog===!0&&K.refreshFogUniforms(bn,yt),K.refreshMaterialUniforms(bn,j,Mt,Ut,w.state.transmissionRenderTarget[A.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ge=_,dn=0;for(let Li of w.state.lightProbeGridArray)Li.texture!==null&&(Ge.textures[dn]=Li.texture,Ge.min[dn]=Li.boundingBox.min,Ge.max[dn]=Li.boundingBox.max,Ge.resolution[dn]=Li.resolution,Ge.intensity[dn]=Li.intensity,dn++);for(let Li in Ge)Ge[Li].length=dn;bn.probesSH.value=Ge.textures,bn.probesMin.value=Ge.min,bn.probesMax.value=Ge.max,bn.probesResolution.value=Ge.resolution,bn.probesIntensity.value=Ge.intensity}vo.upload(q,wf(Lt),bn,F)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vo.upload(q,wf(Lt),bn,F),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&xe.setValue(q,"center",Q.center),xe.setValue(q,"modelViewMatrix",Q.modelViewMatrix),xe.setValue(q,"normalMatrix",Q.normalMatrix),xe.setValue(q,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let dn=0,Li=Ge.length;dn<Li;dn++){let Tf=Ge[dn];vt.update(Tf,Cn),vt.bind(Tf,Cn)}}return Cn}function eg(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ng(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,G,st){let j=N.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),N.get(A.texture).__webglTexture=G,N.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:st,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let st=N.get(A);st.__webglFramebuffer=G,st.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,st=0){H=A,$=G,W=st;let j=null,Q=!1,yt=!1;if(A){let bt=N.get(A);if(bt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(q.FRAMEBUFFER,bt.__webglFramebuffer),pt.copy(A.viewport),_t.copy(A.scissor),Ht=A.scissorTest,gt.viewport(pt),gt.scissor(_t),gt.setScissorTest(Ht),X=-1;return}else if(bt.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(bt.__hasExternalTextures)F.rebindTextures(A,N.get(A.texture).__webglTexture,N.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Wt=A.depthTexture;if(bt.__boundDepthTexture!==Wt){if(Wt!==null&&N.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Bt=N.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?j=Bt[G][st]:j=Bt[G],Q=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?j=N.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?j=Bt[st]:j=Bt,pt.copy(A.viewport),_t.copy(A.scissor),Ht=A.scissorTest}else pt.copy(Ot).multiplyScalar(Mt).round(),_t.copy(oe).multiplyScalar(Mt).round(),Ht=Ee;if(st!==0&&(j=U),gt.bindFramebuffer(q.FRAMEBUFFER,j)&&gt.drawBuffers(A,j),gt.viewport(pt),gt.scissor(_t),gt.setScissorTest(Ht),Q){let bt=N.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+G,bt.__webglTexture,st)}else if(yt){let bt=G;for(let Tt=0;Tt<A.textures.length;Tt++){let Bt=N.get(A.textures[Tt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,st,bt)}}else if(A!==null&&st!==0){let bt=N.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,bt.__webglTexture,st)}X=-1};function Ef(A){let G=N.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Ue.textureFormatReadable(A.format),G.__typeReadable=Ue.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,st,j,Q,yt,It,bt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=gt.getBoundFramebuffer(q.READ_FRAMEBUFFER);gt.bindFramebuffer(q.READ_FRAMEBUFFER,Tt);try{let Wt=A.textures[bt],ue=Wt.format,Pt=Wt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+bt);let ae=Ef(Wt);if(ae.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-j&&st>=0&&st<=A.height-Q&&q.readPixels(G,st,j,Q,ht.convert(ue),ht.convert(Pt),yt)}finally{gt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,G,st,j,Q,yt,It,bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(G>=0&&G<=A.width-j&&st>=0&&st<=A.height-Q){let Bt=gt.getBoundFramebuffer(q.READ_FRAMEBUFFER);gt.bindFramebuffer(q.READ_FRAMEBUFFER,Tt);let Wt=A.textures[bt],ue=Wt.format,Pt=Wt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+bt);let ae=Ef(Wt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Qe),q.bufferData(q.PIXEL_PACK_BUFFER,yt.byteLength,q.STREAM_READ),q.readPixels(G,st,j,Q,ht.convert(ue),ht.convert(Pt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt);let Be=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await kp(q,Be,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Qe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,yt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Qe),q.deleteSync(Be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,st=0){let j=Math.pow(2,-st),Q=Math.floor(A.image.width*j),yt=Math.floor(A.image.height*j),It=G!==null?G.x:0,bt=G!==null?G.y:0;F.setTexture2D(A,0),gt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,st,0,0,It,bt,Q,yt),gt.unbindTexture()},this.copyTextureToTexture=function(A,G,st=null,j=null,Q=0,yt=0){let It,bt,Tt,Bt,Wt,ue,Pt,ae,Qe,Be=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(st!==null)It=st.max.x-st.min.x,bt=st.max.y-st.min.y,Tt=st.isBox3?st.max.z-st.min.z:1,Bt=st.min.x,Wt=st.min.y,ue=st.isBox3?st.min.z:0;else{let xe=Math.pow(2,-Q);It=Math.floor(A.width*xe),bt=Math.floor(A.height*xe),A.isDataArrayTexture?Tt=Be.depth:A.isData3DTexture?Tt=Math.floor(Be.depth*xe):Tt=1,Bt=0,Wt=0,ue=0}j!==null?(Pt=j.x,ae=j.y,Qe=j.z):(Pt=0,ae=0,Qe=0);let Fe=ht.convert(G.format),Rn=ht.convert(G.type),Lt;G.isData3DTexture?(F.setTexture3D(G,0),Lt=q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(F.setTexture2DArray(G,0),Lt=q.TEXTURE_2D_ARRAY):(F.setTexture2D(G,0),Lt=q.TEXTURE_2D),gt.activeTexture(q.TEXTURE0),gt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(q.UNPACK_ALIGNMENT,G.unpackAlignment);let zn=gt.getParameter(q.UNPACK_ROW_LENGTH),Se=gt.getParameter(q.UNPACK_IMAGE_HEIGHT),lr=gt.getParameter(q.UNPACK_SKIP_PIXELS),Cn=gt.getParameter(q.UNPACK_SKIP_ROWS),fl=gt.getParameter(q.UNPACK_SKIP_IMAGES);gt.pixelStorei(q.UNPACK_ROW_LENGTH,Be.width),gt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Be.height),gt.pixelStorei(q.UNPACK_SKIP_PIXELS,Bt),gt.pixelStorei(q.UNPACK_SKIP_ROWS,Wt),gt.pixelStorei(q.UNPACK_SKIP_IMAGES,ue);let Ps=A.isDataArrayTexture||A.isData3DTexture,cr=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let xe=N.get(A),bn=N.get(G),bi=N.get(xe.__renderTarget),Ge=N.get(bn.__renderTarget);gt.bindFramebuffer(q.READ_FRAMEBUFFER,bi.__webglFramebuffer),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let dn=0;dn<Tt;dn++)Ps&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,N.get(A).__webglTexture,Q,ue+dn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,N.get(G).__webglTexture,yt,Qe+dn)),q.blitFramebuffer(Bt,Wt,Bt+It,Wt+bt,Pt,ae,Pt+It,ae+bt,q.DEPTH_BUFFER_BIT,q.NEAREST);gt.bindFramebuffer(q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||N.has(A)){let xe=N.get(A),bn=N.get(G);gt.bindFramebuffer(q.READ_FRAMEBUFFER,P),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let bi=0;bi<Tt;bi++)Ps?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xe.__webglTexture,Q,ue+bi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xe.__webglTexture,Q),cr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,bn.__webglTexture,yt,Qe+bi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,bn.__webglTexture,yt),Q!==0?q.blitFramebuffer(Bt,Wt,Bt+It,Wt+bt,Pt,ae,Pt+It,ae+bt,q.COLOR_BUFFER_BIT,q.NEAREST):cr?q.copyTexSubImage3D(Lt,yt,Pt,ae,Qe+bi,Bt,Wt,It,bt):q.copyTexSubImage2D(Lt,yt,Pt,ae,Bt,Wt,It,bt);gt.bindFramebuffer(q.READ_FRAMEBUFFER,null),gt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else cr?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Lt,yt,Pt,ae,Qe,It,bt,Tt,Fe,Rn,Be.data):G.isCompressedArrayTexture?q.compressedTexSubImage3D(Lt,yt,Pt,ae,Qe,Be.width,Be.height,Tt,Fe,Be.data):q.texSubImage3D(Lt,yt,Pt,ae,Qe,It,bt,Tt,Fe,Rn,Be):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,yt,Pt,ae,It,bt,Fe,Rn,Be.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,yt,Pt,ae,Be.width,Be.height,Fe,Be.data):q.texSubImage2D(q.TEXTURE_2D,yt,Pt,ae,It,bt,Fe,Rn,Be);gt.pixelStorei(q.UNPACK_ROW_LENGTH,zn),gt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Se),gt.pixelStorei(q.UNPACK_SKIP_PIXELS,lr),gt.pixelStorei(q.UNPACK_SKIP_ROWS,Cn),gt.pixelStorei(q.UNPACK_SKIP_IMAGES,fl),yt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&q.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(A){N.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){$=0,W=0,H=null,gt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var ze=matchMedia("(prefers-reduced-motion: reduce)").matches,fe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ee=(i,t,e)=>i+(t-i)*e,tn=i=>(i=fe(i))*i*(3-2*i),Fn=i=>(i=fe(i))*i*i*(i*(i*6-15)+10);var Je=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),bd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Ny(){bd>=3||(location.replace(`#gently-${bd+1}`),location.reload())}function E0({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**bd),o=[],a=!1,l,c=[],u=0,h,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(y,E=()=>{}){return new Promise(_=>o.push({t:0,seconds:y,fn:E,done:_}))},wait:y=>d.during(y),until(y,E=1/0){return new Promise(_=>o.push({t:0,seconds:E,test:y,done:_}))},async run(y,E=1/30){for(let _=0;_<y;_+=E){b(E);for(let S=0;S<4;S++)await null}t(E)},sharpen(y=2){a=!0,r=y,p()},async start(y){p(),addEventListener("resize",p),addEventListener("webglcontextlost",Ny,{capture:!0});for(let E of["pointerdown","pointermove","keydown","wheel"])addEventListener(E,_=>(E!=="pointermove"||_.buttons||_.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});y&&await v(y),requestAnimationFrame(f)}};function p(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}async function v(y){let{render:E,debug:_}=y;_.checkShaderErrors=!1,y.render=(w,g)=>y.compile(w,g);try{t(0)}finally{y.render=E,y.setRenderTarget(null)}let S=performance.now()+6e3;for(;performance.now()<S&&!y.info.programs.every(w=>w.isReady());)await new Promise(w=>setTimeout(w,30))}function b(y){d.time+=y,d.idle+=y;let E=o;o=[];for(let _ of E){if(_.t+=y,_.test){let S=!!_.test();S||_.t>=_.seconds?_.done(S):o.push(_);continue}_.fn(_.seconds>0?fe(_.t/_.seconds):1,_.t),_.t>=_.seconds?_.done():o.push(_)}i(y,d.time)}function m(y){if(a||y>.4||(u+=y,c.push(y)<30&&(c.length<9||u<.8)))return;let E=c.sort((_,S)=>_-S)[c.length>>1];c=[],u=0,h&&E>h.usual*.9?(h.isAgain||r<=s?(r=h.ratio,a=!0):(h.isAgain=!0,r=Math.max(s,r*.65)),p()):E>.026&&r>s?(h={ratio:r,usual:E},r=Math.max(s,r*fe(Math.sqrt(.018/E),.5,.85)),p()):h=void 0}function f(y){let E=l===void 0?0:(y-l)/1e3;l=y,E>0&&m(E);let _=Math.ceil(Math.min(.4,E)/.05)||1;for(let S=0;S<_;S++)b(Math.min(.4,E)/_);t(Math.min(.05,E)),requestAnimationFrame(f)}return d}var Ua=Object.assign(document.createElement("div"),{id:"together-night"}),dh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Ua,dh);var Xi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Md=document.querySelector("#together-wait");function Uy(){let i=Md;Md=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var _s={...Xi(),light:0,turn:0};function Js(i){_s={..._s,...i},dh.style.transform=`translate(${_s.x}px, ${_s.y}px) rotate(${_s.turn}rad) scale(${Math.max(1e-4,_s.size/86)})`,dh.style.opacity=_s.light,dh.style.visibility=_s.light>.003?"visible":"hidden",Md&&_s.light>.97&&Uy()}Js({});var T0=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:ee(i.x,t.x,e)+s*(t.y-i.y)*.35,y:ee(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function A0(i,{to:t=Xi,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>Js({...Xi(),light:a,turn:0,size:Xi().size*ee(.86,1,Fn(a))})),await i.during(e,a=>Js({...Xi(),light:1,size:Xi().size*(1+Math.sin(a*Math.PI)*(ze?0:.05))})),await i.during(ze?.9:n,a=>{let l=Fn(a);Js({...T0(Xi(),o(),ze?a<.5?0:1:l,s),light:ze?Math.abs(a*2-1):1,turn:ze?0:l*Math.PI*.5}),Ua.style.opacity=1-Fn(fe((a-.25)/.75))}),Ua.style.opacity=0,r||await i.during(.5,a=>Js({...o(),light:1-a}))}async function R0(i,{from:t=Xi,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>Js({...s,light:Fn(r),turn:0})),await i.during(ze?1:e,r=>{let o=Fn(r);Js({...T0(s,Xi(),ze?r<.5?0:1:o,n),light:ze?Math.abs(r*2-1):1,turn:ze?0:o*Math.PI*.5}),Ua.style.opacity=Fn(fe(r/.8))}),Js({...Xi(),light:1,turn:0}),Ua.style.opacity=1}function C0(i,t,e,n){let s=new Map,r,o=0,a=(h,d)=>{let p=`voice/${h}/${d}.mp3`;return s.has(p)||s.set(p,(async()=>{let v=await fetch(p);if(!v.ok)throw new Error(`${p} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await v.arrayBuffer())})().catch(v=>console.warn(v.message))),s.get(p)},l=()=>{r?.stop(),r=void 0};async function c(h){let d=++o;l();let p=await a(e.language,h);if(d!==o||!p||!t.isAwake)return;let{audio:v,out:b,gain:m}=t.inside;r=new AudioBufferSourceNode(v,{buffer:p}),r.connect(m(.55,b)),r.start(),t.duck(p.duration)}let u=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(u),document.getElementById("together-line").classList.add("told"),{ready:(...h)=>h.forEach(d=>{a(e.language,d)}),async tell(h,{at:d,rest:p=.25,fill:v,isShown:b=!0}={}){let m=n[e.language]?.[h];if(!m)throw new Error(`Nobody has spoken the line ${h}`);c(h),await(b?e.say(h,{seconds:m+p,at:d,fill:v}):i.wait(m+p))},steps(h,d){u.hidden=!1,u.replaceChildren(...h.map((p,v)=>{let b=Object.assign(document.createElement("li"),{textContent:e.of(p)});return v+1===d?b.setAttribute("aria-current","step"):v+1<d&&(b.className="done"),b})),requestAnimationFrame(()=>u.classList.add("shown"))},noSteps(){u.classList.remove("shown")},stop(){o++,l(),t.duck()}}}var I0={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Mr=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function L0(i,t,e,n=()=>{}){let s=Mr("p","together-line");s.setAttribute("aria-live","polite");let r=Mr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...I0.en,...e.en},l,c=0,u=!0,h=()=>{r.setAttribute("aria-label",u?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(u))},d=setInterval(()=>{!t.isAwake&&u&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),u=t.toggle(),h()};function p(b){let[m]=b.map(f=>f.slice(0,2).toLowerCase()).filter(f=>e[f]);o=m??"en",a={...I0[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](v.fill):a[l]),h(),n(o,a)}let v={fill:{},get language(){return o},of:b=>a[b],async say(b,{seconds:m,at:f="low",fill:y={}}={}){let E=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),E!==c))return;if(!(b in a))throw new Error(`No line is called ${b}`);l=b,v.fill=y;let _=typeof a[b]=="function"?a[b](y):a[b];s.dataset.at=f,s.textContent=_,s.classList.add("shown");let S=m??Math.max(3.2,1.6+_.length*.062);S!==1/0&&(await i.wait(S),E===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:b,again:m=()=>location.reload()}={}){v.hush(),t.rest?.(),await R0(i,{from:b});let f=Mr("div","together-end"),y=Mr("button","together-ask",{type:"button",textContent:a.truth}),E=Mr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),_=Mr("dialog","together-truth"),S=Mr("button","together-back",{type:"button",textContent:a.back}),w=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});_.append(w,...a.truth_.map(T=>Object.assign(document.createElement("p"),{textContent:T})),S),_.setAttribute("aria-label",a.truth),f.append(y,E),document.body.append(f,_),requestAnimationFrame(()=>f.classList.add("shown"));let g=!0;y.onclick=()=>{g=!1,_.showModal(),w.focus({preventScroll:!0}),_.scrollTop=0},S.onclick=()=>_.close(),_.oncancel=T=>T.stopPropagation(),_.addEventListener("keydown",T=>T.key==="Escape"&&(T.preventDefault(),_.close())),_.onclose=()=>g=!0,E.onclick=m,await i.wait(6.5),await i.until(()=>g),v.isOver=!0,globalThis.ascent?.finished().catch(T=>console.warn(T.message)),E.hidden=!1}};for(let b of Object.values(e))b.truth_??=b.truth,delete b.truth;return globalThis.ascent?ascent.onLanguages(p):p(navigator.languages),v}var ph=[62,69,71,66],Fy=[67,69,64,62],gh=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],Oy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ys=i=>440*2**((i-69)/12),By=1.8,[Sd,ky]=[1.15,.72],Ct,Oa,D0,mh,ka,za,wr,Ba=!1,N0=[],pi={chord:"alone",loud:0,open:500},wd=new Map,He=(i,t)=>{let e=new GainNode(Ct,{gain:i});return t&&e.connect(t),e};function zy(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(Ct,{curve:t});return e.connect(i),He(.5,e)}function Hy(){Ct=new AudioContext({latencyHint:"interactive"}),Oa=He(Ba?0:1,zy(Ct.destination));let i=new DynamicsCompressorNode(Ct,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(Oa),D0=He(By,i),mh=He(Sd,Oa);let t=new DynamicsCompressorNode(Ct,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});t.connect(mh),ka=He(1,t);let e=Math.floor(Ct.sampleRate*4.6),n=Ct.createBuffer(2,e,Ct.sampleRate);wr=Ct.createBuffer(1,Ct.sampleRate*3,Ct.sampleRate);let s=wr.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let l=n.getChannelData(a),c=0;for(let u=0;u<e;u++){let h=u/Ct.sampleRate;h<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-h*1.5)),l[u]=c*Math.exp(-h*1.35)*(1-u/e))}}let r=new ConvolverNode(Ct,{buffer:n});za=He(1,r),r.connect(He(.9,t));for(let a=0;a<7;a++){let l=He(0,ka);l.connect(He(.6,za));let c=new BiquadFilterNode(Ct,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let u=[-6,5].map((h,d)=>{let p=new OscillatorNode(Ct,{type:d?"triangle":"sawtooth",frequency:110,detune:h});return p.connect(He(d?.9:.42,c)),p.start(),p});N0.push({loud:l,filter:c,tones:u})}let o=new AudioBufferSourceNode(Ct,{buffer:wr,loop:!0});o.connect(new BiquadFilterNode(Ct,{type:"lowpass",frequency:650,Q:.2})).connect(He(.14,Oa)),o.start(),fh(.05)}function fh(i){if(!Ct)return;let t=Array.isArray(pi.chord)?pi.chord:Oy[pi.chord];N0.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:pi.loud*.055/(1+n*.28),Ct.currentTime,i),e.filter.frequency.setTargetAtTime(pi.open,Ct.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(ys(s),Ct.currentTime,.35)})}function Vy(i,t){let e=`${i}:${t}`;if(wd.has(e))return wd.get(e);let n=Ct.sampleRate,s=Math.round(n/ys(i)),r=Ct.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-t);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return wd.set(e,r),r}var P0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Gy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Wy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Fa(i,t,e,n){let s=He(t),r=new StereoPannerNode(Ct,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(ka),r.connect(He(n,za)),s}var Nt={wake(){Ct||Hy(),Ct.state!=="running"&&!document.hidden&&Ct.resume()},get isAwake(){return!!Ct&&Ct.state==="running"},get inside(){return Ct?{audio:Ct,out:D0,dry:ka,hall:za,noise:wr,gain:He}:void 0},toggle(){return Ba=!Ba,Oa?.gain.setTargetAtTime(Ba?0:1,Ct.currentTime,.08),!Ba},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){pi={chord:i,loud:t,open:e},fh(n)},duck(i=0){if(!mh)return;let{gain:t}=mh;t.cancelAndHoldAtTime?.(Ct.currentTime)??t.cancelScheduledValues(Ct.currentTime),i>0&&t.setTargetAtTime(Sd*ky,Ct.currentTime,.3),t.setTargetAtTime(Sd,Ct.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){pi={...pi,loud:pi.loud*.45},fh(i)},rest(){pi={...pi,loud:pi.loud*.35},fh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Ct||Ct.state!=="running")return;let l=Ct.currentTime+s;if(i in P0){let{partials:c,attack:u}=P0[i],h=Fa(l,e,n,o);for(let[d,p,v]of c){let b=ys(t)*d;if(b>15e3)continue;let m=new OscillatorNode(Ct,{frequency:b}),f=He(0,h),y=v*Math.min(1.4,(440/ys(t))**.35);f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(p,l+u),f.gain.exponentialRampToValueAtTime(1e-4,l+u+y),m.connect(f),m.start(l),m.stop(l+u+y+.05)}}else if(i==="pluck"||i==="paper"){let c=Fa(l,e*1.5,n,o),u=new AudioBufferSourceNode(Ct,{buffer:Vy(t,i==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=i==="voice",{waves:u,cut:h,attack:d,shake:p,air:v}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Gy[i],b=Fa(l,e*(c?1.4:1),n,o),m=He(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+d),m.gain.setValueAtTime(1,l+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let f=new BiquadFilterNode(Ct,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[E,_,S]of Wy[a])f.connect(new BiquadFilterNode(Ct,{type:"bandpass",frequency:E,Q:S})).connect(He(_,m));else f.connect(m);m.connect(b);let y=l+r+1.4;for(let[E,_,S]of u){let w=new OscillatorNode(Ct,{type:E,frequency:ys(t)*_});if(w.connect(He(S,f)),p){let g=new OscillatorNode(Ct,{frequency:p}),T=He(0,w.detune);T.gain.setValueAtTime(0,l),T.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),g.connect(T),g.start(l),g.stop(y)}w.start(l),w.stop(y)}if(v){let E=new AudioBufferSourceNode(Ct,{buffer:wr,loop:!0});E.connect(new BiquadFilterNode(Ct,{type:"bandpass",frequency:ys(t)*2,Q:4})).connect(He(v,m)),E.start(l),E.stop(y)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...ph,...Fy]:ph,c=l.map((u,h)=>h*t+(h>=4?t*.5:0));return l.forEach((u,h)=>Nt.note(i,u+s,{loud:e,pan:o,wet:a,late:r+c[h],long:h%4===3?t*2.2:t*1.05})),r+c.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Ct||Ct.state!=="running")return;let u=Ct.currentTime+r,h=He(0,Fa(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(n,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+e);let d=new BiquadFilterNode(Ct,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(t,u+a+e);let p=new AudioBufferSourceNode(Ct,{buffer:wr,loop:!0});p.connect(d).connect(h),p.start(u,Math.random()*2),p.stop(u+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!Ct||Ct.state!=="running")return;let s=Ct.currentTime+n,r=He(0,Fa(s,ze?t*.5:t,0,.3)),o=new OscillatorNode(Ct,{frequency:ys(i)*2.4});o.frequency.setValueAtTime(ys(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(ys(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},l,c=()=>{if(l||!Ct)return;let u=new StereoPannerNode(Ct,{pan:o});u.connect(ka),u.connect(He(r,za));let h=He(0,u),d=new BiquadFilterNode(Ct,{type:n,frequency:i,Q:e}),p=new AudioBufferSourceNode(Ct,{buffer:wr,loop:!0});if(p.connect(d).connect(h),p.start(0,Math.random()*2),s){let v=new OscillatorNode(Ct,{frequency:s}),b=He(1,u);h.disconnect(),h.connect(b),v.connect(He(.45,b.gain)),v.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Ct.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,Ct.currentTime,h),l.side.pan.setTargetAtTime(a.pan,Ct.currentTime,h))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Nt.wake(),{capture:!0});Nt.wake();document.addEventListener("visibilitychange",()=>Ct&&void(document.hidden?Ct.suspend():Ct.resume()));var qy=Nt.bed({frequency:2400,loud:0,q:.3,breath:.09,wet:.1}),Xy=Nt.bed({frequency:210,loud:0,q:.7,breath:.06,wet:.3}),Yy=Nt.bed({frequency:420,loud:0,q:.4,breath:.13,wet:.2}),en=i=>fe(i*2-1,-.9,.9),U0=0,F0=-1,be={weather(i,t,e=.12){let n=fe(Math.abs(i))**.5,s=Math.round(n*40)+Math.round(t*40)*100+(Nt.isAwake?1e6:0);s!==F0&&(F0=s,qy.set({frequency:ee(190,2900,n),loud:t*ee(.1,.075,n)},e),Xy.set({loud:.05+.07*t,frequency:ee(90,230,n)},e),Yy.set({loud:.035+.02*n,frequency:ee(120,460,n)},e))},step(i,t,e){e-U0<.045||(U0=e,Nt.note("grain",gh[gh.length-1-Math.round(fe(t)*11)],{loud:.05+Math.random()*.05,pan:en(i),wet:.7}),Nt.air({from:5200-t*2600,to:2400,seconds:.03,loud:.05,pan:en(i),q:3,attack:.002}))},thunder(i,t=0,e=1){ze&&(i*=.5),e>.5&&(Nt.air({from:2600,to:240,seconds:.55,loud:.5*i,late:t,q:.4,attack:.004,wet:.7}),Nt.air({from:900,to:130,seconds:.9,loud:.45*i,late:t+.09,q:.5,attack:.01,wet:.7}),Nt.thump({note:26,loud:.9*i,seconds:2.2,late:t}),Nt.thump({note:31,loud:.5*i,seconds:1.4,late:t+.31}));for(let n=0,s=t+.05;n<11;n++,s+=.22+Math.random()*.4)Nt.air({from:60+Math.random()*120,to:42,seconds:.7+Math.random()*1.4,loud:i*1.3*.86**n*(.5+Math.random()*.6),late:s,q:.6,type:"lowpass",attack:.09,wet:.5,pan:Math.random()*1.2-.6})},rise(i=1.4,t=.16){Nt.air({from:160,to:5200,seconds:i,loud:t,attack:i*.7,q:1.4,wet:.6})},rewind(){Nt.air({from:4200,to:180,seconds:1.3,loud:.13,attack:.5,q:2.2,wet:.6}),[81,78,74,69,66].forEach((i,t)=>Nt.note("glass",i,{loud:.05,late:t*.16,wet:.9}))},hop(i,t){Nt.note("pluck",[62,64,66,69,71,74,76,78,81][i%9],{loud:.13,pan:en(t),wet:.6}),Nt.note("wood",50+i%3*2,{loud:.2,pan:en(t),late:.05,wet:.3})},back(i,t){Nt.note("pluck",[78,74,71,69,66,64,62][i%7],{loud:.08,pan:en(t),wet:.8})},paper(i){Nt.air({from:3600,to:1500,seconds:.16,loud:.12,pan:en(i),q:1.2,attack:.02}),Nt.air({from:2200,to:4200,seconds:.1,loud:.06,late:.12,pan:en(i),q:1.6,attack:.02})},scratch(i){Nt.air({from:4300+i%3*500,to:3e3,seconds:.07,loud:.05,q:4,attack:.01,pan:(i%5-2)*.1})},stamp(){Nt.note("wood",45,{loud:.6}),Nt.thump({note:36,loud:.45,seconds:.5})},no(i){Nt.note("wood",40,{loud:.4,pan:en(i)}),Nt.note("gong",49,{loud:.14,pan:en(i)})},coin(i,t,e=0){Nt.note("ice",86+i*2%7,{loud:.13,pan:en(t),late:e,wet:.35}),Nt.note("grain",93,{loud:.1,pan:en(t),late:e+.01,wet:.2})},snap(i){Nt.note("wood",57,{loud:.35,pan:en(i)}),Nt.note("ice",74,{loud:.16,pan:en(i),late:.03,wet:.2})},click(i){Nt.note("wood",64,{loud:.4,pan:en(i)}),Nt.note("ice",81,{loud:.2,pan:en(i),late:.05,wet:.3}),Nt.note("wood",48,{loud:.28,pan:en(i),late:.18})},rattle(i){for(let t=0;t<5;t++)Nt.note("wood",52+t%2*3,{loud:.22,pan:en(i),late:t*.085})},word(i){[74,78,81].forEach((t,e)=>Nt.note("glass",t,{loud:.09,pan:en(i),late:e*.07,wet:.8}))},right(i,t){let e=ph[i%4];Nt.note("string",e,{loud:.32,pan:en(t)*.6,long:.7,wet:.8}),Nt.note("pluck",e+12,{loud:.22,pan:en(t),wet:.7})},paid(i,t,e=.12){let n=gh[5+Math.round(fe(i)*13)];Nt.note("pluck",n,{loud:e,pan:en(t),wet:.55}),Math.random()<.25&&Nt.note("string",n-12,{loud:e*.7,pan:en(t),long:.7,wet:.8})}};function $y(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Ed(i,t,e=""){let n=$y(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",l=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return i}function Td(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function O0(i,t){Ed(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function Ha(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function xh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ci(i,t){return i<<32-t|i>>>t}function B0(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}var k0=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function z0(i,t,e){return i&t^~i&e}function H0(i,t,e){return i&t^i&e^t&e}var vh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=xh(this.buffer)}update(t){Td(this),Ed(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=xh(t);for(;s<=r-o;o+=s)this.process(l,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){Td(this),O0(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,Ha(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let h=o;h<s;h++)e[h]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=xh(t),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},bs=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Zy=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ks=new Uint32Array(64),Ad=class extends vh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:l}=this;return[t,e,n,s,r,o,a,l]}set(t,e,n,s,r,o,a,l){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(t,e){for(let h=0;h<16;h++,e+=4)Ks[h]=t.getUint32(e,!1);for(let h=16;h<64;h++){let d=Ks[h-15],p=Ks[h-2],v=Ci(d,7)^Ci(d,18)^d>>>3,b=Ci(p,17)^Ci(p,19)^p>>>10;Ks[h]=b+Ks[h-7]+v+Ks[h-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=Ci(a,6)^Ci(a,11)^Ci(a,25),p=u+d+z0(a,l,c)+Zy[h]+Ks[h]|0,b=(Ci(n,2)^Ci(n,13)^Ci(n,22))+H0(n,s,r)|0;u=c,c=l,l=a,a=o+p|0,o=r,r=s,s=n,n=p+b|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(n,s,r,o,a,l,c,u)}roundClean(){Ha(Ks)}destroy(){this.set(0,0,0,0,0,0,0,0),Ha(this.buffer)}},Rd=class extends Ad{A=bs[0]|0;B=bs[1]|0;C=bs[2]|0;D=bs[3]|0;E=bs[4]|0;F=bs[5]|0;G=bs[6]|0;H=bs[7]|0;constructor(){super(32)}};var Va=B0(()=>new Rd,k0(1));var Jy=document.querySelector("#papers"),_h=new Set,yh=Object.assign(document.createElement("canvas"),{width:290,height:290});function V0(i){let t=yh.getContext("2d"),[e,n,s]=[25,10,20],r=[0,1,2].flatMap(l=>[...Va(Uint8Array.of(l,...i))]);t.fillStyle="#fbf4e4",t.fillRect(0,0,290,290),t.fillStyle="#15172a";let o=(l,c,u=1,h=u)=>t.fillRect(s+l*n,s+c*n,u*n,h*n),a=(l,c)=>l<8&&c<8||l>e-9&&c<8||l<8&&c>e-9;for(let l=0;l<e*e;l++){let[c,u]=[l%e,Math.floor(l/e)];!a(c,u)&&r[(l>>3)%r.length]>>(l&7)&1&&o(c,u)}for(let[l,c]of[[0,0],[e-7,0],[0,e-7]])o(l,c,7),t.fillStyle="#fbf4e4",o(l+1,c+1,5),t.fillStyle="#15172a",o(l+2,c+2,3)}var Cd=Object.assign(document.createElement("canvas"),{width:256,height:256});function G0(i){let t=Cd.getContext("2d"),e=5+i[0]%4,[n,s]=[["#3b2a86","#e8663c"],["#8c1f3f","#2f7f8f"],["#17577a","#e0912c"],["#26603f","#b8417c"]][i[1]%4],[r,o]=[22+i[2]%12,.35+i[3]/255*.4];t.fillStyle="#fbf1da",t.fillRect(0,0,256,256),t.translate(128,128);for(let a=0;a<e;a++)t.rotate(Math.PI*2/e),t.fillStyle=n,t.beginPath(),t.moveTo(0,-16),t.bezierCurveTo(r*1.6,-100*o,r,-98,0,-106),t.bezierCurveTo(-r,-98,-r*1.6,-100*o,0,-16),t.fill();t.fillStyle="#fbf1da",t.beginPath(),t.arc(0,0,38,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(0,0,27,0,7),t.fill(),t.setTransform(1,0,0,1,0,0)}var wn=(i,t,e="")=>Object.assign(document.createElement(i),{className:t,textContent:e});function js(i,t,{text:e,build:n,lean:s=0,late:r=0}={}){let o=wn("div",`paper ${i}`),a=wn("div","in");a.style.setProperty("--lean",`${s}deg`),o.append(a);let l={box:o,inner:a,at:t,filled:[],isName:i==="name"},c=(u,h)=>(l.filled.push(()=>u.textContent=h()),u.textContent=h(),u);return e&&c(a,e),n?.(a,c),Jy.append(o),_h.add(l),setTimeout(()=>o.classList.add("shown"),30+r*1e3),l}function ii(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),_h.delete(t)),500))}function W0(){for(let i of _h)for(let t of i.filled)t()}function q0(i,t,e){for(let{box:n,at:s,isName:r}of _h){let{x:o,y:a,k:l=1}=s();n.style.visibility=o<-30||o>i+30||r&&a>e?"hidden":"";let c=n.offsetWidth*l/2+6,u=c*2>i?i/2:fe(o,c,i-c);n.style.transform=`translate(${u.toFixed(1)}px, ${fe(a,6,t).toFixed(1)}px) scale(${l.toFixed(3)}) translate(-50%, -50%)`}}function Id(i,t,{isLater:e=!1}={}){let n=[],s=js(e?"page later":"page",i,{lean:-1.5,build(r,o){o(r.appendChild(wn("b","")),()=>t.of(e?"book":"page"));let a=r.appendChild(wn("p","clock"));a.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10"/><path class="hand" d="M0 0V-7.5"/><path d="M0 0V-4.5" transform="rotate(130)"/></svg>',o(a.appendChild(wn("span","")),()=>t.of("minutes"));let l=r.appendChild(wn("div","rows"));for(let c=0;c<72;c++)n.push(l.appendChild(wn("i","")));o(r.appendChild(wn("strong","full")),()=>t.of("full"))}});return s.fillUp=r=>{n.forEach((o,a)=>o.classList.toggle("on",a<r*n.length)),s.box.classList.toggle("isFull",r>=1)},s}function X0(i,t,e){return js("press",i,{build(n,s){let r=s(n.appendChild(wn("button","")),t);r.type="button",r.onclick=e}})}function Y0(i,t,e){let n=js("card",i,{lean:-1.5,build(s,r){r(s.appendChild(wn("small","")),()=>t.of("secret")),r(s.appendChild(wn("b","")),e)}});return n.show=s=>n.box.classList.toggle("shown",s),n.brief=()=>n.box.classList.add("brief"),n}function $0(i,t){let e="scans",n=js("phone",i,{lean:2,build(s,r){let o=s.appendChild(wn("div","screen")),a=o.appendChild(wn("div","frame"));a.appendChild(Object.assign(document.createElement("canvas"),{width:290,height:290})).getContext("2d").drawImage(yh,0,0),a.append(wn("i","beam"));let c=o.appendChild(wn("div","dots"));for(let u=0;u<3;u++)c.append(wn("i",""));o.appendChild(wn("div","tick")).innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.4"/></svg>',r(o.appendChild(wn("p","")),()=>t.of({scans:"scan",waits:"wait",done:"done"}[e]))}});return n.show=s=>{n.box.dataset.is=e=s;for(let r of n.filled)r()},n.show("scans"),n}var Ld=()=>crypto.getRandomValues(new Uint8Array(32)),Pd=i=>Va(i),Ky=(i,t)=>Va(i).every((e,n)=>e===t[n]),Ga=class{constructor(t,e,n){this.channels=e.map(([s,r],o)=>{let a=2e8*(.6+n()),l=a*(.25+n()*.5);return{id:o,a:s,b:r,money:{[s]:Math.round(l),[r]:Math.round(a-l)}}}),this.at=Array.from({length:t},()=>[]);for(let s of this.channels)for(let r of[s.a,s.b])this.at[r].push(s);this.fee=Array.from({length:t},()=>({base:1e3,part:20+Math.round(n()*180)})),this.dark=new Set}between(t,e){return this.at[t].find(n=>n.a===e||n.b===e)}neighbours(t){return this.at[t].map(e=>e.a===t?e.b:e.a).filter(e=>!this.dark.has(e))}toll(t,e){return this.fee[t].base+Math.ceil(e*this.fee[t].part/1e6)}search(t,e,n,{avoid:s=new Set,dear:r=()=>0}={}){let o=new Map([[e,{cost:0,amount:n,next:void 0}]]),a=new Set([e]),l=[];for(;a.size>0;){let u;for(let d of a)(u===void 0||o.get(d).cost<o.get(u).cost)&&(u=d);if(a.delete(u),l.push(u),u===t)break;let h=o.get(u);for(let d of this.at[u]){let p=d.a===u?d.b:d.a;if(this.dark.has(p)||s.has(p)||d.money[p]<h.amount)continue;let v=p===t?0:this.toll(p,h.amount),b=h.cost+v+400+r(p,u);o.has(p)&&o.get(p).cost<=b||(o.set(p,{cost:b,amount:h.amount+v,next:u,channel:d,moves:h.amount}),a.add(p))}}if(!o.has(t))return{steps:void 0,seen:l};let c=[];for(let u=t;u!==e;){let{next:h,channel:d,moves:p}=o.get(u);c.push({from:u,to:h,channel:d,amount:p}),u=h}return{steps:this.withDeadlines(c),seen:l}}withDeadlines(t){return t.map((e,n)=>({...e,until:40*(t.length-n)}))}along(t,e){let n=[],s=e;for(let r=t.length-1;r>0;r--)n.unshift({from:t[r-1],to:t[r],channel:this.between(t[r-1],t[r]),amount:s}),r>1&&(s+=this.toll(t[r-1],s));return this.withDeadlines(n)}lock(t,e){return t.channel.money[t.from]<t.amount?!1:(t.channel.money[t.from]-=t.amount,t.box={lock:e,state:"shut"},!0)}open(t,e){return t.box?.state!=="shut"||!Ky(e,t.box.lock)?!1:(t.box.state="open",t.channel.money[t.to]+=t.amount,!0)}giveBack(t){return t.box?.state!=="shut"?!1:(t.box.state="returned",t.channel.money[t.from]+=t.amount,!0)}owns(t){return this.at[t].reduce((e,{money:n})=>e+n[t],0)}get all(){return this.channels.reduce((t,{money:e,a:n,b:s})=>t+e[n]+e[s],0)}};function hn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var bh=(i,t)=>{let e=Math.imul(i,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Z0=i=>i*i*i*(i*(i*6-15)+10);function xn(i,t){let[e,n]=[Math.floor(i),Math.floor(t)],[s,r]=[Z0(i-e),Z0(t-n)];return(bh(e,n)*(1-s)+bh(e+1,n)*s)*(1-r)+(bh(e,n+1)*(1-s)+bh(e+1,n+1)*s)*r}function J0(i,t,e=5){let n=0,s=.5;for(let r=0;r<e;r++)n+=s*xn(i,t),[i,t]=[i*1.62+t*1.17+5.2,t*1.62-i*1.17+1.3],s*=.5;return n}function bo(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(xn(i,t)*2-1);n+=s*a*a*r,r=a,[i,t]=[i*1.62+t*1.17+5.2,t*1.62-i*1.17+1.3],s*=.5}return n}var K0=[];for(let i=-1;i<=1;i++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(e||t||i)&&K0.push([e,t,i]);var Wa=class{constructor({from:t,to:e,cell:n,seed:s=1,pull:r=.5,sharp:o=2.2,most:a=2e3}){Object.assign(this,{from:t,to:{...e},cell:n,pull:r,sharp:o,most:a}),this.random=hn(s),this.sites=[],this.taken=new Set,this.edge=new Map,this.nearest=0,this.add(0,0,0,-1)}distance(t){return Math.hypot(t.x-this.to.x,t.y-this.to.y,t.z-this.to.z)}add(t,e,n,s){let{cell:r,from:o,sites:a,random:l}=this,c=s<0?0:r*.92,u={i:t,j:e,k:n,parent:s,x:o.x+t*r+(l()-.5)*c,y:o.y+e*r+(l()-.5)*c,z:o.z+n*r+(l()-.5)*c,depth:s<0?0:a[s].depth+1},h=a.push(u)-1,d=`${t},${e},${n}`;this.taken.add(d),this.edge.delete(d);for(let p of this.edge.values())p.field+=1-.5/Math.hypot(p.i-t,p.j-e,p.k-n);for(let[p,v,b]of K0){let[m,f,y]=[t+p,e+v,n+b],E=`${m},${f},${y}`;if(this.taken.has(E))continue;let _=this.edge.get(E);if(_){l()<.4&&(_.parent=h);continue}let S=0;for(let w of a)S+=1-.5/Math.hypot(w.i-m,w.j-f,w.k-y);this.edge.set(E,{i:m,j:f,k:y,name:E,field:S,parent:h,weak:Math.exp((l()-.5)*2.6),x:o.x+m*r,y:o.y+f*r,z:o.z+y*r})}return this.distance(u)<this.distance(a[this.nearest])&&(this.nearest=h),h}step(){if(this.sites.length>=this.most)return;let t=1/0,e=-1/0,n=1/0;for(let a of this.edge.values())t=Math.min(t,a.field),e=Math.max(e,a.field),a.far=this.distance(a),n=Math.min(n,a.far);let s=e-t||1,r=0;for(let a of this.edge.values()){let l=(a.far-n)/this.cell;a.chance=l>26?0:(.02+(a.field-t)/s)**this.sharp*a.weak*Math.exp(-l*this.pull)*(a.far>this.distance(this.sites[a.parent])?.1:1),r+=a.chance}let o=this.random()*r;for(let a of this.edge.values())if(o-=a.chance,o<=0&&a.chance>0)return this.sites[this.add(a.i,a.j,a.k,a.parent)]}reach(t=1.6){for(;this.distance(this.sites[this.nearest])>this.cell*t&&this.step(););return this}chain(t=this.nearest){let e=[];for(let n=t;n>=0;n=this.sites[n].parent)e.push(n);return e}};function qa(i,t,e,n,s,r,o=0,a=1){if(e===0)return r(i,t,o,a);let l=Math.hypot(t.x-i.x,t.y-i.y,t.z-i.z)*n,c={x:(i.x+t.x)/2+(s()-.5)*l,y:(i.y+t.y)/2+(s()-.5)*l,z:(i.z+t.z)/2+(s()-.5)*l},u=(o+a)/2;qa(i,c,e-1,n,s,r,o,u),qa(c,t,e-1,n,s,r,u,a)}var Jn=10,vn={x:-1e3,z:-440,wide:2e3,deep:1160,nx:128,nz:80},jy=(()=>{let t=new Uint8Array(262144),e=hn(11);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.55){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[p,v]=[d/256*l,h/256*l],[b,m]=[Math.floor(p),Math.floor(v)],[f,y]=[p-b,v-m].map(_=>_*_*(3-2*_)),E=(_,S)=>u[S%l*l+_%l];r[h*256+d]+=c*((E(b,m)*(1-f)+E(b+1,m)*f)*(1-y)+(E(b,m+1)*(1-f)+E(b+1,m+1)*f)*y)}}let o=9,a=-9;for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let n=new Xn(t,256,256);return n.wrapS=n.wrapT=cs,n.magFilter=Ye,n.minFilter=xs,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n})(),De={time:{value:0},noise:{value:jy},eye:{value:new V},lampAt:{value:Array.from({length:Jn},()=>new me(0,700,0,40))},lampIs:{value:Array.from({length:Jn},()=>new V)},lampCount:{value:0},glow:{value:new V},wet:{value:1},laid:{value:void 0}},Mh=new Float32Array(vn.nx*vn.nz),Xa=new Xn(new Uint8Array(vn.nx*vn.nz*4),vn.nx,vn.nz);Xa.magFilter=Xa.minFilter=Ye;De.laid.value=Xa;var wh={begin:()=>Mh.fill(0),put({x:i,z:t},e){let n=(i-vn.x)/vn.wide*vn.nx-.5,s=(t-vn.z)/vn.deep*vn.nz-.5,[r,o]=[Math.round(n),Math.round(s)];for(let a=Math.max(0,o-3);a<=Math.min(vn.nz-1,o+3);a++)for(let l=Math.max(0,r-3);l<=Math.min(vn.nx-1,r+3);l++){let c=(l-n)**2+(a-s)**2;Mh[a*vn.nx+l]+=e*Math.exp(-c*.42)}},end(){let{data:i}=Xa.image;for(let t=0;t<Mh.length;t++)i[t*4]=255*Math.sqrt(Math.min(1,Mh[t]/3));Xa.needsUpdate=!0}},Ii=`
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
}`;var Ms=560;function Qy(){let t=new Uint8Array(1048576),e=hn(5),n=d=>d*d*(3-2*d),s=new Float32Array(64**3);for(let d=4,p=1;d<=32;d*=2,p*=.5){let v=Float32Array.from({length:d**3},e),b=(f,y,E)=>v[(E%d*d+y%d)*d+f%d],m=d/64;for(let f=0,y=0;f<64;f++){let E=Math.floor(f*m),_=n(f*m-E);for(let S=0;S<64;S++){let w=Math.floor(S*m),g=n(S*m-w);for(let T=0;T<64;T++,y++){let I=Math.floor(T*m),R=n(T*m-I),D=(b(I,w,E)*(1-R)+b(I+1,w,E)*R)*(1-g)+(b(I,w+1,E)*(1-R)+b(I+1,w+1,E)*R)*g,B=(b(I,w,E+1)*(1-R)+b(I+1,w,E+1)*R)*(1-g)+(b(I,w+1,E+1)*(1-R)+b(I+1,w+1,E+1)*R)*g;s[y]+=p*(D*(1-_)+B*_)}}}}let r=d=>{let p=Array.from({length:d**3},()=>[e(),e(),e()]),v=new Float32Array(64**3),b=d/64;for(let m=0,f=0;m<64;m++)for(let y=0;y<64;y++)for(let E=0;E<64;E++,f++){let[_,S,w]=[E*b,y*b,m*b],[g,T,I]=[Math.floor(_),Math.floor(S),Math.floor(w)],R=9;for(let D=-1;D<=1;D++)for(let B=-1;B<=1;B++)for(let U=-1;U<=1;U++){let P=p[((I+D+d)%d*d+(T+B+d)%d)*d+(g+U+d)%d],[z,$,W]=[g+U+P[0]-_,T+B+P[1]-S,I+D+P[2]-w];R=Math.min(R,z*z+$*$+W*W)}v[f]=1-Math.min(1,Math.sqrt(R))}return v},[o,a,l]=[4,8,16].map(r),c=9,u=0;for(let d of s)c=Math.min(c,d),u=Math.max(u,d);for(let d=0;d<s.length;d++)t[d*4]=255*(s[d]-c)/(u-c),t[d*4+1]=255*(o[d]*.62+a[d]*.38),t[d*4+2]=255*(a[d]*.45+l[d]*.55),t[d*4+3]=255;let h=new gr(t,64,64,64);return h.format=En,h.wrapS=h.wrapT=h.wrapR=cs,h.magFilter=h.minFilter=Ye,h.unpackAlignment=1,h.needsUpdate=!0,h}var Ya=new ye({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...De,block:{value:Qy()},back:{value:new Vt},calmer:{value:0},frame:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D;
varying vec2 uv_;
uniform sampler3D block; uniform mat4 back; uniform float calmer, frame;
${Ii}
const float BASE = ${Ms}., TOP = 1900.;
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
}`});var Nd=1024,Dd=new Float32Array(Nd*2*4),Ud=new Xn(Dd,Nd,2,En,Nn);Ud.needsUpdate=!0;var Qs={time:De.time,telling:{value:Ud},shape:{value:new At(1280,800)},depth:{value:null},isMirror:{value:0},thin:{value:1},near:{value:1}},tb=new ye({uniforms:Qs,transparent:!0,depthTest:!1,depthWrite:!1,side:Mn,blending:Xs,blendEquation:xc,blendSrc:zi,blendDst:zi,vertexShader:`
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
  seen *= 1. - .985 * smoothstep(${Ms-130}., ${Ms+90}., side_);
  float core = exp(-r * r * 1.6), skin = exp(-r * 1.15), air = 1. / (1. + r * r * .55) * smoothstep(1., .0, length(vec2(x, at.y)) / (wide * 3. + min(lit.y, 3.) * shape.y * .028 + lit.x * 3.));
  vec3 cold = mix(vec3(.50, .42, 1.), vec3(1., .72, .36), warm);
  vec3 c = lit.x * (mix(cold, vec3(1.), .45) * core * 1.1 + cold * skin * .35);
  float e = lit.y;
  // The brighter it is, the whiter. A small one keeps its colour.
  vec3 tint = mix(vec3(.58, .44, 1.), vec3(1., .62, .24), warm);
  c += e * (mix(tint * 1.1, vec3(1., .97, 1.), smoothstep(.25, .95, e)) * core * mix(4., 6.5, smoothstep(.3, 1., e)) + tint * (skin * 1.5 + air * .13));
  to = vec4(c * seen, 0.);
}`,glslVersion:Ia}),eb=()=>{let i=new $n;return i.setAttribute("position",new ke(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i},Sh=class{constructor(t){this.most=t,this.count=0,this.geometry=eb();for(let[e,n]of[["a",3],["b",3],["along",4],["kind",4]])this[e]=new Float32Array(t*n),this.geometry.setAttribute(e,new di(this[e],n).setUsage(xo));this.geometry.instanceCount=0,this.mesh=new pe(this.geometry,tb),this.mesh.frustumCulled=!1}put(t,e,n,s,r,o,a){let l=this.count;return l>=this.most?-1:(this.a.set([t.x,t.y,t.z],l*3),this.b.set([e.x,e.y,e.z],l*3),this.along.set(n,l*4),this.kind.set([s,r,o,a],l*4),this.count++,l)}sent(t=["a","b","along","kind"]){for(let e of t)this.geometry.attributes[e].needsUpdate=!0;this.geometry.instanceCount=this.count}};function j0(i,{out:t=0,back:e=0,faint:n=0,bright:s=0,isTurned:r=0,long:o=1,tail:a=200,warm:l=0}){Dd.set([t,e,n,s],i*4),Dd.set([r,o,a,l],(Nd+i)*4),Ud.needsUpdate=!0}function Q0(i,t=i.nearest){let{sites:e}=i,n=i.chain(t),s=new Uint8Array(e.length);for(let h of n)s[h]=1;let r=new Float32Array(e.length),o=new Float32Array(e.length),a=new Float32Array(e.length).fill(1);for(let h=e.length-1;h>0;h--)a[e[h].parent]+=a[h];let l=h=>Math.hypot(e[h].x-e[e[h].parent].x,e[h].y-e[e[h].parent].y,e[h].z-e[e[h].parent].z);for(let h=1;h<n.length;h++)r[n[h]]=r[n[h-1]]+l(n[h-1]);for(let h=1;h<e.length;h++)o[h]=o[e[h].parent]+l(h),s[h]||(r[h]=r[e[h].parent]+l(h));let c=Math.max(1,...e.map((h,d)=>!s[d]&&h.parent>=0&&s[h.parent]?a[d]:0));return{main:n,isMain:s,back:r,out:o,strong:h=>s[h]?1:.05+.38*fe(a[h]/c)**.55,long:r[0]}}var Eh=class{constructor(t,e=1500){this.way=t,this.fine=4,this.bundle=new Sh(e*this.fine),this.mesh=this.bundle.mesh,this.state={out:0,back:0,faint:0,bright:0,long:1,tail:260}}begin(t){return this.growth=new Wa(t),this.random=hn((t.seed??1)+99),this.bundle.count=0,this.drawn=1,this.length=0,this.isMet=!1,Object.assign(this.state,{out:0,back:0,faint:1,bright:0}),this}get tip(){return this.growth.sites[this.growth.nearest]}grow(t){let{growth:e,bundle:n}=this,s=0;for(let r=0;r<t;r++)e.step()&&s++;for(;this.drawn<e.sites.length;this.drawn++){let r=e.sites[this.drawn],o=e.sites[r.parent];this.length+=e.cell*.34,qa(o,r,2,.34,this.random,(a,l)=>n.put(a,l,[this.length,this.length,1e6,1e6],this.way,.5,this.random(),0))}return this.state.out=this.length,this.glint(),n.sent(),s}glint(){let{bundle:t,growth:e,fine:n}=this;for(let s=0;s<t.count;s++)t.kind[s*4+3]*=.86;for(let s of e.chain())if(s>0)for(let r=0;r<n;r++)t.kind[((s-1)*n+r)*4+3]=Math.min(1,t.kind[((s-1)*n+r)*4+3]+.3)}meet(){let{bundle:t,growth:e,fine:n}=this,{back:s,strong:r,isMain:o,long:a,main:l}=Q0(e);this.state.long=a,this.path=l.map(c=>({...e.sites[c],back:s[c]}));for(let c=1;c<e.sites.length;c++){let u=e.sites[c].parent;for(let h=0;h<n;h++){let d=(c-1)*n+h;t.along[d*4+2]=s[u]+(s[c]-s[u])*h/n,t.along[d*4+3]=s[u]+(s[c]-s[u])*(h+1)/n,t.kind[d*4+1]=r(c),t.kind[d*4+3]=o[c]}}return this.isMet=!0,t.sent(["along","kind"]),a}place(t){let{path:e}=this,n=1;for(;n<e.length-1&&e[n].back<t;)n++;let[s,r]=[e[n-1],e[n]],o=fe((t-s.back)/(r.back-s.back||1));return{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o,z:s.z+(r.z-s.z)*o}}show(){j0(this.way,this.state)}},Th=class{constructor(t,e){this.first=t,this.bundle=new Sh(e.length*160),this.mesh=this.bundle.mesh,this.long=[],this.paths=[];let n=Array.from({length:26},(s,r)=>{let o=new Wa({from:{x:0,y:0,z:0},to:{x:1,y:0,z:0},cell:1/(r<20?13:30),seed:40+r,pull:.85,sharp:1.6,most:260}).reach(1.2);return{growth:o,...Q0(o)}});e.forEach(([s,r],o)=>{let a=hn(o+700),l=Math.hypot(r.x-s.x,r.y-s.y,r.z-s.z),c=l>190?n[20+o%6]:n[o*7%20],u=new V(r.x-s.x,r.y-s.y,r.z-s.z).normalize(),h=new V().crossVectors(u,new V(0,1,0)).normalize(),d=new V().crossVectors(h,u),p=a()*Math.PI*2,[v]=c.main,b=c.growth.sites[v],m=c.growth.sites.map(y=>{let E=y.x/b.x,[_,S]=[y.y-b.y*E,y.z-b.z*E],[w,g]=[_*Math.cos(p)-S*Math.sin(p),(_*Math.sin(p)+S*Math.cos(p))*.7],T=4*E*(1-E)*Math.min(l*.17,60);return{x:s.x+(u.x*E+d.x*w+h.x*g)*l,y:s.y+(u.y*E+d.y*w+h.y*g)*l+(E>0&&E<1?T:0),z:s.z+(u.z*E+d.z*w+h.z*g)*l}}),f=l/c.long;for(let y=1;y<m.length;y++){let{parent:E}=c.growth.sites[y],[_,S,w,g]=[c.out[E],c.out[y],c.back[E],c.back[y]].map(T=>T*f);qa(m[E],m[y],l>190?2:1,.3,a,(T,I,R,D)=>this.bundle.put(T,I,[_+(S-_)*R,_+(S-_)*D,w+(g-w)*R,w+(g-w)*D],t+o,c.strong(y),a(),c.isMain[y]))}this.long.push(l),this.paths.push(c.main.map(y=>m[y]).reverse())}),this.bundle.sent()}place(t,e){let n=this.paths[t],s=fe(e)*(n.length-1),r=Math.min(n.length-2,Math.floor(s)),[o,a,l]=[n[r],n[r+1],s-r];return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,z:o.z+(a.z-o.z)*l}}tell(t,e){j0(this.first+t,{long:this.long[t],tail:this.long[t],...e})}};var tm=(i,t,e)=>{let n=fe(.5+(t-i)/(2*e));return ee(t,i,n)-e*n*(1-n)},em=i=>tn((-i-170)/120)*(120*(xn(i*.013+4,1.3)-.5)+60*(xn(i*.041,7.7)-.5));function nm(i,t){let e=9e-4*i*i+46*(xn(i*.011+3.1,.5)-.5)+16*(xn(i*.043,8.2)-.5)-t,n=i+205+em(t)+.1*t+90*(xn(t*.008+1.7,4.4)-.5)+30*(xn(t*.03,2.2)-.5)+tn((-t-190)/110)*(110*(xn(i*.021+5,t*.012)-.5)+60*(xn(i*.06+2,t*.03)-.5))-170*tn((-t-340)/220);return tm(e,n,60)}function im(i,t){let e=-i-470+.3*Math.max(0,t-200)+120*(xn(t*.007+8,1.1)-.5)+34*(xn(t*.026,5.7)-.5);return tm(e,t+190+60*(xn(i*.01,3.3)-.5),70)}var $a=(i,t)=>Math.max(nm(i,t),im(i,t));function ws(i,t){let[e,n]=[nm(i,t),im(i,t)],s=Math.max(e,n);if(s<-90)return-40;let r=tn((s-8)/150),o;if(e>=n){let a=tn((i-190)/420);o=ee(315*tn((e+6)/330)**1.02,170*tn(e/300),a);let l=tn((e-40)/330);o+=760*Math.exp(-(((i+em(t)*.8-300)/235)**2)-((t+640)/230)**2)*l,o+=340*Math.exp(-(((i-620)/230)**2)-((t+520)/260)**2)*l;let c=tn((i+230)/80)*tn((290-i)/120)*tn((t+420)/90);o+=(bo(i*.0052+4,t*.0052+7,6)-.3)*ee(230,46,c)*r+(bo(i*.013+1,t*.013+2,5)-.3)*ee(60,170,tn((-t-330)/150))*(1-c)*r}else o=105*tn(n/260)*(.55+.9*xn(i*.004+9,t*.004))+(bo(i*.007+4,t*.007+7,5)-.3)*70*r;return o+=(J0(i*.019,t*.019,5)-.47)*ee(6,30,r),s<0?s*.42+o*.18:Math.max(o,.35+s*.05)}function Za(i,t,e=3){return new V(ws(i-e,t)-ws(i+e,t),e*2,ws(i,t-e)-ws(i,t+e)).normalize()}var Fd={x:1500,near:660,far:-1050};function sm(i){let[t,e]=[430,330],n=new Float32Array(t*e*3),s=new Float32Array(t*e);for(let l=0,c=0;l<e;l++)for(let u=0;u<t;u++,c++){let h=u/(t-1)*2-1,d=Math.sign(h)*(.42*Math.abs(h)+.58*Math.abs(h)**2.4)*Fd.x,p=l/(e-1),v=p<.62?ee(Fd.far,-330,p/.24>1?1:p/.24)+(p>.24?(p-.24)/.38*350:0):ee(20,Fd.near,(p-.62)/.38);n[c*3]=d,n[c*3+1]=ws(d,v),n[c*3+2]=v}for(let l of i){let[c,u]=[6.2*l.size,11.5*l.size],h=46,d=Math.max(h+8,u+1.6*l.size),p=[];for(let v=0;v<e;v++)if(!(Math.abs(n[v*t*3+2]-l.z)>d))for(let b=0;b<t;b++)Math.abs(n[b*3]-l.x)<=d&&p.push(v*t+b);for(let v of p){let b=Math.hypot(n[v*3]-l.x,n[v*3+2]-l.z-1.6*l.size);b<u&&(n[v*3+1]=ee(l.y+.1*l.size,n[v*3+1],tn((b-c)/(u-c))))}for(let v of p){let[b,m,f]=[n[v*3]-l.x,n[v*3+1]-l.y-5,n[v*3+2]-l.z-8];if(Math.abs(b)>h||Math.abs(f)>h)continue;let y=b*b+m*m+f*f;s[v]+=80/(y+130)*Math.max(0,1-Math.sqrt(y)/h)}}let r=new Uint32Array((t-1)*(e-1)*6);for(let l=0,c=0;l<e-1;l++)for(let u=0;u<t-1;u++){let h=l*t+u;for(let d of[h,h+t,h+1,h+1,h+t,h+t+1])r[c++]=d}let o=new sn;o.setAttribute("position",new ke(n,3)),o.setAttribute("warm",new ke(s,1)),o.setIndex(new ke(r,1)),o.computeVertexNormals();let a=new pe(o,new ye({uniforms:{...De},vertexShader:"attribute float warm; varying vec3 p, n; varying float w; void main(){ p = position; n = normal; w = warm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p, n; varying float w; ${Ii}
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
}`}));return a.frustumCulled=!1,a}function rm(i,t=7500){let e=[],n=[],s=[],r=hn(77);for(let h=0;h<5;h++){let[d,p,v]=[.1+h*.17,.42+h*.155,.235*(1-h*.175)],b=9,m=Array.from({length:b},(f,y)=>{let E=(y+h%2*.5)/b*Math.PI*2,_=v*(y%2?.68:1.1)*(.85+r()*.3);return[Math.cos(E)*_,d-(y%2?0:.035)+r()*.02,Math.sin(E)*_]});for(let f=0;f<b;f++){let[y,E]=[m[f],m[(f+1)%b]];e.push(...y,0,p,0,...E);for(let _ of[y,[(y[0]+E[0])/2,0,(y[2]+E[2])/2],E]){let S=Math.hypot(_[0],_[2])||1;n.push(_[0]/S*.85,.5,_[2]/S*.85)}s.push(.5,1,.5)}}let o=new $n;o.setAttribute("position",new Jt(e,3)),o.setAttribute("normal",new Jt(n,3)),o.setAttribute("tone",new Jt(s,1));let a=[],l=hn(31);for(let h=0;a.length<t&&h<t*14;h++){let d=l()*2-1,p=Math.sign(d)*Math.abs(d)**1.2*1e3,v=ee(640,-760,l()**.9);if($a(p,v)<6)continue;let b=ws(p,v);b<7||b>560||xn(p*.013+40,v*.013)<.4+l()*.16||Za(p,v).y<.45||i.some(m=>Math.hypot(m.x-p,(m.z-v)*(v>m.z?.55:1))<24)||a.push(p,b-1.2,v,9+l()**2*15)}o.setAttribute("spot",new di(new Float32Array(a),4)),o.instanceCount=a.length/4;let c=o.instanceCount,u=new pe(o,new ye({uniforms:{...De},side:Mn,vertexShader:`attribute vec4 spot; attribute float tone; varying vec3 p, n; varying float t; uniform float time;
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
}`}));return u.frustumCulled=!1,u.userData.thin=h=>o.instanceCount=Math.floor(c*h),u}var Sr={mirror:{value:null},mirrorBy:{value:new Vt},heights:{value:null},sky:{value:null},skyBy:{value:new Vt}};function om(){let t=new Float32Array(65536);for(let r=0;r<256;r++)for(let o=0;o<256;o++)t[r*256+o]=ws(((o+.5)/256-.5)*2400,(r+.5)/256*1500-700);let e=new Xn(t,256,256,wa,cn),n=new Uint16Array(256*256);for(let r=0;r<t.length;r++)n[r]=fo.toHalfFloat(fe(t[r],-60,900));e.image.data=n,e.magFilter=e.minFilter=Ye,e.needsUpdate=!0,Sr.heights.value=e;let s=new pe(new fi(9e3,9e3,1,1).rotateX(-Math.PI/2),new ye({uniforms:{...De,...Sr},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p; ${Ii}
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
}`}));return s.frustumCulled=!1,s}var nb=2.2,Ss=hn(2140),Ka=(i,t,e=nb)=>({x:i,z:t,y:ws(i,t+3)+.4,size:e,turn:0,luck:Ss()}),Ja=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),jt=[Ka(120,-246),Ka(-70,-24)],Ah=0;function Od(i,t,e,n){for(let s=0;s<9e3&&i>0;s++){let r=e();!n(r)||jt.some(o=>Ja(r,o)<t||Math.hypot(r.x-o.x,(r.z-o.z)*.6)<31)||(jt.push(r),i--)}}Od(34,57,()=>Ka(-205+Ss()*420,30-Ss()*350),i=>$a(i.x,i.z)>7&&i.y>3.5&&i.y<312&&Za(i.x,i.z,8).z>.22&&(i.x<150||i.y<250));Ah=jt.length;Od(60,50,()=>Ka(210+Ss()*620,560-Ss()*760,2),i=>$a(i.x,i.z)>6&&i.y<190&&Za(i.x,i.z,8).y>.5);Od(75,46,()=>Ka(-960+Ss()*560,620-Ss()*800,2),i=>$a(i.x,i.z)>6&&i.y<150&&Za(i.x,i.z,8).y>.6);for(let[i,t]of[[-208,592],[-92,470],[44,330],[196,430],[-24,176],[-360,210],[-196,318],[330,250],[96,545],[-372,-30],[150,160],[-300,452]])jt.push({x:i,z:t,y:0,size:2.1,turn:(Ss()-.5)*1.5,luck:Ss(),isBoat:!0});var Bd=({x:i,y:t,z:e,size:n,isBoat:s})=>s?{x:i,y:3,z:e}:{x:i+2.1*n,y:t+1.4*n,z:e+5.2*n},Er=[];for(let i=0;i<jt.length;i++)for(let t=i+1;t<jt.length;t++){let e=Ja(jt[i],jt[t]);e>(t<Ah?128:jt[t].isBoat?250:175)||jt.some((n,s)=>s!==i&&s!==t&&Ja(jt[i],n)**2+Ja(jt[t],n)**2<e**2)||Er.push([i,t])}var ib=(i,t)=>jt.map((e,n)=>[e,n]).filter(([e,n])=>n>=i&&n<t&&e.y<30).map(([,e])=>e),[am,lm,cm]=[ib(0,Ah),jt.map((i,t)=>t).filter(i=>i>=Ah&&jt[i].x>0),jt.map((i,t)=>t).filter(i=>jt[i].x<-400)];function kd(i,t,e,n){let s=i.flatMap(o=>t.map(a=>[o,a,Ja(jt[o],jt[a])])).filter(([,,o])=>o<n).sort((o,a)=>o[2]-a[2]),r=new Set;for(let[o,a]of s){if(e===0)break;r.has(o)||r.has(a)||Er.some(([l,c])=>l===o&&c===a||l===a&&c===o)||(r.add(o).add(a),Er.push([o,a]),e--)}}kd(am,cm,5,620);kd(lm,cm,5,1100);kd(am,lm.filter(i=>jt[i].y<40),3,420);var Me=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),xt=(i,t,e)=>i+(t-i)*e,er=i=>(i=Me(i))*i*(3-2*i),Rt=(i,t,e)=>er((e-i)/(t-i)),ce=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),rn=Math.PI*2;function tl(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var J=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),NE=Object.keys(J).length,mm=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],dt=Object.fromEntries(mm.map((i,t)=>[i,t])),sb={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},rb={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},ob={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},ab=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],zd=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],lb=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],cb=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Yi=(i,t)=>i[Math.floor(t*i.length)%i.length];function hb(i,t){let e=tl(i+11),n=Yi(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Yi(["none","none","flat","beanie","none","hat","flat","none","beanie"],e()),r=!t&&e()<.2,o={skin:Yi(ab,e()),coat:Yi(zd,e()),legs:Yi(lb,e()),accent:Yi(zd,e()),hair:r?"#e9e2d6":Yi(cb,e()),trim:Yi(zd,e()),shoe:Yi(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:xt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:Yi(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&s!=="hat"&&e()<.3?.4+e()*.6:0,scarf:e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function ub({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?ob[i]:hb(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let l={...sb,...a,...s,child:e};return n&&(l.height=n),o||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...rb,...a.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(i?i.length*13+i.charCodeAt(0):0),l}function db(i){let t=i.height,e=i.child?Me((1.5-t)/.5):0,n=xt(.136,.121,e),s=t-n*2,r=s*xt(.606,.575,e),o=s*xt(.958,.945,e),a=t/1.68,l=xt(.158,.142,e)*i.wide*xt(1,a,.8),c=(o-r)*xt(.55,.6,e),u=c*.86,h=1+i.belly*.1,d=[l+c*.16*h,o-.03-c*.985,-.02],p=[d[0]+u*.03,d[1]-u*.985,d[2]+u*.15],v=([E,_,S])=>[-E,_,S],b=.078*xt(1,a,.7)*(1+i.belly*.2),m=.07*xt(1,a,.6),f=xt(m,r,.515),y=[];y[J.pelvis]=[0,r+.03*a,0],y[J.spine]=[0,xt(r,o,.3),-.01],y[J.chest]=[0,xt(r,o,.62),-.015],y[J.neck]=[0,o+.01,-.012],y[J.head]=[0,s+.03*a,0],y[J.armL]=[l,o-.03,-.012],y[J.foreL]=d,y[J.handL]=p,y[J.armR]=v(y[J.armL]),y[J.foreR]=v(d),y[J.handR]=v(p),y[J.legL]=[b,r,0],y[J.shinL]=[b,f,.012],y[J.footL]=[b,m,-.01],y[J.legR]=v(y[J.legL]),y[J.shinR]=v(y[J.shinL]),y[J.footR]=v(y[J.footL]);for(let E of["skirtF","skirtB","skirtL","skirtR"])y[J[E]]=[0,r+.03*a,0];return y[J.skirtF2]=[0,f,.09],y[J.skirtB2]=[0,f,-.09],y[J.tail]=[.05*a,o+.02,.1*a],y[J.tail2]=[.06*a,o-.17*a,.13*a],y[J.lamp]=[0,0,0],y[J.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:l,arm:c,fore:u,hx:b,ankle:m,knee:f,thigh:r-f,shin:f-m,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Wd=class{constructor(t,e){this.detail=t,this.random=tl(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:l=.0016,from:c=0,to:u=rn}){let h=Array.isArray(e)?e:Array.from({length:e+1},(E,_)=>_/e),d=a?t+1:t,p=this.points.length/3,v=[];for(let E of h)for(let _=0;_<d;_++)v.push(n(c+(u-c)*_/t,E,_,t));let b=[];for(let E=0;E+1<h.length;E++)for(let _=0;_<t;_++){let S=E*d+_,w=E*d+(_+1)%d,g=S+d,T=w+d,I=(_+E)%2?[S,w,g,w,T,g]:[S,w,T,S,T,g];b.push(...o?I.reverse():I)}let m=()=>{let E=v.map(()=>[0,0,0]);for(let _=0;_<b.length;_+=3){let[S,w,g]=[v[b[_]],v[b[_+1]],v[b[_+2]]],[T,I,R,D,B,U]=[w[0]-S[0],w[1]-S[1],w[2]-S[2],g[0]-S[0],g[1]-S[1],g[2]-S[2]],P=[I*U-R*B,R*D-T*U,T*B-I*D];for(let z=0;z<3;z++)for(let $=0;$<3;$++)E[b[_+z]][$]+=P[$]}for(let _ of E){let S=Math.hypot(..._)||1;for(let w=0;w<3;w++)_[w]/=S}return E},f=m();l>0&&(v.forEach((E,_)=>{let S=v[_+(_%d===d-1?-1:1)],w=(this.random()-.5)*2*l*Me(Math.hypot(S[0]-E[0],S[1]-E[1],S[2]-E[2])/.009);for(let g=0;g<3;g++)E[g]+=f[_][g]*w}),f=m());let y=0;for(let E of h)for(let _=0;_<d;_++,y++){let S=c+(u-c)*_/t,[w,g=1,T=0]=s(S,E,v[y]);this.points.push(...v[y]),this.normals.push(...f[y]),this.slots.push(w),this.shades.push(g),this.warms.push(T);let I=r(v[y],S,E).filter(([,D])=>D>.004).sort((D,B)=>B[1]-D[1]).slice(0,4),R=I.reduce((D,[,B])=>D+B,0)||1;for(let D=0;D<4;D++)this.bones.push(I[D]?.[0]??0),this.weights.push((I[D]?.[1]??0)/R)}for(let E of b)this.index.push(p+E)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:l}){let c=a?new fn().setFromEuler(new ui(...a)):void 0,u=new V;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:l,at:(h,d)=>{let p=.02+d*(Math.PI-.04);return u.set(Math.sin(h)*Math.sin(p)*e[0],-Math.cos(p)*e[1],Math.cos(h)*Math.sin(p)*e[2]),c&&u.applyQuaternion(c),[t[0]+u.x,t[1]+u.y,t[2]+u.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:l,inside:c=!1}){let u=Ts(t.map(m=>[m[0],m[1],m[2],m[3],m[4]??1])),[h,d,p,v,b]=[new V,new V,new V,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!c,at:(m,f)=>{u(f,v),u(Math.min(1,f+.01),b);let y=u(Math.max(0,f-.01),[]);h.set(b[0]-y[0],b[1]-y[1],b[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(h.x)>.9&&d.set(0,1,0),d.addScaledVector(h,-d.dot(h)).normalize(),p.crossVectors(h,d);let E=v[3],_=l?l(m,f):1,[S,w]=[Math.sin(m)*E*_,Math.cos(m)*E*v[4]*o*_];return[v[0]+d.x*S+p.x*w,v[1]+d.y*S+p.y*w,v[2]+d.z*S+p.z*w]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:l=6,paint:c,bind:u,round:h=0}){let[d,p]=[this.count(a,2)+2,this.count(l,2)+2],v=.01,b=(f,y)=>Me((f-1)/(y-2)),m=(f,y,E)=>{let _=xt(e,n,f),S=xt(s,r,y);h&&(_=xt(_,(e+n)/2,h*(1-y)**4));let w=t(_,S),[g,T]=[t(_+v,S),t(_,S+v)],[I,R,D,B,U,P]=[g[0]-w[0],g[1]-w[1],g[2]-w[2],T[0]-w[0],T[1]-w[1],T[2]-w[2]],z=[R*P-D*U,D*B-I*P,I*U-R*B],$=Math.hypot(...z)||1;return w.map((W,H)=>W+z[H]/$*E)};this.net({cols:d,rows:p,open:!0,from:0,to:1,paint:c,bind:u,rough:6e-4,at:(f,y)=>{let[E,_]=[Math.round(f*d),Math.round(y*p)],S=E===0||_===0||E===d||_===p;return m(b(E,d),b(_,p),S?-.004:o)}})}};function Ts(i){let t=i.length-1;return(e,n=[])=>{let s=Me(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,l,c,u]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let h=0;h<l.length;h++)n[h]=.5*(2*l[h]+(c[h]-a[h])*o+(2*a[h]-5*l[h]+4*c[h]-u[h])*o*o+(3*l[h]-a[h]-3*c[h]+u[h])*o*o*o);return n}}function fb(i,t){let e=new Wd(t,i.seed),n=db(i),{at:s,k:r,hip:o,shoulder:a,knee:l,ankle:c,top:u,skull:h,sw:d,arm:p,fore:v}=n,b=t>.6,m=tl(i.seed+3),f=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",y=xt(1,r,.75)*xt(1,i.wide,.7),E=(N,F=1,M=0)=>()=>[N,F,M],_=(...N)=>()=>N.map(F=>[F,1/N.length]),S=Math.max(.03,i.hem*o),w=xt(o,a,.7),g=xt(o,a,.36),T=i.belly,I=i.hunch,R=i.garment==="dress"?.93:1,D=i.flare*(f?1.6:1),B=[o+.02,.158+T*.035+D*.35,.122+T*.07+D*.25,.128+T*.02+D*.3,.2],U=[...f?[[S,.165+D,.15+D*.8,.155+D,1],[xt(S,o,.45),.162+D*.75+T*.02,.14+D*.6+T*.035,.148+D*.7,.75]]:[[S,.163+D+T*.03,.128+D+T*.06,.132+D+T*.02,.35]],B,[g,(.138+T*.066)*R,.108+T*.105,.098+T*.01+I*.02,.05],[w,.158+T*.022,.118+T*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+T*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([N,F,M,x,C])=>[N,F*y*(N>w-.01?d/(.158*y):1),M*y,x*y,C]),P=Ts(U),z=[5+Math.floor(m()*3),8+Math.floor(m()*4),m()*9,m()*9],$=N=>.55*Math.sin(z[0]*N+z[2])+.45*Math.sin(z[1]*N+z[3]+Math.sin(N)*1.3),W=[],H=(N,F,M=1)=>{P(F,W);let[x,C,k,O,K]=W,[tt,Y]=[Math.sin(N),Math.cos(N)],Z=.86,rt=M*(1+K*(i.garment==="dress"?.1:f?.07:.05)*$(N));return[Math.sign(tt)*Math.abs(tt)**Z*C*rt,x+(f?K*.012*$(N+.4):0),Math.sign(Y)*Math.abs(Y)**Z*(Y>0?k:O)*rt-.006-I*.012*Rt(g,w,x)]},X=N=>{let[F,M]=[0,1];for(let x=0;x<18;x++)P((F+M)/2,W)[0]<N?F=(F+M)/2:M=(F+M)/2;return F},nt=(N,F)=>{let M=N[1],x=Rt(xt(o,a,.42),xt(o,a,.75),M),C=Rt(o+.02,xt(o,a,.36),M)-x,k=Rt(a-.005,a+.05,M)*.7,O=Rt(o+.07*r,o-.1*r,M)*(f?1:.8),K=Rt(l+.1*r,l-.07*r,M),[tt,Y]=[Math.sin(F)**2,Math.cos(F)],Z=Y>0?Y*Y:0,rt=Y<0?Y*Y:0;return[[J.neck,k],[J.chest,x-k],[J.spine,C],[J.pelvis,Math.max(0,1-x-C)*(1-O)],[J.skirtF,O*Z*(1-K)],[J.skirtB,O*rt*(1-K)],[pt(F)?J.skirtL:J.skirtR,O*tt*(1-K*.88)],[J.skirtF2,O*K*(Z+(Y>0?tt*.88:0))],[J.skirtB2,O*K*(rt+(Y>0?0:tt*.88))]]},pt=N=>Math.sin(N)>=0,_t=(N,F)=>1-.2*Math.abs(Math.sin(N))**3*Rt(o-.1,o+.1,F)*Rt(a,w,F),Ht=U.length,it=dt.coat,mt=i.belt?[X(g-.022*r),X(g+.022*r)]:[2,2],wt=N=>{if(!i.bands)return!1;let F=(N-S)/r;return F>.045&&F<.075||F>.095&&F<.16||F>.18&&F<.195},Ut=[];if(i.bands)for(let N of[.045,.075,.095,.16,.18,.195])Ut.push(X(S+N*r)-.002,X(S+N*r)+.002);if(i.piping)for(let N of[.018,.038])Ut.push(X(S+N*r)-.002,X(S+N*r)+.002);let Mt=Array.from({length:e.count(f?26:20,8)+1},(N,F,M)=>F/e.count(f?26:20,8)),Xt=[...new Set([...Mt,...b?Ut:[]])].filter(N=>N>=0&&N<=1).sort((N,F)=>N-F);e.net({cols:e.count(44,9),rows:Xt,at:(N,F)=>H(N,F),bind:nt,rough:.0022*r,paint:(N,F,M)=>{let x=M[1],C=_t(N,x)*(.8+.2*Rt(S,S+.45*r,x))*(1-.3*Ke($(N))*Rt(o+.05,S,x));if(wt(x-(f?.012*$(N+.4):0)))return[dt.trim,C];let k=x-S-.012*$(N+.4)*(f?1:0);return i.piping&&k>.018*r&&k<.038*r?[dt.trim,C]:[it,C]}});function Ke(N){return Me(-N)}t>.15&&e.net({cols:e.count(28,8),rows:b?2:1,flip:!0,rough:0,at:(N,F)=>{let M=H(N,F*.16,.965);return F===0?H(N,0,1):M},bind:nt,paint:(N,F)=>[dt.lining,.9-F*.5]});let Ot=(N,F,M,x,C)=>e.patch(H,[M,x],[X(N),X(F)],{bind:nt,...C});if((b||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:nt,at:(N,F)=>H(N,xt(mt[0],mt[1],F),F===0||F===1?.99:b?1.085:1.12),paint:E(i.garment==="dress"?dt.accent:dt.trim,.95)}),b){if(i.garment==="coat"||i.garment==="jacket"){Ot(S+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:E(dt.coat,1.06)});for(let N=0;N<(i.buttons?5:4);N++){let F=H(.085,X(xt(o-.02,a-.07*r,N/(i.buttons?4:3))));e.ball([F[0],F[1],F[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>nt(F,.05),paint:E(i.buttons?dt.metal:dt.trim,1.1)})}if(i.buttons)for(let N=0;N<5;N++){let F=H(-.42,X(xt(o-.02,a-.07*r,N/4)));e.ball([F[0],F[1],F[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>nt(F,-.4),paint:E(dt.metal,1.1)})}}if(i.pockets){for(let N of[1,-1]){let F=f?o-.1*r:o-.075*r;Ot(F-.02*r,F+.095*r,N*.42,N*1,{lift:.009,paint:(M,x)=>[dt.coat,x>.8?.8:1.05],round:.12}),Ot(F+.075*r,F+.1*r,N*.4,N*1.02,{lift:.013,rows:2,paint:E(dt.trim,1)})}f||Ot(w-.06*r,w+.03*r,.45,.86,{lift:.008,paint:E(dt.coat,1.06)})}}if(i.apron){let N=f?Math.max(S+.1,o*.35):o*.56,F=f?H:(k,O)=>{let K=xt(N,a-.08*r,O),tt=H(k,X(Math.max(K,S))),Y=Me((o+.06-K)/(o*.5));return[tt[0]*(1+Y*.06),K,tt[2]+.012+Y*.012*(1+Math.sin(k*7))-Y*Y*.03]},M=(k,O)=>xt(.52,1.18,Rt(.78,.66,O))*(k*2-1),x=e.count(16,4)+2,C=e.count(20,5)+2;if(e.net({cols:x,rows:C,open:!0,from:0,to:1,rough:.001,bind:(k,O,K)=>nt(k,M(O,K)),at:(k,O)=>{let[K,tt]=[Me((k*x-1)/(x-2)),Me((O*C-1)/(C-2))],Y=k===0||k===1||O===0||O===1,Z=F(M(K,tt),f?xt(X(N),X(w+.02),tt):tt),rt=Math.hypot(Z[0],Z[2])||1,ot=Y?-.004:.012;return[Z[0]+Z[0]/rt*ot,Z[1],Z[2]+Z[2]/rt*ot]},paint:(k,O)=>[dt.apron,(.9+.12*O)*(Math.abs(k-.5)>.47?.92:1)]}),b){f||e.net({cols:30,rows:[0,.3,.7,1],bind:nt,at:(k,O)=>{let K=H(k,X(g+(O-.5)*.028*r+.005),O===0||O===1?1:1.075);return[K[0],K[1],K[2]+.004]},paint:E(dt.apron,.82)});for(let k of[1,-1])e.tube([0,.35,.7,1].map(O=>{let K=xt(a-.09*r,a+.03*r,O),tt=H(k*xt(.5,1.7,O),X(K));return[tt[0]*1.03,tt[1]+.006,tt[2]+.012*(1-O),.0085,.6]}),{cols:6,bind:oe(J.chest),paint:E(dt.apron,.85)})}}function oe(N){return()=>[[N,1]]}let Ee=.062*y*(1+T*.25),se=i.garment==="dress";for(let N of[1,-1]){let[F,M,x]=N>0?[J.legL,J.shinL,J.footL]:[J.legR,J.shinR,J.footR],C=n.hx*N,k=Z=>{let rt=Rt(l+.05*r,l-.05*r,Z[1]);return[[F,1-rt],[M,rt]]},O=se?.7:1;e.tube([[C,o-.01,0,Ee*1.12],[C,xt(o,l,.5),.004,Ee*1.02*O],[C,l,.012,Ee*.9*O],[C,xt(l,c,.5),-.004,Ee*.86*O],[C,c+.01,-.012,Ee*(se?.6:.88)]],{cols:13,rows:e.count(12,5),bind:k,paint:(Z,rt)=>[dt.legs,.72+.28*rt-(rt>.97?.3:0)],rough:.002});let K=.95*xt(1,r,.85),tt=Ts([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Y=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[x,1]],rough:.001,flip:!0,at:(Z,rt)=>{tt(rt,Y);let[ot,L]=[Math.sin(Z),Math.cos(Z)],et=rt>.4?.008*Rt(.4,1,rt):0;return[C+ot*Y[1]*K*(L<0?1.04:.95)+N*.012*Rt(.3,1,rt),(L>0?Y[2]*L**.8*K+.02:.02+L*.02)+et,(Y[0]+.004)*K]},paint:(Z,rt,ot)=>[dt.shoe,ot[1]<.016?.55:.95+.12*ce(rt,.85,.12)]}),e.tube([[C,c+.045*r,-.012,.045*K],[C,c+.01,-.01,.043*K],[C,.03,-.004,.036*K]],{cols:11,rows:b?3:[0,1],bind:()=>[[x,1]],paint:E(dt.shoe,.9)})}let Xe=i.sleeves==="rolled",Ie=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let N of[1,-1]){let[F,M,x]=N>0?[J.armL,J.foreL,J.handL]:[J.armR,J.foreR,J.handR],[C,k,O]=[s[F],s[M],s[x]],K=.05*y*(1+T*.12)*(i.shawl||i.garment==="cloak"?.86:1),tt=(ht,ft,vt)=>ht.map((Ft,ut)=>xt(Ft,ft[ut],vt)),Y=ht=>{let ft=Rt(k[1]+.045*r,k[1]-.045*r,ht[1]);return[[F,1-ft],[M,ft]]},rt=[[...[C[0]-N*.05*r,C[1]+.014*r,C[2]],.004],[C[0]-N*.026*r,C[1]-.004*r,C[2],K*.86,1.2],[...tt(C,k,.13),K*1.12,1.16],[...tt(C,k,.55),K*1.04,1.08],[...k,K*.96],...Xe?[[...tt(k,O,.1),K*1.08]]:[[...tt(k,O,.5),K*xt(.92,1.1,Ie),xt(1,1.25,Ie)],[...tt(k,O,.93),K*xt(.84,1.25,Ie),xt(1,1.6,Ie)]]];e.tube(rt,{cols:13,rows:e.count(18,6),bind:Y,rough:.002,paint:(ht,ft)=>[dt.coat,(.86+.16*Rt(0,.4,ft))*(Math.sin(ht)*N<-.3?.82:1)*(Xe&&ft>.93?1.12:1)]});let ot=rt[rt.length-1];if(b){let ht=Xe?tt(k,O,.02):tt(k,O,.78),ft=i.cuffs||i.piping||i.bands?dt.trim:dt.coat;(!Ie||i.bands)&&e.tube([[...ht,ot[3]*.985],[...tt(ht,ot.slice(0,3),.1),ot[3]*1.1],[...tt(ht,ot.slice(0,3),.95),ot[3]*1.1],[...tt(ht,ot.slice(0,3),1.04),ot[3]*.9]].map(vt=>[...vt,ot[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Y,paint:E(Xe?dt.coat:ft,1.05),rough:8e-4}),e.tube([[...ot.slice(0,3),ot[3]*.98,ot[4]??1],[...tt(ot.slice(0,3),k,.06),ot[3]*.8,ot[4]??1],[...tt(ot.slice(0,3),k,.2),.002]],{cols:13,rows:3,bind:Y,paint:E(dt.lining,.8),rough:0,inside:!0})}e.tube([[...tt(k,O,Xe?.02:.6),.034*y*(Xe?1.05:1)],[...tt(k,O,.6),.032*y],[...O,.0235*y],[O[0],O[1]-.014,O[2]+.002,.024*y]],{cols:10,rows:b?4:[0,1],bind:oe(M),paint:E(dt.skin,.96)});let L=1*xt(1,r,.75),et=-N,ct=[[O[0],O[1]+.012,O[2],.021*L,1.05],[O[0],O[1]-.024*L,O[2]+.004,.0205*L,1.75],[O[0]+et*.002,O[1]-.06*L,O[2]+.008,.019*L,2.05],[O[0]+et*.012*L,O[1]-.094*L,O[2]+.012,.0165*L,2],[O[0]+et*.028*L,O[1]-.122*L,O[2]+.012,.0125*L,1.95],[O[0]+et*.036*L,O[1]-.132*L,O[2]+.012,.003,1.6]];e.tube(ct,{cols:14,rows:e.count(12,4),bind:oe(x),rough:8e-4,paint:(ht,ft)=>[dt.skin,1-.1*Rt(.5,1,ft)*(.5+.5*Math.cos(Math.cos(ht)*9)),.25*Rt(.6,1,ft)]}),b&&e.tube([[O[0]+et*.004,O[1]-.018*L,O[2]+.02*L,.012*L],[O[0]+et*.012*L,O[1]-.045*L,O[2]+.041*L,.0125*L],[O[0]+et*.022*L,O[1]-.072*L,O[2]+.047*L,.01*L],[O[0]+et*.026*L,O[1]-.082*L,O[2]+.046*L,.002]],{cols:8,rows:7,bind:oe(x),paint:E(dt.skin,.98),rough:5e-4})}let Zt=[0,u+h*.98,.012*r],Te=h*.76,on=h*.86,he=oe(J.head),An=i.child,je=(N,F,M=0,x=1)=>{let C=Math.sqrt(Math.max(0,1-Math.abs(F)**2.25)),k=Math.cos(N),O=Math.sin(N),K=Math.atan2(O,k),tt=xt(An?.86:.74,1,Rt(-1,.05,F)),Y=O*Te*C*tt,Z=k*on*C*(k>0?xt(.93,1,Rt(-1,-.2,F)):xt(.72,1.06,Rt(-.9,.2,F)));if(x&&k>0){let ot=ce(K,0,.17)*(F<-.16?Rt(-.27,-.16,F):Rt(.3,-.16,F))*h*(An?.13:.235),L=(ce(K,.4,.2)+ce(K,-.4,.2))*ce(F,.02,.12)*h*.014,et=ce(K,0,.75)*ce(F,.27,.09)*h*.045,ct=ce(K,0,.3)*(ce(F,-.43,.05)-.8*ce(F,-.5,.03)+ce(F,-.56,.05))*h*.028,ht=ce(K,0,.4)*ce(F,-.8,.16)*h*.07,ft=(ce(K,.72,.3)+ce(K,-.72,.3))*ce(F,-.2,.2)*h*.03;Z+=ot+et+ht+ct-L+ft*.6,Y+=Math.sign(O)*ft}let rt=Math.hypot(Y/Te,Z/on,F)||1;return[Zt[0]+Y+Y/Te/rt*M,Zt[1]+F*h+F/rt*M,Zt[2]+Z+Z/on/rt*M]},kn=N=>N-.6*Math.sin(N),q=(N,F=1)=>Array.from({length:N+1},(M,x)=>-Math.cos((.02+x/N*(1-.03))*Math.PI)*F);if(e.net({cols:e.count(48,9),rows:q(b?e.count(44,8):e.count(18,6)),rough:3e-4,bind:he,at:(N,F)=>je(kn(N),F),paint:(N,F)=>{let M=kn(N),x=Math.atan2(Math.sin(M),Math.cos(M)),C=(ce(x,.4,.17)+ce(x,-.4,.17))*ce(F,.075,.075),k=b?ce(x,0,.19)*ce(F,-.5,.03):0,O=(ce(x,.62,.28)+ce(x,-.62,.28))*ce(F,-.2,.17);return[dt.skin,1-C*.2-k*.4-.22*Rt(-.6,-1,F),O*.62+C*.3+.1+ce(x,0,.16)*ce(F,-.14,.1)*.5+k*.7]}}),b)for(let N of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([M,x,C])=>[...je(N*M,x,3e-4),.0021*C*h/.13]),{cols:6,rows:10,bind:he,paint:E(dt.skin,.2),rough:0});let F=i.moustache||i.beard?1.7:1;(!i.glasses||F>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([M,x,C])=>[...je(N*M,x,5e-4),.0031*F*C*h/.13,1.2]),{cols:6,rows:9,bind:he,paint:E(dt.hair,.9),rough:0})}if(e.tube([[0,u+h*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:b?4:[0,1],bind:N=>[[J.neck,.6],[N[1]>a+.05?J.head:J.chest,.4]],paint:(N,F)=>[dt.skin,.72+.1*F]}),b&&!["bob","long"].includes(i.hair))for(let N of[1,-1]){let F=je(N*1.62,0,.004);e.ball(F,[h*.07,h*.2,h*.13],{cols:9,rows:7,turn:[.12,N*-.35,N*.12],bind:he,paint:(M,x)=>[dt.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([F[0]+N*.006,F[1]-h*.33,F[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:he,paint:E(dt.trim,1.15),rough:0})}let yn=(N,F,M,{rows:x=36,cols:C=56,paint:k,bind:O=he,low:K=-1,move:tt,rough:Y=.0018}={})=>{let Z=e.count(x,8),rt=ot=>b?ot-.42*Math.sin(ot):ot;e.net({cols:e.count(C,9),rows:q(Z).map(ot=>Math.max(K,ot)),rough:Y*(b?1:.5),bind:O,at:(ot,L)=>{ot=rt(ot);let et=Math.atan2(Math.sin(ot),Math.cos(ot)),ct=N(et,L),ht=je(ot,L,xt(-.018,typeof F=="function"?F(et,L):F,ct),0);return tt?tt(ht,et,L):ht},paint:k?(ot,L)=>(ot=rt(ot),k(Math.atan2(Math.sin(ot),Math.cos(ot)),L)):(ot,L)=>[M,.86+.16*Rt(-.2,.9,L)+.06*Math.sin(ot*13)]})},Ne=(N,F)=>{let M=Math.sin(N)*Math.sqrt(Math.max(0,1-F*F));return Math.abs(M)<.035?-1.6:Math.sin(Math.abs(M)*34+F*2)},Ue=(N,F=11)=>.0026*Math.sin(N*F+1.3*Math.sin(N*3))*(b?1:0);if(i.hair!=="none"||i.head==="none"){let N=i.hair==="none"?"short":i.hair,F=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(N==="short"&&yn((M,x)=>{let C=Math.abs(M),k=C<.95?.44+.1*Math.sin(M*1.5+.6):C<1.42?xt(.42,-.16,Rt(.95,1.3,C)):C<1.85?.2:xt(0,-.62,Rt(1.85,2.3,C));return Rt(k-.05,k+.09,x)},(M,x)=>h*F*(.11+.12*Rt(.2,.8,x)+.1*ce(M,.45,.9)*ce(x,.66,.26))+(b?.0042*Math.sin(M*7+x*6)*Rt(.98,.7,x)*Rt(.1,.5,x+Math.abs(M)*.3):0),dt.hair,{rows:42,move:(M,x,C)=>[M[0]+.01*Rt(.3,1,C),M[1],M[2]],paint:(M,x)=>[dt.hair,.88+.1*Rt(0,.9,x)+.12*Math.sin(M*7+x*6)*Rt(.98,.7,x)]}),N==="bob"||N==="long"){let M=N==="bob"?-.72:-1;yn((x,C)=>{let k=Math.abs(x),O=k<.78?.36:xt(.36,-1.2,Rt(.78,.98,k));return Rt(O-.03,O+.07,C)},(x,C)=>h*(F*.12+.1*Rt(.5,-.5,C)+.05)+Ue(x,14),dt.hair,{rows:40,low:M,move:(x,C,k)=>{let O=Rt(.55,.95,Math.abs(C)),K=Rt(0,-1,k)*O,tt=N==="bob"?.02:.85,Y=Math.sqrt(Math.max(.02,1-Math.min(0,k)**2)),Z=xt(1,Me(.95/Y,1,N==="bob"?2.4:2.1),K);return[x[0]*Z,x[1]-K*h*tt,(x[2]-Zt[2])*Z+Zt[2]-K*(N==="bob"?0:.012)]},paint:(x,C)=>[dt.hair,.9+.3*ce(C,.42,.13)+.08*Math.sin(x*14)-(C<-.93?.4:0)]})}N==="bun"&&(yn((M,x)=>{let C=Math.abs(M),k=C<1.25?xt(.5,.2,Rt(0,1.2,C)):xt(.1,-.5,Rt(1.25,2.2,C));return Rt(k-.05,k+.1,x)},(M,x)=>h*(.1+.05*ce(x,.55,.3))*F+(b?.003*Ne(M,x):0),dt.hair,{rows:44,rough:8e-4,paint:(M,x)=>[dt.hair,.9+.09*Ne(M,x)]}),e.ball([0,Zt[1]+h*.62,Zt[2]-on*1.12],[h*.42,h*.38,h*.36],{cols:14,rows:9,turn:[.5,0,0],bind:he,paint:(M,x)=>[dt.hair,.9+.12*Math.sin(M*3+x*9)]}),b&&e.tube([[-.05*r,Zt[1]+h*.8,Zt[2]-on*1.2,.002],[-.045*r,Zt[1]+h*.78,Zt[2]-on*1.2,.004],[.06*r,Zt[1]+h*.45,Zt[2]-on*1.12,.0035],[.066*r,Zt[1]+h*.43,Zt[2]-on*1.12,.002]],{cols:6,rows:5,bind:he,paint:E(dt.trim,1),rough:0})),N==="curls"&&yn((M,x)=>{let C=Math.abs(M),k=C<.9?.42:xt(.42,-.55,Rt(.9,1.3,C));return Rt(k-.06,k+.12,x)},(M,x)=>h*(F<1?.03+.3*Rt(.3,.05,x):1)*(.42+.05*Math.sin(M*7+x*5)+.05*Math.sin(x*13-M*4)),dt.hair,{rough:.006})}if(i.beard){let N=i.beard;yn((F,M)=>{let x=Math.abs(F),C=x<.36?-.4+.1*Rt(0,.36,x):xt(-.3,.18,Rt(.36,1.3,x)),k=ce(F,0,.17)*ce(M,-.5,.045);return Rt(C+.06,C-.08,M)*Rt(1.62,1.42,x)*(1-k*.9)},(F,M)=>h*(.1+.3*N*ce(M,-.75,.4))+Ue(F,17),dt.hair,{rows:40,move:(F,M,x)=>{let C=Rt(-.4,-1,x)*Rt(1.4,.5,Math.abs(M));return[F[0]*(1+.1*C),F[1]-C*h*.5*N,F[2]+C*h*.1]},paint:(F,M)=>[dt.hair,.94+.09*Math.sin(F*17+M*4)]})}if(i.moustache||i.beard)for(let N of[1,-1]){let F=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*F,-.42+(i.moustache?.03:-.05),.04,.012]].map(([M,x,C,k])=>[...je(M*N,x,C*h),k*h*F]),{cols:8,rows:e.count(8,3),bind:he,paint:E(dt.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&b){let[N,F]=[je(1.45,.2,.008),je(2,.24,.02)].map(([C,k,O])=>[-C,k,O]),[M,x]=[N.map((C,k)=>C+(N[k]-F[k])*.62),N.map((C,k)=>C+(N[k]-F[k])*.84)];e.tube([[...F,.0045],[...N,.0045],[...M,.0045]],{cols:6,rows:3,bind:he,paint:E(dt.trim,2.1),rough:0}),e.tube([[...M,.0045],[...x,8e-4]],{cols:6,rows:2,bind:he,paint:(C,k)=>[k>.9?dt.lining:dt.paper,1],rough:0})}if(i.glasses)for(let N of[1,-1]){if(!b)break;let F=je(N*.42,.06,.018),[M,x]=[h*.235,N*.24];e.tube(Array.from({length:13},(k,O)=>{let K=O/12*rn,tt=Math.cos(K)*M;return[F[0]+tt*Math.cos(x),F[1]+Math.sin(K)*M*.96,F[2]-tt*Math.sin(x)+.004,.0034]}),{cols:6,rows:26,bind:he,paint:E(dt.metal),rough:0});let C=[F[0]+N*M*Math.cos(x),F[1]+.008,F[2]-M*Math.abs(Math.sin(x))];e.tube([[...C,.003],[N*(Te+.008),Zt[1]+.012,Zt[2]+.02,.003],[N*(Te+.004),Zt[1]+.005,Zt[2]-.03,.002]],{cols:5,rows:4,bind:he,paint:E(dt.metal),rough:0}),N>0&&e.tube([[-.016,F[1]+.006,F[2]+.004,.003],[0,F[1]+.012,F[2]+.01,.003],[.016,F[1]+.006,F[2]+.004,.003]],{cols:5,rows:4,bind:he,paint:E(dt.metal),rough:0})}let gt=(N,F,M)=>{let[x,C]=[N[1]-Zt[1],N[2]-Zt[2]];return[N[0]+M*x,N[1]-F*C-M*N[0],N[2]+F*x]},Le=(N,{cols:F=30,slot:M,bind:x=he,turn:C=[0,0],squash:k=[1,1],paint:O,wave:K=()=>0,rows:tt})=>{let Y=Ts(N.map(([rt,ot,L=0])=>[rt,ot,L])),Z=[];e.net({cols:e.count(F,7),rows:tt??e.count(N.length*3.2,N.length),bind:x,rough:.0014,at:(rt,ot)=>{Y(ot,Z);let L=1+K(rt,ot);return gt([Math.sin(rt)*Z[1]*h*k[0]*L,Zt[1]+Z[0]*h,Zt[2]+Math.cos(rt)*Z[1]*h*k[1]*L+Z[2]*h],...C)},paint:O??((rt,ot)=>[M,.86+.2*ot])})};if(i.head==="flat"){Le([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:dt.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(F,M)=>[dt.accent,.78+.26*M+.05*Math.sin(F*8)]});let N=e.count(14,5);for(let F of[0,1])e.net({cols:N,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!F,rough:6e-4,bind:he,at:(M,x)=>[Math.sin(M)*h*.95,Zt[1]+h*(.52-x*.16-F*.05),Zt[2]+Math.cos(M)*h*(1+x*.4*Math.cos(M))],paint:E(dt.accent,F?.45:.9)})}if(i.head==="cap"){Le([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:dt.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(F,M)=>[dt.trim,.95]}),Le([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:dt.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(F,M)=>[dt.accent,.72+.4*M]});let N=e.count(16,6);for(let F of t>.15?[0,1]:[0])e.net({cols:N,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!F,rough:6e-4,bind:he,at:(M,x)=>{let C=.92+x*.52*Math.cos(M*.9)**.7;return gt([Math.sin(M)*h*.95*(.92+x*.1),Zt[1]+h*(.42-x*.17-(1-Math.cos(M))*.05-F*.035),Zt[2]+Math.cos(M)*h*C*1.1],-.12,0)},paint:E(dt.lining,F?.6:1.5)});b&&e.ball(gt([0,Zt[1]+h*.86,Zt[2]+h*1.2],-.12,0),[h*.13,h*.13,h*.05],{cols:10,rows:6,bind:he,paint:E(dt.metal,1.1),rough:0})}if(i.head==="toque"&&(Le([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:dt.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(N,F)=>[dt.accent,.92]}),Le([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:dt.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(N,F)=>.05*Math.sin(N*9)*ce(F,.35,.35),paint:(N,F)=>[dt.accent,.78+.26*F+.07*Math.sin(N*9)]})),i.head==="beanie"&&(Le([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:dt.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*24),paint:N=>[dt.accent,.85+.1*Math.sin(N*24)]}),Le([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:dt.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*16)}),e.ball([0,Zt[1]+h*1.36,Zt[2]-.016],[h*.22,h*.2,h*.22],{cols:9,rows:6,bind:he,paint:E(dt.trim),rough:.004})),i.head==="hat"){let N=(F,M)=>M<.4?.03*Math.sin(F*2+1):0;Le([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:dt.accent,squash:[.95,1.08],turn:[-.14,.05],wave:N,paint:(F,M)=>M>.5&&M<.66?[dt.trim,.9]:[dt.accent,M<.2?.55:.95]})}if(i.collar&&b&&e.net({cols:34,rows:7,open:!0,from:.3,to:rn-.3,rough:8e-4,bind:N=>[[J.chest,.7],[J.neck,.3]],at:(N,F)=>{let M=Math.min(N,rn-N),x=ce(M,.42,.28),C=Math.sin(F*Math.PI*.5),k=Math.sin(F*Math.PI)*.034*r;return[Math.sin(N)*(.06+C*.044)*y*1.02,a+.026*r+k-F*F*(.032+.045*x)*r,Math.cos(N)*(.056+C*(.032+.036*x))*y+.004]},paint:(N,F)=>[i.piping?dt.trim:dt.coat,.85+.22*F]}),i.scarf){let N=e.count(12,5),F=(K,tt,Y,Z,rt)=>e.net({cols:e.count(36,8),rows:N,rough:.0025,bind:ot=>[[J.neck,.45],[J.chest,.4],[J.head,.15]],at:(ot,L)=>{let et=L*rn,ct=Z*(1+.1*Math.sin(ot*5+rt)+.08*Math.sin(et*3+ot*4));return[Math.sin(ot)*(tt+Math.cos(et)*ct)*1.05,Y+Math.sin(et)*ct*1.15+.012*r*Math.sin(ot*2+rt)-.012*r*Math.cos(ot),Math.cos(ot)*(tt+Math.cos(et)*ct)*1.02-.004]},paint:(ot,L)=>[dt.accent,.84+.14*Math.cos(L*rn)+.08*Math.sin(ot*5+rt+L*12)]});F(0,.084*r,a+.02*r,.04*r,0),F(1,.074*r,a+.07*r,.034*r,2.2);let[M,x,C]=s[J.tail],k=.4*r,O=.42;e.tube([[M-.01,x+.02,C-.02,.012*r,O],[M,x-.01,C+.004,.036*r,.62],[M+.006,x-k*.4,C+.03*r,.046*r,O],[M+.01,x-k*.8,C+.028*r,.05*r,O*.8],[M+.01,x-k*.99,C+.026*r,.05*r,O*.7],[M+.01,x-k,C+.026*r,.004*r,O]],{cols:12,rows:e.count(16,6),bind:K=>{let tt=Rt(x-.12*r,x-.24*r,K[1]);return[[J.tail,1-tt],[J.tail2,tt]]},shape:(K,tt)=>1+.07*Math.sin(K*4+tt*3),paint:(K,tt)=>b&&(tt>.74&&tt<.79||tt>.84&&tt<.89)?[dt.paper,.98]:[dt.accent,.86+.14*tt]})}if(i.shawl){let N=[],F=Ts([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[xt(a,o,.4),.262,.162,.185],[xt(a,o,.64),.272,.172,.19],[xt(a,o,.655),.262,.165,.18]].map(([M,...x])=>[M,...x.map(C=>C*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(M,x)=>{F(x,N);let[C,k]=[Math.sin(M),Math.cos(M)],O=Rt(.3,1,x),K=O*(.24*r*Math.max(0,-k)**5+.13*r*ce(Math.atan2(C,k),.16,.34)-.05*r*Math.abs(C)),tt=1+O*.04*Math.sin(M*8+x*2)+.03*ce(Math.atan2(C,k)+x*.3,.2,.2);return[C*N[1]*tt,N[0]-K,k*(k>0?N[2]:N[3])*tt-.012-I*.02*(1-O*.6)]},bind:(M,x)=>{let C=Rt(xt(o,a,.3),xt(o,a,.66),M[1]),k=Rt(.35,.8,Math.abs(Math.sin(x)))*Rt(a+.03,a-.07,M[1])*.9;return[[J.chest,C*(1-k)],[J.spine,(1-C)*(1-k)],[pt(x)?J.armL:J.armR,k]]},paint:(M,x)=>{let C=b&&(x>.72&&x<.77||x>.81&&x<.9),k=Math.sin(M*24)>0;return C&&(x<.8||k)?[dt.trim,.97]:[dt.accent,.8+.2*Rt(0,.5,x)+.05*Math.sin(M*8+x*2)]}}),b)for(let M=0;M<44;M++){let x=M/44*rn,C=Math.cos(x);F(.97,N);let k=.24*r*Math.max(0,-C)**5+.13*r*ce(Math.atan2(Math.sin(x),C),.16,.34)-.05*r*Math.abs(Math.sin(x)),O=[Math.sin(x)*N[1]*.985,N[0]-k,C*(C>0?N[2]:N[3])*.985-.014],K=Rt(.35,.8,Math.abs(Math.sin(x)))*.9;e.tube([[...O,.0055],[O[0]*1.01,O[1]-.022*r,O[2]*1.01,.005],[O[0]*1.015,O[1]-.045*r,O[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[J.spine,1-K],[pt(x)?J.armL:J.armR,K]],paint:E(dt.accent,.75)})}}if(i.garment==="cloak"){let N=[],F=Ts([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[g,.255,.165,.19],[xt(o,g,.1),.275,.185,.215],[xt(o,g,.07),.262,.175,.2]].map(([M,...x])=>[M,...x.map(C=>C*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(M,x)=>{F(x,N);let C=1+.05*Rt(.3,1,x)*Math.sin(M*7+1);return[Math.sin(M)*N[1]*C,N[0],Math.cos(M)*(Math.cos(M)>0?N[2]:N[3])*C-.008]},bind:(M,x)=>{let C=Rt(xt(o,a,.3),xt(o,a,.7),M[1]),k=Math.sin(x)**2*Rt(a,a-.12,M[1])*.45;return[[J.chest,C*(1-k)],[J.spine,(1-C)*(1-k)],[pt(x)?J.armL:J.armR,k]]},paint:(M,x)=>[dt.coat,1.06-.12*x+.05*Math.sin(M*7+1)]})}if(i.satchel){let N=(.19+i.flare*.5)*y,F=o-.03*r,M=C=>[[J.pelvis,.75],[J.skirtL,.25]],x=(C,k,O,K,tt,Y,Z,rt,ot=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:M,at:(L,et)=>{let ct=et*Math.PI,[ht,ft]=[Math.sin(L),Math.cos(L)],vt=Math.sin(ct)**ot,Ft=ut=>Math.sign(ut)*Math.abs(ut)**.4;return[C+Ft(ht)*K*vt,k-Ft(Math.cos(ct))*tt,O+Ft(ft)*Y*vt]},paint:E(Z,rt)});x(N+.02*r,F-.03*r,.01,.036*r,.09*r,.12*r,dt.wood,.88),x(N+.032*r,F+.012*r,.01,.034*r,.052*r,.127*r,dt.wood,1.08),b&&e.ball([N+.068*r,F-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:M,paint:E(dt.trim,2.2),rough:0});for(let[C,k,O]of[[1.25,-.75,1],[1.9,3.85,-1]]){let K=Array.from({length:9},(tt,Y)=>{let Z=Y/8,rt=xt(F+.05*r,a+.012*r,Z),ot=H(xt(C,k,Z),X(rt),1.05);return[ot[0]+(Z<.15?.012:0),ot[1]+.008*Z,ot[2]+O*.004,.0125*r,.35]});e.tube(K,{cols:6,rows:e.count(20,8),rough:0,bind:tt=>nt(tt,0).filter(([Y])=>![J.neck,J.skirtF,J.skirtF2].includes(Y)).concat([[J.chest,.01]]),paint:E(dt.wood,.8)})}}if(i.roll){let N=d+.022*r,F=a-.155*r,M=C=>[N+.02*C,F+C*.1,C-.02],x=()=>[[J.chest,1]];e.tube([[...M(-.27),.03*r],[...M(-.26),.034*r],[...M(0),.0335*r],[...M(.33),.034*r],[...M(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:x,rough:8e-4,paint:(C,k)=>[dt.paper,.92+.08*Math.cos(C*1+1)]});for(let[C,k]of[[.34,-.05],[-.27,.05]])e.tube([[...M(C),.031*r],[...M(C+k*.1),.022*r],[...M(C+k),.012*r],[...M(C+k*1.1),.001]],{cols:14,rows:4,bind:x,rough:0,paint:(O,K)=>[K>.5?dt.lining:dt.paper,K>.3?.55:.8]});if(b)for(let C of[-.12,.2])e.tube([[...M(C),.034*r],[...M(C+.004),.037*r],[...M(C+.012),.037*r],[...M(C+.016),.034*r]],{cols:16,rows:3,bind:x,rough:0,paint:E(dt.trim,1.1)})}if(i.cup){let N=oe(J.tool),F=Ts([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),M=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:N,rough:4e-4,at:(x,C)=>(F(C,M),[Math.sin(x)*M[1],M[0],Math.cos(x)*M[1]]),paint:(x,C)=>C>.86?[dt.wood,.7]:C>.45&&C<.72?[dt.accent,.95]:[dt.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:N,paint:E(dt.paper),rough:0})}if(i.stick){let N=o*.93,F=oe(J.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-N*.5,-.01,.0115],[0,-N+.02,0,.01],[0,-N,0,.007]],{cols:8,rows:e.count(24,8),bind:F,paint:(M,x)=>[x>.96?dt.lining:dt.wood,1-.1*Math.sin(x*40)],rough:.0014})}{let N=i.child?.8:1,F=oe(J.lamp),M=e.points.length/3,x=(C,k,O=16)=>{let K=Ts(C),tt=[];e.net({cols:e.count(O,6),rows:e.count(C.length*2.4,C.length-1),bind:F,rough:4e-4,at:(Y,Z)=>(K(Z,tt),[Math.sin(Y)*tt[1]*N,tt[0]*N,Math.cos(Y)*tt[1]*N]),paint:k})};if(b&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(C=>C.map(k=>k*N)),{cols:6,rows:18,bind:F,paint:E(dt.metal,.9),rough:0}),x([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(C,k)=>[dt.metal,.75+.5*k]),x([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[dt.glass,1]),x([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(C,k)=>[dt.metal,.6+.4*k]),b)for(let C=0;C<4;C++){let k=C/4*rn+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([O,K])=>[Math.sin(k)*K*N,O*N,Math.cos(k)*K*N,.0032*N]),{cols:5,rows:4,bind:F,paint:E(dt.metal,.8),rough:0})}e.lampFrom=M}return{clay:e,J:n,stick:o*.93}}var wo=new Gt("#ffb45c"),pb=`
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
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function Rh(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Gt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:wo.clone()},uLampAt:{value:new V},...a?.uniforms};i.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${c}`,i.onBeforeCompile=u=>{Object.assign(u.uniforms,l);let h=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${pb}`).replace("#include <lights_physical_pars_fragment>",hm(Kt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",hm(Kt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var Tr;function gm(){if(Tr)return Tr;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=Me(1-n);t.set([255,255,255,255*Me(s**3.2*.75+s**14)],e*4)}return Tr=new Xn(t,i,i),Tr.magFilter=Tr.minFilter=Ye,Tr.needsUpdate=!0,Tr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),Mo=Object.keys(at).length,mb=Array.from({length:Mo},(i,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),re=(i,t=1,e=0)=>Math.sin(i*t+e),$i=(i,t)=>(re(i,.61,t)+re(i,.37,t*2.3)+re(i,.173,t*1.7))/2.2,qn=(i,t,e,n,s,r=0,o=0,a=0)=>{let l=t>0?at.Lx:at.Rx;i[l]=e,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=o,i[l+5]=a},tr=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?at.fLx:at.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Hd=(i,t,e,...n)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=xt(i[s+o],n[o]??0,r)};function um(i,t,e){let{one:n}=t;n.roll&&qn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&qn(i,-1,-.12,-.42+.012*re(e,.9),.55,-.15,.35,-.15),n.stick&&qn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?at.Rx:at.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=xt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?at.Lx:at.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)i[a+c]=xt(i[a+c],l[c],o)}}var qd={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=Me($i(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[at.hx]=.03*o,i[at.hy]=-.012-.006*Math.abs(o),i[at.pr]=.045*o,i[at.py]=-.05*o,i[at.sr]=-.06*o+.008*$i(e,s+4),i[at.sy]=.05*o+.03*$i(e*.7,s+2),i[at.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[at.pp]=n.hunch*.1;let a=$i(e*.8,s+9);i[at.ny]=.42*Math.sign(a)*er(Math.abs(a)*1.9-.25),i[at.np]=.05+.05*$i(e*.6,s+7)+n.hunch*.12,i[at.nr]=.05*$i(e*.5,s+5)-.02*o,i[at.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=Me(-o*l);qn(i,l,.13+n.belly*.06+.012*re(e,.9,l+s),-.965,.07+.02*re(e,.7,l*2+s)+n.hunch*.12,0,.12,.05),tr(i,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}um(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),l=Me(a/1.2,.35,1.6),c=t.stride/s.hip,u=.61,h=Math.cos(rn*(r-.03)),d=Math.sin(rn*(r-.06));i[at.hx]=.026*o.sway*d,i[at.hy]=-.004-.009*o.bounce*l*Math.cos(rn*2*(r-.045)),i[at.hz]=.008*Math.sin(rn*2*r),i[at.py]=-.13*c*.8*h,i[at.pr]=.045*o.sway*d,i[at.pp]=.03+n.hunch*.1,i[at.sp]=.055*l+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(rn*2*r),i[at.sy]=.24*c*.8*Math.cos(rn*(r-.06)),i[at.sr]=-.05*o.sway*d,i[at.np]=.06+n.hunch*.1-.02*Math.cos(rn*2*r-.6),i[at.ny]=.1*$i(e*.7,t.luck),i[at.nr]=.02*o.sway*d,i[at.breath]=Math.sin(e*2.2);for(let p of[1,-1]){let v=((p>0?r:r+.5)%1+1)%1,[b,m,f]=[0,0,0];if(v<u)b=c*(u/2-v),f=-.42*(1-Rt(0,.09,v))+.8*Rt(.36,u+.03,v)**1.3;else{let _=(v-u)/(1-u),S=-c*(1-u)*.8,[w,g]=[-c*u/2,c*u/2];b=(2*_**3-3*_*_+1)*w+(_**3-2*_*_+_)*S+(-2*_**3+3*_*_)*g+(_**3-_*_)*S,m=.055*o.bounce**.5*Math.sin(Math.PI*_)**1.2*(.6+.4*l),f=xt(.8,-.42,Rt(0,.85,_))}tr(i,p,-.018+.02*(o.sway-1),m,b+.015,f,.1);let y=-.52*o.swing*l**.6*Math.cos(rn*((p>0?r:r+.5)-.045))+.06,E=.965-.12*Me(y+.1)*l;qn(i,p,.12+n.belly*.07-.1*Me(y),-Math.cos(y)*E,Math.sin(y)*E+n.hunch*.1,0,.15,-.05-.2*y)}if(um(i,t,e),n.stick){let p=Math.cos(rn*(r-.05));qn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(rn*(r-.05))),.48+.16*p,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(rn*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[at.hx]*=.2,i[at.hy]=r+.09-1+.03,i[at.pr]*=.2,i[at.pp]=-.06,i[at.sp]=.1+s.hunch*.4+.02*$i(e*.6,t.luck),i[at.py]=0;let a=Me(o+.085-r-.03,0,.6),l=Math.max(0,r-o-.1);for(let c of[1,-1])tr(i,c,.03,l,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*c,l?.25+.12*re(e,1.6,c):0,.12);for(let c of[1,-1])Hd(i,t,c,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&qn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[at.hz]+=.04,i[at.sp]+=.13-t.one.hunch*.26,i[at.sy]+=-n*.24,i[at.np]=.08,i[at.ny]=n*.05,tr(i,n,.02,0,.12,0,.1),tr(i,-n,.02,0,-.13,.12,.3),qn(i,n,-.12,-.2+.012*re(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[at.sp]-=.06,i[at.sr]+=n*.05,i[at.np]=-.24,i[at.ny]=n*.22,i[at.hy]+=.006,qn(i,n,.48+.02*re(e,.8),.42+.02*re(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[at.sp]-=.07,i[at.np]=-.42+.03*$i(e,t.luck),i[at.ny]=.22*$i(e*.5,t.luck+1),i[at.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=Rt(0,.16,n)*(1-Rt(.62,.98,n));i[at.sp]=t.one.hunch*.3-.02-.08*s,i[at.hx]=.03*re(e,.785),i[at.pr]=.04*re(e,.785),i[at.sr]=-.07*re(e,.785,-.3),i[at.np]=.02-.3*s,i[at.ny]=.16*re(e,.39),i[at.nr]=.07*re(e,.785,.6),i[at.breath]=2.2*s-.6;for(let r of[1,-1])Hd(i,t,r,xt(0,.52,s),xt(-.55,-.26,s),xt(.42,.62,s)+.04*re(e,1.1,r),.35,xt(.6,1.4,s),-.2)},write(i,t,e){i[at.sp]+=.12,i[at.np]=.42,i[at.ny]=-.08,qn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=Rt(.86,1,n);qn(i,-1,xt(-.12,-.42,Me(n/.86)*(1-s))+.012*re(e,17),-.4+.012*re(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[at.sp]-=.05;for(let n of[1,-1])qn(i,n,-.1,-.5+.008*re(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=re(e,7.2);i[at.sr]+=n*.07,i[at.np]=-.08,i[at.nr]=-n*.09,qn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[at.pp]=.42,i[at.sp]=.62,i[at.np]=.75,i[at.ny]=0,i[at.sy]=0,i[at.hz]=-.1,i[at.hy]-=.015,i[at.hx]=0,i[at.pr]=0;for(let e of[1,-1])tr(i,e,0,0,0,0,.12),Hd(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[at.tip]=1,i[at.sp]=.3+.012*n,i[at.np]=.38,i[at.nr]=-.2,i[at.breath]=n*1.8,tr(i,1,.02,0,.12,.5,0),tr(i,-1,.02,0,0,.5,0),qn(i,1,-.12,.1,.86,.1,.9,0),qn(i,-1,-.3,-.36,.5,.2,.5,0)}},xm=i=>Array.from({length:i},()=>new V),[nn,ge,On,Ar,ja,Vd,dm]=xm(7),[As,Kn,Qa]=[new fn,new fn,new fn],gb=new Vt,xb=new ui,Wn=(i,t,e,n,s="YXZ")=>i.setFromEuler(xb.set(t,e,n,s));function Es(i,t,e){return ja.copy(t).negate().normalize(),Vd.copy(e).addScaledVector(ja,-e.dot(ja)).normalize(),dm.crossVectors(ja,Vd),i.setFromRotationMatrix(gb.makeBasis(dm,ja,Vd))}var Xd=class{constructor(t,e){this.one=t,this.J=e,this.luck=tl(t.seed+77)()*40,this.group=new Pe,this.bones=e.at.map((s,r)=>{let o=new ao;return o.name=Object.keys(J)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new V(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[J.armL,J.foreL,J.handL,1],[J.armR,J.foreR,J.handR,-1],[J.legL,J.shinL,J.footL,1],[J.legR,J.shinR,J.footR,-1]].map(([s,r,o,a],l)=>{let[c,u]=[n(s,r),n(r,o)],h=new V(0,0,1);return{a:s,b:r,c:o,side:a,isArm:l<2,u:c.length()*(l<2?1:1.012),l:u.length()*(l<2?1:1.012),uq:Es(new fn,c,h).invert(),lq:Es(new fn,u,h).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Mo),this.one1=new Float32Array(Mo),this.still=new Float32Array(Mo),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?er(this.lampK):0,er(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*Me(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,qd.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=Me(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let l=er(a.w)*a.k;if(l<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let u=0;u<Mo;u++)e[u]=xt(e[u],s[u],er(a.w));continue}let c=o===this.above;n.set(c?e:s),qd[a.name](n,this,r);for(let u=0;u<Mo;u++)e[u]=xt(e[u],n[u],l*(c?mb[u]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(l=>l.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,l=(m,f,y)=>{n[m].position.copy(f),n[m].quaternion.copy(y)},c=(m,f)=>nn.copy(r[m]).sub(r[f]).applyQuaternion(n[f].quaternion).add(n[f].position),u=s[at.tip],h=this.tipQ??=new fn;if(Wn(h,0,0,u*-Math.PI*.5),Wn(As,s[at.pp],s[at.py],s[at.pr]).premultiply(h),ge.set(s[at.hx]*a,r[J.pelvis].y+s[at.hy]*a,s[at.hz]*a),u<.01){let m=1/0;for(let f of[this.limbs[2],this.limbs[3]]){this.ankle(f,On);let[y,E]=[On.x-(ge.x+r[f.a].x),On.z-ge.z],_=On.y+Math.sqrt(Math.max(.01,((f.u+f.l)*.994)**2-y*y-E*E));m=m===1/0?_:-.008*Math.log(Math.exp(-m/.008)+Math.exp(-_/.008))}ge.y=Math.min(ge.y,m+r[J.pelvis].y-r[J.legL].y)}ge.y=xt(ge.y,.15*e.k*o.wide+.02,u),ge.x-=u*.3*e.k,l(J.pelvis,ge,As);let d=s[at.breath];Wn(Kn,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),n[J.spine].quaternion.copy(As).multiply(Kn),n[J.spine].position.copy(c(J.spine,J.pelvis)),Wn(Kn,s[at.sp]*.55-d*.011,s[at.sy]*.6,s[at.sr]*.5),n[J.chest].quaternion.copy(n[J.spine].quaternion).multiply(Kn),n[J.chest].position.copy(c(J.chest,J.spine)),n[J.chest].scale.set(1+d*.006,1,1+d*.012);let p=s[at.py]+s[at.sy],[v,b]=[s[at.np],s[at.ny]];this.eye.w>.001&&(b=xt(b,Me(this.eye.yaw-p,-1.25,1.25),this.eye.w),v=xt(v,Me(this.eye.pitch,-.85,.8),this.eye.w)),Wn(Kn,v,p+b,s[at.nr]+s[at.sr]*.3).premultiply(h),Qa.copy(n[J.chest].quaternion).slerp(Kn,.5),l(J.neck,c(J.neck,J.chest),Qa),l(J.head,c(J.head,J.neck),Kn),Wn(this.yawQ??=new fn,0,p,0).premultiply(h);for(let m of this.limbs){let{side:f}=m;if(m.isArm){let y=f>0?at.Lx:at.Rx;ge.set(s[y]*f,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let E=Rt(-.4,.8,s[y+1]);c(m.a,J.chest),nn.y+=E*.035*e.k+d*.0022,nn.addScaledVector(On.set(f,0,0).applyQuaternion(n[J.chest].quaternion),-E*.022*e.k);let _=f>0?this.goalL:this.goalR;_&&_.w>.001&&ge.lerp(On.copy(_.at).sub(nn),_.w),On.set(-f*.42-f*s[y+3],.3+1.4*Me(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(m,nn,ge,On),Kn.copy(n[m.b].quaternion),n[m.c].quaternion.copy(Kn).multiply(Wn(Qa,-s[y+5],-f*s[y+4],0))}else{let y=f>0?at.fLx:at.fRx;this.ankle(m,ge),Wn(Kn,s[y+3],s[y+4]*f,0),c(m.a,J.pelvis),u>0&&(Ar.set(r[m.c].x+.01*f,-a*(f<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(h).add(nn),f<0&&(Ar.y=Math.max(Ar.y,.05)),ge.lerp(Ar,u),Kn.slerp(Wn(Qa,.5,0,0).premultiply(h),u)),ge.sub(nn),On.set(f*(.12+s[y+4]*.6),.25,1).applyQuaternion(Wn(Qa,0,s[at.py]*.5,0)).normalize(),u>0&&On.lerp(Ar.set(0,.3,1).applyQuaternion(h),u),this.bend(m,nn,ge,On),n[m.c].quaternion.copy(Kn)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?at.fLx:at.fRx,l=s[a+3],c=l>0?.095*r.k:-.05*r.k,{x:u,y:h,z:d}=o[e],[p,v]=[Math.sin(l),Math.cos(l)];return n.set(u+s[a]*r.hip*t,s[a+1]*r.hip+h*v+c*p,s[a+2]*r.hip+d+c-c*v+h*p)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,l=Me(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),c=Ar.copy(n).normalize(),u=s.addScaledVector(c,-s.dot(c)).normalize(),h=(o*o-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-h*h))*(t.isArm?-1:1);r[t.a].position.copy(e);let p=r[t.b].position.copy(e).addScaledVector(c,h).addScaledVector(u,d),v=r[t.c].position.copy(e).addScaledVector(c,l),b=new V().subVectors(p,e),m=new V().subVectors(v,p);Es(r[t.a].quaternion,b,u).multiply(t.uq),Es(r[t.b].quaternion,m,u).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(I,R)=>(nn.copy(e[R].position).sub(e[I].position).applyQuaternion(As.copy(this.tipQ).invert()),Math.atan2(nn.z,-nn.y)),[l,c,u,h]=[a(J.legL,J.shinL),a(J.legR,J.shinR),a(J.shinL,J.footL),a(J.shinR,J.footR)],d=(I,R,D=130,B=15)=>{let U=`v${I}`;if(!(t>0)||t>.2){n[I]=R,n[U]=0;return}let P=Math.ceil(t/.012);for(let z=0;z<P;z++)n[U]+=((R-n[I])*D-n[U]*B)*(t/P),n[I]+=n[U]*(t/P)},p=Math.max(l,c),v=Rt(.8,1.3,p);d("f",Math.max(0,p)*xt(.9,.98,v)),d("f2",xt(Me(Math.max(u,h),0,.6)*.9,Math.max(u,h),v));let b=Math.min(l,c);d("b",xt(Math.min(0,b)*.85,.2,v)),d("b2",xt(Math.max(-.42,Math.min(0,u,h)*.55),0,v),90,12);let m=.012*re(this.time,1.7,this.luck),f=(I,R,D,B=0)=>{let U=I===J.skirtF2||I===J.skirtB2?nn.copy(s[I]).sub(s[R]).applyQuaternion(e[R].quaternion).add(e[R].position):nn.copy(s[I]).sub(s[J.pelvis]).applyQuaternion(e[J.pelvis].quaternion).add(e[J.pelvis].position);e[I].position.copy(U),Wn(e[I].quaternion,-D,this.now[at.py]*.7,B).premultiply(this.tipQ)};f(J.skirtF,J.pelvis,n.f+m),f(J.skirtB,J.pelvis,n.b-m);let y=(l+c)/2;f(J.skirtL,J.pelvis,xt(l*.42+y*.1,p*.9,v),this.now[at.pr]*.5+v*.05),f(J.skirtR,J.pelvis,xt(c*.42+y*.1,p*.9,v),this.now[at.pr]*.5-v*.05),f(J.skirtF2,J.skirtF,n.f2+m*2),f(J.skirtB2,J.skirtB,n.b2-m*2);let E=this.group.matrixWorld,_=vb.copy(E).invert(),S=(I,R,D,B,U)=>{let P=ge.copy(R).applyMatrix4(E),z=this.swing[I];(!z||!(t>0)||t>.2||z.at.distanceTo(P)>D*4+.5)&&(z=this.swing[I]={at:P.clone().setY(P.y-D),v:new V});let $=Math.max(1,Math.ceil(t/.01)),W=t/$;for(let H=0;H<$&&W>0;H++)z.v.y-=9.8*W,z.v.x+=U*re(this.time,1.3,this.luck)*W,z.v.z+=U*re(this.time,.9,this.luck+1)*W,z.v.multiplyScalar(Math.exp(-B*W)),On.copy(z.at).addScaledVector(z.v,W).sub(P).setLength(D).add(P),z.v.subVectors(On,z.at).divideScalar(W),z.at.copy(On);return Ar.copy(z.at).applyMatrix4(_).sub(R)},w=(I,R)=>{let D=I>0?J.handL:J.handR;return R.set(-I*.014,-.075*r.k,.018).applyQuaternion(e[D].quaternion).add(e[D].position)};this.palm=w;let g=w(-o.lampHand,e[J.lamp].position),T=S("lamp",g,.34,3.4,.1);if(Wn(As,0,this.now[at.py]+this.now[at.sy],0),On.set(0,0,1).applyQuaternion(As),Es(e[J.lamp].quaternion,T,On),o.scarf){let I=e[J.tail];I.position.copy(nn.copy(s[J.tail]).sub(s[J.chest]).applyQuaternion(e[J.chest].quaternion).add(e[J.chest].position));let R=new V(0,0,1).applyQuaternion(e[J.chest].quaternion),D=(W,H)=>{let X=W.dot(R);return X<H&&W.addScaledVector(R,H-X),W},B=s[J.tail].distanceTo(s[J.tail2]),U=D(S("tail",I.position,B,3,.7).clone(),.03*r.k+o.belly*.03),P=s[J.tail2].clone().sub(s[J.tail]);Es(I.quaternion,U,R).multiply(Es(Kn,P,fm).invert());let z=e[J.tail2];z.position.copy(nn.copy(P).applyQuaternion(I.quaternion).add(I.position));let $=D(S("tail2",z.position,B,3,1.2).clone(),-.01);Es(z.quaternion,$,R).multiply(Es(Kn,P.setX(0).setZ(0),fm).invert())}if(o.cup||o.stick){let I=e[J.tool];w(-1,I.position);let R=[...this.layers,...this.above].reduce((D,B)=>["write","carry","sleep"].includes(B.name)?Math.max(D,er(B.w)*B.k):D,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-Rt(.2,.6,R))),o.cup)I.position.add(nn.set(.03,.03,.02).applyQuaternion(this.yawQ)),Wn(I.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let D=r.hip*.93,B=this.layers.find(z=>z.name==="walk")?.w??0,U=Math.sin(rn*(this.phase-.1))*.17*er(B)+.05;Wn(I.quaternion,U,this.now[at.py]*.5,.05);let P=I.position.y-Math.cos(U)*D;(P<0||B<.5)&&(I.position.y-=P)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},vb=new Vt,fm=new V(0,0,1);function vm(i={}){if(i.who==="plumb")return _b(i);let{detail:t=1,pointLight:e=!1}=i,n=ub(i),{clay:s,J:r}=fb(n,t),o=new Xd(n,r),{group:a,bones:l}=o;a.name=i.who??"somebody";let c=s.slots.length,u=new sn,h=new Float32Array(c*3),d=new Float32Array(c*2),p=mm.map(H=>new Gt(n.colors[H]));for(let H=0;H<c;H++){let X=p[s.slots[H]],nt=s.shades[H];h.set([X.r*nt,X.g*nt,X.b*nt],H*3),d.set([s.slots[H]===dt.glass?1:0,s.warms[H]],H*2)}u.setAttribute("position",new Jt(s.points,3)),u.setAttribute("normal",new Jt(s.normals,3)),u.setAttribute("color",new ke(h,3)),u.setAttribute("wear",new ke(d,2)),u.setAttribute("skinIndex",new ea(s.bones,4)),u.setAttribute("skinWeight",new Jt(s.weights,4));let v=s.index.findIndex(H=>H>=s.lampFrom);u.setIndex(s.index);let b=i.material??Rh(new Ri({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),m=new oa(u,b);m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;let f=l.map(H=>new Vt().makeTranslation(H.position.clone().negate()));f[J.lamp].identity(),f[J.tool].identity(),a.add(m),m.bind(new aa(l,f),new Vt);let y=new oo(new xr({map:gm(),color:wo,blending:ms,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,l[J.lamp].add(y),y.position.y=-.17;let E=e?new Ws(wo,0,9,1.7):void 0;E&&(b.userData.dress&&(b.userData.dress.lampSelf.value=.3),l[J.lamp].add(E),E.position.y=-.17);let _={left:new Pe,right:new Pe,both:new Pe};a.add(_.left,_.right,_.both);let S={},w=!1,g=0,T,I,R,D,B=new V(1/0),U=0,P=tl(n.seed)()*90,z=(H,X)=>H.head?H.head(X):H.userData?.person?H.userData.person.head(X):H.isObject3D?H.getWorldPosition(X):X.copy(H),$={get light(){return g},set light(H){g=H,H>0&&(w=!0)},get visible(){return w},set visible(H){w=H,H||(g=0)},color:b.userData.dress?.lampColor.value??wo.clone(),pointLight:E,position:(H=new V)=>l[J.lamp].localToWorld(H.set(0,-.17,0))},W={who:i.who,group:a,mesh:m,material:b,lantern:$,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(H,X=1,{seconds:nt=.55,seat:pt}={}){if(!qd[H])throw new Error(`No pose is called ${H}`);pt!==void 0&&(o.seat=pt);let _t=o.layers.at(-1);return _t.name===H?_t.goal=X:(H==="walk"&&(o.phase=.86),o.layers.push({name:H,w:0,k:X,goal:X,seconds:nt})),W},over(H,X=1,{seconds:nt=.5}={}){for(let _t of o.above)_t.leaves=_t.name!==H;if(!H)return W;let pt=o.above.find(_t=>_t.name===H);return pt?Object.assign(pt,{goal:X,seconds:nt}):o.above.push({name:H,w:0,k:X,goal:X,seconds:nt}),W},lookAt(H){return I=H??void 0,W},reachFor(H){return R=H??void 0,W},go(H,X,nt=1.1*Math.sqrt(r.hip/.86)){return D?.done(!1),new Promise(pt=>{D={x:H,z:X,speed:nt,v:0,done:pt},W.pose("walk")})},hold(H,X="right"){let nt=S[X];return nt&&_[X].remove(nt),S[X]=H??void 0,H&&_[X].add(H),nt},hand(H,X=new V){return a.localToWorld(o.palm(H==="left"?1:-1,X))},head(H=new V){return l[J.head].localToWorld(H.set(0,r.skull*.75,0))},update(H){if(D){let[it,mt]=[D.x-a.position.x,D.z-a.position.z],wt=Math.hypot(it,mt);D.v+=Me(Math.min(D.speed,.25+wt*1.6)-D.v,-H*2.4,H*2.4);let Ut=Math.min(wt,D.v*H);if(wt>.02){let Xt=(Math.atan2(it,mt)-a.rotation.y+Math.PI*3)%rn-Math.PI;a.rotation.y+=Xt*(1-Math.exp(-H*6)),a.position.x+=it/wt*Ut,a.position.z+=mt/wt*Ut}else{let{done:Mt}=D;D=void 0,W.pose("stand",1,{seconds:.45}),Mt(!0)}}a.updateMatrixWorld();let X=nn.setFromMatrixPosition(a.matrixWorld);if(H>0&&B.x!==1/0){let it=Math.hypot(X.x-B.x,X.z-B.z)/H/a.scale.x;U=it<12?xt(U,it,1-Math.exp(-H*9)):U}B.copy(X),o.pace=W.speed??(U>.04?U:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((w?1:0)-o.lampK)*(1-Math.exp(-H*7));for(let[it,mt]of[["holdL",S.left||S.both],["holdR",S.right||S.both],["holdBoth",S.both]])o[it]+=((mt?1:0)-o[it])*(1-Math.exp(-H*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-H*5)),I){z(I,ge),a.worldToLocal(ge).sub(l[J.head].position),ge.y-=r.skull;let it=1-Math.exp(-H*7);o.eye.yaw+=(Math.atan2(ge.x,ge.z)-o.eye.yaw)*it,o.eye.pitch+=(-Math.atan2(ge.y,Math.hypot(ge.x,ge.z))-o.eye.pitch)*it}let nt=[...o.layers,...o.above].find(it=>["reach","lift","wave"].includes(it.name)&&!it.leaves),pt=!nt||nt.name==="reach"?o.giving:nt.name==="lift"?o.raises:o.waves;for(let[it,mt]of[["goalL",1],["goalR",-1]]){let wt=o[it]??={at:new V,w:0};wt.w+=((R&&nt&&mt===pt?nt.w*nt.k:0)-wt.w)*(1-Math.exp(-H*9)),R&&mt===pt&&(z(R,ge),a.worldToLocal(ge),ge.y+=.05,wt.w<.05?wt.at.copy(ge):wt.at.lerp(ge,1-Math.exp(-H*12)))}o.update(H),_.left.position.copy(o.palm(1,nn)),_.right.position.copy(o.palm(-1,nn)),_.both.position.copy(_.left.position).add(_.right.position).multiplyScalar(.5),Wn(As,0,o.now[at.py]+o.now[at.sy],0);for(let it of Object.values(_))it.quaternion.copy(As);T!==w&&(T=w,u.setDrawRange(0,w?1/0:v));let _t=o.time*1+P,Ht=g*(1+.035*Math.sin(_t*11.3)*Math.sin(_t*7.1)+.03*Math.sin(_t*3.7));b.userData.dress&&(b.userData.dress.lampLight.value=Ht,l[J.lamp].updateWorldMatrix(!1,!1),$.position(b.userData.dress.lampAt.value)),y.visible=Ht>.004,y.material.opacity=Math.min(1,Ht)*.6,E&&(E.intensity=Ht*1.5)},dispose(){u.dispose(),i.material||b.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function _b({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Pe;n.name="plumb";let s=new Pe;n.add(s);let r=i/.34,o=(P,z,$)=>{let W=Ts(P);return new ds(Array.from({length:$+1},(H,X)=>{let[nt,pt]=W(X/$);return new At(Math.max(0,pt)*r,nt*r)}),z)},a=new Ri({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};a.onBeforeCompile=P=>{P.uniforms.uFire=l,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=Rh(new Ri({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new pe(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new pe(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new pe(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let u=new pe(new fs(.0125*r,.0032*r,8,20),c);u.position.y=.136*r,s.add(u);for(let P of s.children)P.castShadow=!0;let h=new oo(new xr({map:gm(),color:wo,blending:ms,depthWrite:!1,transparent:!0,opacity:.6}));h.scale.setScalar(.62*r),s.add(h);let d=new pe(new Yn(.0011*r,.0017*r,.34*r,5,8,!0),new ki({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:ms,vertexColors:!0})),p=d.geometry.attributes.position;d.geometry.setAttribute("color",new Jt(Array.from({length:p.count},(P,z)=>{let $=Me(.5-p.getY(z)/(.34*r))**1.6;return[$,$,$]}).flat(),3)),d.position.y=.318*r,s.add(d);let v=e?new Ws(wo,2,8,1.7):void 0;v&&s.add(v);let b=1,[m,f]=["stand",1],y,E,_=t*3.7,S,w=new V(1/0),[g,T,I,R]=xm(4),D=new Pe;s.add(D);let B=1.25,U={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return b},set light(P){b=P},visible:!0,pointLight:v,position:(P=new V)=>s.getWorldPosition(P)},speed:void 0,pose(P,z=1){return m=P,f=z,U},over(P,z=1){return P&&U.pose(P,z),U},lookAt(P){return y=P??void 0,U},reachFor(P){return E=P??void 0,U},go(P,z,$=1.2){return new Promise(W=>{S={x:P,z,v:$,done:W}})},hold(P){let z=D.children[0];return D.clear(),P&&D.add(P),z},hand:(P,z=new V)=>s.localToWorld(z.set(0,-.2*r,0)),head:(P=new V)=>s.getWorldPosition(P),update(P){_+=P;let z=_;if(S){let[pt,_t]=[S.x-n.position.x,S.z-n.position.z],Ht=Math.hypot(pt,_t),it=Math.min(Ht,Math.min(S.v,Ht*2+.05)*P);if(Ht>.01)n.position.x+=pt/Ht*it,n.position.z+=_t/Ht*it;else{let{done:mt}=S;S=void 0,mt(!0)}}n.updateMatrixWorld(),nn.setFromMatrixPosition(n.matrixWorld),P>0&&w.x!==1/0&&g.lerp(ge.subVectors(nn,w).divideScalar(P).clampLength(0,6),1-Math.exp(-P*6)),w.copy(nn),I.set(.05*re(z,.7),B+.05*re(z,1.3)+.02*re(z,2.9),.05*re(z,.9,1));let[$,W,H]=[.05*re(z,1.1),.05*re(z,.8,2),1];(m==="sleep"||m==="sit")&&(I.y=xt(B,m==="sleep"?.3:.75,f)+.02*re(z,.8),H=m==="sleep"?.35+.08*re(z,.9):1),m==="bow"&&($=.75*f),m==="wave"&&(W=.45*f*re(z,7)),m==="look"&&($=-.35*f),m==="lift"&&(I.y+=.5*f),m==="reach"&&(I.z+=.35*f),m==="sing"&&(I.y+=.08*re(z,1.57),H=1+.25*re(z,1.57)),m==="write"&&(I.x+=f*(.16*re(z,.8)+.02*re(z,9)),I.z+=.2+.03*re(z,7.3),I.y-=.12,W=.12*re(z,9)),E&&I.lerp(n.worldToLocal(pm(E,R)).setY(R.y+.2*r),f),y&&(n.worldToLocal(pm(y,R)).sub(I).normalize(),$+=.22*R.z,W-=.22*R.x),ge.copy(g).applyQuaternion(n.getWorldQuaternion(As).invert()),$+=Me(ge.z*.2,-.6,.6),W-=Me(ge.x*.2,-.6,.6);let X=P>0?1-Math.exp(-P*5):1;s.position.lerp(I,X),T.x+=($-T.x)*(P>0?1-Math.exp(-P*7):1),T.z+=(W-T.z)*(P>0?1-Math.exp(-P*7):1),s.rotation.set(T.x,z*.25,T.z);let nt=b*H*(1+.03*re(z,9));l.value=nt,h.material.opacity=Me(nt)*.55,d.material.opacity=.7*Me(nt),v&&(v.intensity=2.2*nt)},dispose(){s.traverse(P=>{P.geometry?.dispose(),P.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=U,U.update(0),U}var pm=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Gd=4;var UE=`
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
vec3 lampNow() { return (boneNow(${J.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var Ch=class{position=[];kind=[];quad(t,e,n,s,r){this.position.push(...t,...e,...n,...t,...n,...s);for(let o=0;o<6;o++)this.kind.push(r)}triangle(t,e,n,s){this.position.push(...t,...e,...n);for(let r=0;r<3;r++)this.kind.push(s)}box([t,e,n],[s,r,o],a){this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],a),this.quad([s,e,n],[t,e,n],[t,r,n],[s,r,n],a),this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],a),this.quad([s,e,o],[s,e,n],[s,r,n],[s,r,o],a),this.quad([t,r,o],[s,r,o],[s,r,n],[t,r,n],a),this.quad([t,e,n],[s,e,n],[s,e,o],[t,e,o],a)}geometry(){let t=new $n;return t.setAttribute("position",new Jt(this.position,3)),t.setAttribute("kind",new Jt(this.kind,1)),t.computeVertexNormals(),t}};function yb(){let i=new Ch;i.box([-4.3,-9,-3.4],[4.3,.7,3.4],4),i.box([-4,.7,-3.1],[4,5.2,3.1],0),i.triangle([-4,5.2,3.1],[4,5.2,3.1],[0,8.6,3.1],0),i.triangle([4,5.2,-3.1],[-4,5.2,-3.1],[0,8.6,-3.1],0);for(let e of[-1,1]){let s=l=>[[e*5,4.45,l],[0,8.95,l],[0,9.45,l],[e*5,4.8500000000000005,l]],[r,o]=[s(4.1),s(-4.1)],a=(l,c,u,h,d)=>e>0?i.quad(l,c,u,h,d):i.quad(h,u,c,l,d);a(r[3],o[3],o[2],r[2],1),a(o[0],r[0],r[1],o[1],3),a(r[0],r[3],r[2],r[1],3),a(o[3],o[0],o[1],o[2],3),a(r[0],o[0],o[3],r[3],3)}i.box([1.9,6,-1.8],[3.1,10.2,-.6],4),i.box([-.75,.7,3.05],[.75,3.7,3.22],3);let t=(e,n,s,r,o=3.16)=>{i.quad([e-s,n-r,o],[e+s,n-r,o],[e+s,n+r,o],[e-s,n+r,o],2),i.box([e-s-.14,n-r-.14,o-.1],[e-s,n+r+.14,o+.1],3),i.box([e+s,n-r-.14,o-.1],[e+s+.14,n+r+.14,o+.1],3),i.box([e-s,n+r,o-.1],[e+s,n+r+.14,o+.1],3),i.box([e-s-.1,n-r-.16,o-.1],[e+s+.1,n-r,o+.26],3),i.box([e-.05,n-r,o-.05],[e+.05,n+r,o+.06],3),i.box([e-s,n-.05,o-.05],[e+s,n+.05,o+.06],3)};t(-2.35,2.75,.78,.82),t(2.35,2.75,.78,.82),t(0,6.3,.5,.5);for(let e of[-1,1]){let n=e*4.04,s=[[n,2,.8],[n,2,-.8],[n,3.6,-.8],[n,3.6,.8]];i.quad(...e>0?s:s.reverse(),2)}i.box([-1.2,-9,3.2],[1.2,.5,4.6],4),i.box([-3.8,.2,3.3],[-1.7,.95,4],3);for(let e=0;e<3;e++)i.box([-4.9,.3+e*.75,-2.6],[-4.05,.95+e*.75,1.6-e*.4],3);return i.geometry()}var bb=`varying vec3 p, n, o; varying float k, on; flat varying float luck;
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
}`,So=(i,t=!0)=>{let e=new di(new Float32Array(i*4),4);return t?e.setUsage(xo):e};function Mb(){let i=new Ch,t=8,e=n=>{let s=n/t*9-4.5,r=Math.abs(s)/4.5;return{x:s*(1+.04*r),wide:1.55*(1-r**2.6)+.03,top:.95+.75*r**2.4,low:-.7+.5*r**3}};for(let n=0;n<t;n++){let[s,r]=[e(n),e(n+1)];for(let o of[1,-1]){let[a,l]=[[[s.x,s.low,o*s.wide*.55],[r.x,r.low,o*r.wide*.55]],[[s.x,s.top,o*s.wide],[r.x,r.top,o*r.wide]]],c=[[s.x,s.top,o*s.wide*.86],[r.x,r.top,o*r.wide*.86]],u=[[s.x,.25,o*s.wide*.6],[r.x,.25,o*r.wide*.6]],h=(d,p,v,b,m)=>o>0?i.quad(d,p,v,b,m):i.quad(b,v,p,d,m);h(a[0],a[1],l[1],l[0],0),h(l[0],l[1],c[1],c[0],3),h(c[0],c[1],u[1],u[0],3),h(u[0],u[1],[r.x,.25,0],[s.x,.25,0],3)}}return i.box([-1.6,.75,-1.1],[-1,.9,1.1],3),i.box([1.5,.75,-1.05],[2.1,.9,1.05],3),i.box([1.72,.3,-.09],[1.9,6.4,.09],3),i.box([1.1,5.6,-.06],[1.75,5.72,.06],3),i.box([.86,4.75,-.22],[1.3,5.4,.22],2),i.box([.82,5.4,-.26],[1.34,5.52,.26],5),i.geometry()}var Ih=i=>ym(i,yb(),({isBoat:t})=>!t),_m=i=>ym(i,Mb(),({isBoat:t})=>t,"float a = sin(time * .8 + spot.x) * .05; q.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); q.y += sin(time * 1.1 + spot.z) * .16;");function ym(i,t,e,n=""){let s=i.length,[r,o]=[So(s,!1),So(s)];i.forEach((l,c)=>{r.array.set([l.x,l.y,l.z,e(l,c)?l.size:0],c*4),o.array.set([l.turn,l.luck,1,.9+l.luck*.25],c*4)}),t.setAttribute("spot",r),t.setAttribute("look",o),t.instanceCount=s;let a=new pe(t,new ye({uniforms:{...De},vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck; uniform float time;
void main(){
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  o = position; k = kind; luck = look.y; on = look.z; n = normal; vec3 q = position * vec3(1., look.w, 1.); ${n}
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:bb}));return a.frustumCulled=!1,{mesh:a,light:(l,c)=>(o.array[l*4+2]=c,o.needsUpdate=!0)}}var wb={transparent:!0,blending:Xs,blendSrc:zi,blendDst:zi},Sb=()=>{let i=new $n;return i.setAttribute("position",new ke(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=0,i};function bm(i){let t=Sb(),[e,n]=[So(i),So(i)];t.setAttribute("spot",e),t.setAttribute("tint",n);let s=new pe(t,new ye({...wb,depthWrite:!1,vertexShader:`attribute vec4 spot, tint; varying vec2 u; varying vec3 c;
void main(){ u = position.xy; c = tint.rgb; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w; q.z += spot.w * 1.; gl_Position = projectionMatrix * q; if (tint.r + tint.b < .002) gl_Position = vec4(2.); }`,fragmentShader:"varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float g = pow(1. - r, 2.6) + .5 * exp(-r * r * 90.); gl_FragColor = vec4(c * g, 0.); }"}));s.frustumCulled=!1;let r=0;return{mesh:s,begin:()=>r=0,put(o,a,l,c,u,h,d){r>=i||(e.array.set([o,a,l,c],r*4),n.array.set([u,h,d,0],r*4),r++)},end(){t.instanceCount=r,e.needsUpdate=n.needsUpdate=!0}}}function Mm(i){let t=[new ds([[.02,0],[.6,0],[.62,.15],[.5,.9],[.42,1.5],[.38,1.95],[.28,2.26],[0,2.42]].map(([o,a])=>new At(o,a)),12),new zs(.34,12,9).translate(0,2.72,.04),new zs(.39,12,8,0,Math.PI*2,0,1.5).rotateX(-.35).translate(0,2.78,-.02)].map(o=>o.toNonIndexed()),e=new $n;for(let[o,a]of[["position",3],["normal",3]])e.setAttribute(o,new Jt(t.flatMap(l=>[...l.attributes[o].array]),a));e.setAttribute("kind",new Jt(t.flatMap((o,a)=>Array(o.attributes.position.count).fill(a)),1));let[n,s]=[So(i.length),So(i.length)];i.forEach(({x:o,y:a,z:l,size:c,luck:u,isBoat:h},d)=>{if(h)return n.array.set([o-.5,a+.5,l+.2,c*.78],d*4),s.array.set([u,0,1,0],d*4);n.array.set([o-(1.1+u*1.2)*c,a+.3*c,l+5.1*c,c*(.72+u*.22)],d*4),s.array.set([u,0,1,0],d*4)}),e.setAttribute("spot",n),e.setAttribute("look",s),e.instanceCount=i.length;let r=new pe(e,new ye({uniforms:{...De},side:Mn,vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying vec4 l; varying float k; uniform float time;
void main(){ o = position; k = kind; l = look; n = normal; vec3 q = position; q.x += q.y * .03 * sin(time * .8 + look.x * 50.); q.y += look.y; p = q * spot.w + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 p, n, o; varying vec4 l; varying float k; ${Ii}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  vec3 h = fract(l.x * vec3(7.3, 13.7, 29.1));
  vec3 col = k < .5 ? mix(vec3(.10,.07,.07), vec3(.34,.24,.20), h) : k < 1.5 ? mix(vec3(.52,.36,.28), vec3(.24,.14,.10), h.x) : mix(vec3(.07,.06,.06), vec3(.36,.33,.30), h.y);
  vec3 c = col * fallsOn(p, N, .3) * 1.5 + pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  c += col * vec3(1.,.55,.21) * l.z * (.30 + .70 * max(dot(N, normalize(vec3(.55, .35, .75))), 0.)) * .55;
  gl_FragColor = vec4(c, 1.);
}`}));return r.frustumCulled=!1,{mesh:r,set(o,a,l){s.array[o*4+1]=a,s.array[o*4+2]=l,s.needsUpdate=!0}}}var _n=4,we={x:-250,y:9,z:560},[$t,ne,Re,Ce]=[0,1,2,3],Rr=4,nr=(i=0,t=0,e=0)=>new V(i,t,e),Ir=(i,{rough:t=.85,metal:e=0,carve:n=.5,grain:s=1,rim:r=1.2,...o}={})=>Rh(new Ri({color:i,roughness:t,metalness:e,...o}),{carve:n,grain:s,rim:r}),Cr=Ir("#6d4a33",{rough:.62}),Ji=Ir("#3c2a22",{rough:.7}),Zi=Ir("#2b2c33",{rough:.5,metal:.4}),Eb=Ir("#1d2338",{rough:.62,carve:.8,rim:1.1}),Tb=Ir("#c47a35",{rough:.8,carve:.15}),wm=Ir("#f2b13c",{rough:.3,metal:.35,carve:0,grain:.3,emissive:"#7a4405",emissiveIntensity:.55}),Ab=Ir("#8d93b8",{rough:.35,metal:.5,carve:0,grain:.3}),Rb=new ki({color:new Gt(3,1.75,.72)});function ve(i,t,{at:e=[0,0,0],turn:n=[0,0,0],to:s}={}){let r=new pe(i,t);return r.position.set(...e),r.rotation.set(...n),r.castShadow=r.receiveShadow=!0,s?.add(r),r}var Bn=(i,t,e)=>new ks(i,t,e),Cb={wide:{step:[2.5,.6,.22],half:.95,barrel:.78,stairs:3,box:[1.52,.02,.2],size:1},tall:{step:[1.3,1.3,.42],half:.62,barrel:-.62,stairs:5,box:[.52,0,.52],size:.74}},Ib=({step:[i,t,e]})=>[0,1,2,3].map(n=>nr((n-1.5)*i,(3-n)*t,(n-1.5)*e));function Lb({half:i},t){let[e,n]=[215,90],s=new fi(30,13,e,n).rotateX(-Math.PI/2),{position:r}=s.attributes,[o,a]=[t[0],t[3]],l=c=>{if(c<o.x-i)return[o.y+tn((o.x-i-c)/5)*2.2,o.z];if(c>a.x)return[a.y-tn((c-a.x-6.5)/2.4)*5,a.z];let u=t.findLastIndex(v=>v.x<=c+.001);if(u<0)return[o.y,o.z];let[h,d]=[t[u],t[Math.min(3,u+1)]],p=d===h?0:(c-h.x)/(d.x-h.x);return[ee(h.y,d.y,p),ee(h.z,d.z,p)]};for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getZ(c),[d,p]=l(u),v=Math.max(0,h-p-.75),b=Math.max(0,p-1-h),m=bo(u*.42+9,h*.42,6)-.3,f=fe(.25+v*.6+b*.5);r.setX(c,u+(xn(u*.9,h*.9+5)-.5)*.5*f),r.setY(c,Math.max(-6,d-.42+m*1.9*f-v*(.9+.8*xn(u*.7,3.3))-b*.7))}return s.computeVertexNormals(),ve(s,Eb)}function Sm(i,t=1.7){let e=new Pe,n=hn(Math.round(i*900)),s=Math.round(i*2/.24);for(let r=0;r<s;r++){let o=i*2/s;ve(Bn(o-.018,.06,t+(n()-.5)*.07),r%3?Cr:Ji,{at:[-i+o*(r+.5),-.03+(n()-.5)*.012,0],turn:[0,(n()-.5)*.012,0],to:e})}for(let r of[-1,1])ve(Bn(i*2+.06,.13,.1),Ji,{at:[0,-.13,r*(t/2-.06)],to:e});for(let r of[-1,1])for(let o of[-1,1])ve(Bn(.13,3.4,.13),Ji,{at:[r*(i-.08),-1.75,o*(t/2-.12)],to:e});return e}function Pb(){let i=new Pe;ve(new Yn(.035,.045,2.3,10),Ji,{at:[0,1.15,0],to:i}),ve(Bn(.34,.045,.045),Ji,{at:[.13,2.2,0],to:i});let t=new Pe;t.position.set(.27,1.96,0),i.add(t);let e=ve(new Yn(.075,.06,.2,12),Rb.clone(),{to:t});e.castShadow=!1;for(let s of[-.12,.12])ve(new Yn(.1,.09,.03,12),Zi,{at:[0,s,0],to:t});ve(new da(.1,.09,12),Zi,{at:[0,.18,0],to:t});let n=new Ws("#ffac55",0,46,1.7);return n.position.set(0,-.02,.16),t.add(n),{group:i,lamp:t,glass:e,light:n,is:0,wanted:0}}var Em={high:.66,wide:.25};function Db(){let i=new Pe,t=[[.2,0],[.235,.16],[.25,.33],[.235,.5],[.205,.65],[0,.65]].map(([e,n])=>new At(e,n));ve(new ds(t,20),Cr,{to:i});for(let e of[.13,.5])ve(new fs(.238,.014,6,24),Zi,{at:[0,e,0],turn:[Math.PI/2,0,0],to:i});return i}function Tm(i=.27,t=.135){let e=new zs(1,40,26),{position:n}=e.attributes;for(let s=0;s<n.count;s++){let[r,o,a]=[n.getX(s),n.getY(s),n.getZ(s)],l=o>0?Math.max(0,Math.cos(r*7.4))**9*.16*o:0;n.setXYZ(s,r*i,(o>0?o*.9-l:o*.5)*t,a*t)}return e.computeVertexNormals(),ve(e,Tb)}function Nb(i){let t=new Pe,e=new lo(i);return e.colorSpace=Pn,ve(Bn(.46,.46,.03),Cr,{at:[0,.27,-.02],to:t}),ve(new fi(.4,.4),new Ri({map:e,roughness:.9}),{at:[0,.27,.001],to:t}).castShadow=!1,t.rotation.x=-.16,t}var Ph={wide:.88,high:.5,deep:.46};function Ub(){let i=new Pe,{wide:t,high:e,deep:n}=Ph;ve(Bn(t+.1,.06,n+.1),Cr,{at:[0,-.03,0],to:i});for(let o of[-1,1])ve(Bn(.07,1.1,n),Ji,{at:[o*(t/2-.04),-.6,0],to:i});ve(Bn(t,.04,n),Ji,{at:[0,.02,0],to:i});for(let o of[-1,1])for(let a of[-1,1])ve(Bn(.035,e,.035),Zi,{at:[o*(t/2-.017),e/2,a*(n/2-.017)],to:i});for(let o of[-1,1])ve(Bn(t,.03,.035),Zi,{at:[0,e-.015,o*(n/2-.017)],to:i});let s=new Yn(.011,.011,e,8);for(let o of[-.31,-.2,.2,.31])ve(s,Zi,{at:[o,e/2,n/2-.017],to:i});for(let o of[-1,1])for(let a of[-.1,0,.1])ve(s,Zi,{at:[o*(t/2-.017),e/2,a],to:i});let r=new Pe;r.position.set(0,e+.005,-n/2),ve(Bn(t+.05,.05,n+.05),Cr,{at:[0,.025,n/2],to:r});for(let o of[-.29,.29])ve(Bn(.05,.056,n+.06),Zi,{at:[o,.027,n/2],to:r});return i.add(r),{group:i,lid:r}}function Fb(i){let t=new Pe,e=ve(new Yn(.155,.155,.07,36),Ab,{turn:[Math.PI/2,0,0],to:t});e.castShadow=!0;let n=new Ri({map:i,emissive:"#ffffff",emissiveMap:i,emissiveIntensity:.3,roughness:.8});ve(new ua(.13,36),n,{at:[0,0,.037],to:t}).castShadow=!1;let s=new Pe;ve(new fs(.085,.022,8,20,Math.PI),Zi,{at:[0,.07,0],to:s});for(let r of[-1,1])ve(new Yn(.022,.022,.1,8),Zi,{at:[r*.085,.03,0],to:s});return s.position.y=.12,t.add(s),{group:t,bow:s,material:n}}var Ob=18,Yd=.15,Lh=.056,Bb=[{who:"ida",props:!1,turn:.5},{seed:9,props:!1,turn:.22,look:{garment:"coat",head:"beanie",hair:"bob",beard:0,belly:0,hunch:0,scarf:!0,shawl:!1,height:1.68,colors:{coat:"#3f7f56",accent:"#e0c690",legs:"#2b3b3a",skin:"#c98860",hair:"#3a2419"}}},{seed:33,props:!1,turn:-.12,look:{garment:"jacket",hem:.72,flare:.035,belt:!1,collar:!0,head:"hat",hair:"short",beard:0,belly:.4,hunch:0,scarf:!1,shawl:!1,height:1.76,colors:{coat:"#3a6ea5",accent:"#a5432f",legs:"#33364a",skin:"#8a5436",hair:"#2c1a14"}}},{who:"tomas",props:!1,turn:-.42}];function Am(i,t,e){let n=new Pe;n.scale.setScalar(_n),n.position.set(we.x,we.y,we.z),i.add(n);let s=new ga("#7d8ad6","#2b2230",.9),r=(_,S)=>(_.castShadow=!0,_.shadow.mapSize.set(1024,1024),Object.assign(_.shadow.camera,{left:-S,right:S,top:S*.8,bottom:-S*.8,near:10,far:320}),_.shadow.normalBias=.12,_.shadow.radius=4,_.target.position.set(we.x+4,we.y+4,we.z),i.add(_,_.target),_);r(new ho("#ffd0a0",1.5),34).position.set(we.x-60,we.y+66,we.z+110);let a=r(new ho("#b9a2ff",0),34);a.position.set(we.x+80,we.y+90,we.z-110),i.add(s);let l=Bb.map(({turn:_,...S})=>{let w=vm(S);return w.turn=w.turnTo=_,n.add(w.group),w}),c=l.map(()=>n.add(Db()).children.at(-1)),u=l.map(()=>Pb());n.add(...u.map(_=>_.group));let h=new Pe;ve(Bn(1.3,.06,.62),Cr,{at:[0,.79,0],to:h}),ve(Bn(1.34,.12,.04),Ji,{at:[0,.72,.3],to:h});for(let _ of[-.58,.58])for(let S of[-.24,.24])ve(Bn(.07,.78,.07),Ji,{at:[_,.39,S],to:h});for(let[_,S,w,g]of[[.12,.88,-.1,.3],[.44,.88,-.02,-.3],[.28,.88,.18,.05],[.28,1.06,.03,.5]]){let T=Tm();T.position.set(_,S,w),T.rotation.y=g,h.add(T)}let d=Nb(t);d.position.set(-.36,.82,.02),d.visible=!1,h.add(d),n.add(h);let p=Object.fromEntries(Object.entries(Cb).map(([_,S])=>{let w=Ib(S),g=new Pe;g.add(Lb(S,w)),w.forEach((B,U)=>{let P=Sm(S.half);if(P.position.copy(B),g.add(P),U===3){let H=Sm(1);H.position.set(B.x+S.half+1.02,B.y,B.z),g.add(H);return}let z=w[U+1],$=B.x+S.half,W=z.x-S.half;for(let H=1;H<=S.stairs;H++){let X=H/(S.stairs+1),nt=Math.max(.3,(W-$)/S.stairs+.04);ve(Bn(nt,.07,.95),H%2?Cr:Ji,{at:[ee($,W,X),ee(B.y,z.y,X)-.03,ee(B.z,z.z,X)],to:g})}}),n.add(g);let T=(B,U,P)=>({x:we.x+B*_n,y:we.y+U*_n,z:we.z+P*_n}),[I,R]=[w[0],w[3]],D=Ih([{...T(I.x-S.half-1.5,I.y-.3,I.z-2.9),size:2.5,turn:.1,luck:.3},{...T(R.x+S.half+4.4,R.y-.3,R.z-3.4),size:2.4,turn:-.12,luck:.7}]);return i.add(D.mesh),D.light(0,.42),D.light(1,.42),[_,{layout:S,spots:w,own:g,huts:D.mesh}]})),v,b=Array.from({length:Ob},()=>{let _=ve(new Yn(Yd*.985,Yd,Lh*.74,28),wm,{to:n});return ve(new fs(Yd*.8,.011,6,28),wm,{at:[0,Lh*.37,0],turn:[Math.PI/2,0,0],to:_}),_.visible=!1,{mesh:_,owner:void 0,place:0,turn:Math.random()*6}}),m=new lo(e);m.colorSpace=Pn,m.anisotropy=8;let f=[$t,ne,Re].map(()=>{let _={...Ub(),lock:Fb(m),is:0,wanted:0,lift:1,isOpen:!0,shine:0,rattle:0,place:nr()};return Object.assign(_.lock,{is:0,wanted:0,bowIs:0,isOpen:!1,way:void 0}),n.add(_.group,_.lock.group),_}),y=Tm(.3,.15);l[Ce].hold(y,"both"),y.position.set(0,.02,.1);let E={group:n,people:l,lanterns:u,coins:b,code:d,boxes:f,get spots(){return v.spots},get half(){return v.layout.half},lay(_){v=p[_?"tall":"wide"];for(let g of Object.values(p))g.own.visible=g.huts.visible=g===v;let{spots:S,layout:w}=v;l.forEach((g,T)=>{g.guest||(g.group.position.copy(S[T]),c[T].position.set(S[T].x+w.barrel,S[T].y,S[T].z+.42),u[T].group.position.set(S[T].x-(w.half-.12)*Math.sign(w.barrel),S[T].y,S[T].z-.62),u[T].group.scale.x=Math.sign(w.barrel))}),f.forEach((g,T)=>g.place.set(...w.box).add(S[T])),h.position.set(S[3].x+w.half+.72,S[3].y,S[3].z+.1),l[$t].guest&&E.visit(!0)},at(_,S=0,w=0,g=0){let T=v.spots[_];return{x:we.x+(T.x+S)*_n,y:we.y+(T.y+w)*_n,z:we.z+(T.z+g)*_n}},pile:_=>b.filter(S=>S.owner===_),till(_,S=0){let{x:w,y:g,z:T}=c[_].position;return{x:we.x+w*_n,y:we.y+(g+Em.high+S)*_n,z:we.z+T*_n}},deal(_,{drops:S=!1,only:w}={}){if(!w)for(let g of b)g.owner=g.way=void 0;_.forEach((g,T)=>{if(!(w&&!w.includes(T))){for(let I of E.pile(T))I.owner=void 0;b.filter(I=>I.owner===void 0).slice(0,g).forEach((I,R)=>Object.assign(I,{owner:T,place:R,way:S?{t:-R*.09,seconds:.4,from:void 0}:void 0}))}})},give(_,S,w=1/0,{seconds:g=.75,apart:T=.07,onLand:I=()=>{}}={}){let R=E.pile(_).sort((B,U)=>U.place-B.place).slice(0,w),D=E.pile(S).length;return R.forEach((B,U)=>Object.assign(B,{owner:S,place:D+U,way:{t:-U*T,seconds:g,from:B.mesh.position.clone(),onLand:()=>I(U)}})),R.length*T+g},visit(_){let S=l[$t];if(S.guest=_,!_)return E.lay(v===p.tall);S.group.position.set(v.spots[3].x+v.layout.half+1.72,v.spots[3].y,v.spots[3].z+.12)},lockAt:_=>f[_].lock.group.getWorldPosition(nr()),overBox(_,S=0){let{x:w,y:g,z:T}=f[_].place;return{x:we.x+w*_n,y:we.y+(g+(Ph.high+S)*v.layout.size)*_n,z:we.z+T*_n}},showLock(_){let{lock:S}=f[Re];S.held=nr(..._),S.isOpen=!1,S.wanted=1},handOutLock(_){let S=f[Re].lock.held??f[Re].lock.from,{lock:w}=f[_];Object.assign(w,{held:void 0,from:S,isOpen:!0,wanted:1,is:_===Re?w.is:1,way:{t:0}})},box(_,{isThere:S,isOpen:w,isLocked:g}){let T=f[_];S!==void 0&&(T.wanted=T.lock.wanted=S?1:0),w!==void 0&&(T.isOpen=w),g!==void 0&&(T.lock.isOpen=!g)},handOver(){let[_,S]=[l[$t],l[Ce]],w=n.worldToLocal(y.getWorldPosition(nr()));S.hold(null,"both"),n.add(y),E.loafWay={t:0,from:w,done:()=>(_.hold(y,"both"),y.position.set(0,.02,.1))}},loaf:(_=nr())=>y.getWorldPosition(_),update(_,S,w){a.intensity=7*w,l.forEach((R,D)=>{if(!R.group.visible)return;let B=R.guest?void 0:v.spots[D];R.back=Je(R.back??0,R.backTo??0,_,3.2),B&&R.group.position.set(B.x,B.y,B.z-R.back*.75),R.now=Je(R.now??R.turn,R.turnTo,_,4.5),R.group.rotation.y=R.now,R.update(_)}),u.forEach((R,D)=>{R.is=Je(R.is,R.wanted,_,3.5);let B=R.is*(1+.05*Math.sin(S*9+D*2)*Math.sin(S*4.1+D));R.light.intensity=46*B,R.glass.material.color.setRGB(.06+3*B,.05+1.75*B,.05+.72*B),R.lamp.rotation.z=Math.sin(S*1.3+D)*.05});let{size:g}=v.layout;f.forEach((R,D)=>{let{group:B,lid:U,lock:P,place:z}=R;R.is=Je(R.is,R.wanted,_,7),R.lift=Je(R.lift,R.isOpen?1:0,_,9),R.shine=Je(R.shine,0,_,1.3),R.rattle=Math.max(0,R.rattle-_),B.visible=R.is>.02,B.position.copy(z),B.scale.setScalar(Math.max(.001,R.is*g)),U.rotation.x=-1.75*R.lift,P.is=Je(P.is,P.wanted,_,7),P.bowIs=Je(P.bowIs,P.isOpen?1:0,_,16),P.bow.position.y=.12+.07*P.bowIs,P.bow.rotation.y=.9*P.bowIs,P.material.emissiveIntensity=.3+.7*R.shine,P.group.visible=P.is>.02&&(B.visible||!!(P.held||P.way));let $=nr(0,Ph.high-.1,Ph.deep/2+.05).multiplyScalar(g).add(z),W=g;if(P.held)P.group.position.copy(v.spots[Ce]).add(P.held),W=1.45;else if(P.way){P.way.t+=_/.95;let X=Fn(fe(P.way.t));P.group.position.copy(v.spots[Ce]).add(P.from).lerp($,X),P.group.position.y+=Math.sin(X*Math.PI)*.5,W=ee(1.45,g,X),P.way.t>=1&&(P.way=void 0)}else P.group.position.copy($);let H=Math.sin(R.rattle*42)*Math.min(1,R.rattle*2.5);P.group.rotation.set(0,0,H*.28),U.rotation.x-=Math.abs(H)*.05,P.group.scale.setScalar(Math.max(.001,P.is*W))});let T=(R,D,B)=>{if(R>=Rr){let{x:$,y:W,z:H}=f[R-Rr].place;return[$+(D%2?.215:-.215)*g,W+(.04+Lh*(Math.floor(D/2)+.5))*g,H+.02*g]}let{x:U,y:P,z}=c[R].position;return[U+Math.sin(B*5)*.03,P+Em.high+Lh*(D+.5),z+Math.cos(B*5)*.03]};for(let R of b){let{mesh:D,owner:B,place:U,way:P}=R;if(D.visible=B!==void 0&&!(P&&!P.from&&P.t<0),B===void 0)continue;let z=T(B,U,R.turn);if(D.scale.setScalar(Je(D.scale.x,B>=Rr?g:1,_,6)),P){P.t+=_/P.seconds;let $=fe(P.t),W=P.from??nr(z[0],z[1]+.9,z[2]),H=P.from?Fn($):$*$;D.position.set(ee(W.x,z[0],H),ee(W.y,z[1],H)+(P.from?Math.sin($*Math.PI)*.55:0),ee(W.z,z[2],H)+(P.from?Math.sin($*Math.PI)*.45:0)),D.rotation.set(P.from?Math.sin($*Math.PI)*1.3:0,R.turn,P.from?$*Math.PI*2:0),$>=1&&(R.way=void 0,P.onLand?.())}else D.position.set(...z),D.rotation.set(0,R.turn,0)}let{loafWay:I}=E;if(I){I.t+=_/1.1;let R=fe(I.t),D=l[$t].group.position;y.position.set(ee(I.from.x,D.x-.3,Fn(R)),ee(I.from.y,D.y+.8,Fn(R))+Math.sin(R*Math.PI)*.22,ee(I.from.z,D.z+.3,Fn(R))),R>=1&&(E.loafWay=void 0,I.done())}}};return E}var Rm=[46,26,40],Eo={time:De.time,wet:De.wet,eye:De.eye,blur:{value:1},shape:{value:new At},turn:{value:new qt}};function Cm(i){let t=hn(3),e=new $n;e.setAttribute("position",new ke(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=Float32Array.from({length:i*4},(r,o)=>o%4<3?t()*Rm[o%4]:t());e.setAttribute("spot",new di(n,4)),e.instanceCount=i;let s=new pe(e,new ye({uniforms:Eo,side:Mn,transparent:!0,depthTest:!1,depthWrite:!1,blending:Xs,blendSrc:zi,blendDst:ya,vertexShader:`attribute vec4 spot; uniform float time, blur, wet; uniform vec3 eye; uniform vec2 shape; uniform mat3 turn;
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
}`}));return s.frustumCulled=!1,s}var Dh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kb=new ps(-1,1,1,-1,0,1),$d=class extends sn{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},zb=new $d,Nh=class{constructor(t){this._mesh=new pe(zb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Uh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Im={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var To=class i extends Dh{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new pn(r,o,{type:cn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new pn(r,o,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Im;this.highPassUniforms=La.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=La.clone(Uh.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:Uh.vertexShader,fragmentShader:Uh.fragmentShader,premultipliedAlpha:!0,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new ki,this._fsQuad=new Nh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ye({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};To.BlurDirectionX=new At(1,0);To.BlurDirectionY=new At(0,1);var Hb=document.querySelector("#storm"),Oe=new ch({canvas:Hb,powerPreference:"high-performance",antialias:!1});Oe.outputColorSpace=mr;Oe.setClearColor(0,0);Oe.autoClear=!1;var _e=new Sn(46,1,1,9e3),mi=new Sn(46,1,1,9e3),Lr=new Bi,Oh=new Bi,Bh=new Bi,Jd=new Bi,Vb=new Bi,Dm=new Bi;Dm.add(Cm(innerWidth<700?2600:5200));var Zd=new pe(new fi(2,2));Zd.frustumCulled=!1;var Gb=new ps(-1,1,1,-1,0,1),Wb="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",Pr=i=>new pn(4,4,{type:cn,...i}),il=Pr({samples:4,depthTexture:new Ai(4,4,ni)}),Kd=Pr({depthBuffer:!1}),zh=Pr({depthBuffer:!1}),jd=Pr({}),Qd=Pr({depthBuffer:!1}),kh=Pr({depthBuffer:!1}),tf=Pr({depthBuffer:!1});Sr.mirror.value=jd.texture;Sr.sky.value=zh.texture;var ef=(i,t,e={})=>new ye({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:Wb,fragmentShader:i,...e}),Nm=ef(`varying vec2 uv_; uniform sampler2D picture; uniform vec2 dot_;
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
    float into = smoothstep(${Ms-170}., ${Ms+30}., p.y + (wisp - .75) * 210.);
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
    c += lampIs[i] * mix(vec3(.80,.72,1.), VIOLET, clamp(q / 200., 0., .9)) * s * thick * exp(-q * .0016) * (.35 + .65 * wet) * smoothstep(${Ms+260}., ${Ms-60}., lampAt[i].y);
  }
  vec4 f = texture2D(flashes, uv_);
  c = c * (1. - clamp(f.a, 0., 1.)) + f.rgb;
  gl_FragColor = vec4(c, 1.);
}`,{...De,picture:{value:il.texture},depth:{value:il.depthTexture},clouds:{value:zh.texture},flashes:{value:Qd.texture},back:{value:new Vt},thick:{value:.1}}),Ao=new To(new At(256,256),.4,.72,1),sl={picture:{value:kh.texture},drops:{value:tf.texture},clock:{value:0},light:{value:1},shape:{value:1},wideGlow:{value:new V}},qb=ef(`varying vec2 uv_; uniform sampler2D picture, drops; uniform float clock, light, shape; uniform vec3 wideGlow;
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
}`,sl),el=1,nl=1;function Um({W:i,H:t,ratio:e}){[el,nl]=[i,t],Oe.setPixelRatio(e),Oe.setSize(el,nl,!1);let[n,s]=[Math.round(el*e),Math.round(nl*e)];for(let l of[il,Qd,kh,tf])l.setSize(n,s);jd.setSize(Math.round(n*.4),Math.round(s*.4));let r=Math.min(.5,470/Math.max(n,s)),[o,a]=[Math.round(n*r),Math.round(s*r)];Kd.setSize(o,a),zh.setSize(o,a),Nm.uniforms.dot_.value.set(1/o,1/a),Ao.setSize(n>>1,s>>1),Qs.shape.value.set(n,s),Qs.thin.value=e,Eo.shape.value.set(n,s),sl.shape.value=el/nl,_e.aspect=el/nl}var Fm=new Set,Fh=(i,t)=>{Fm.has(i)||(Zd.material=i,Oe.setRenderTarget(t),Oe.render(Zd,Gb))},Pm=new Vt().makeScale(1,-1,1),Xb=new Vt().makeScale(-1,1,1);function Om(i){_e.updateProjectionMatrix(),_e.updateMatrixWorld(),De.eye.value.copy(_e.position);let t=new Vt().multiplyMatrices(_e.matrixWorld,_e.projectionMatrixInverse);Ya.uniforms.back.value.copy(t),Ya.uniforms.frame.value=(Ya.uniforms.frame.value+1)%64,Lm.uniforms.back.value.copy(t),Sr.skyBy.value.multiplyMatrices(_e.projectionMatrix,new Vt().extractRotation(_e.matrixWorldInverse)),Eo.turn.value.setFromMatrix4(_e.matrixWorld),Fh(Ya,Kd),Fh(Nm,zh),mi.projectionMatrix.multiplyMatrices(Xb,_e.projectionMatrix),mi.projectionMatrixInverse.copy(mi.projectionMatrix).invert(),mi.matrixWorldInverse.multiplyMatrices(_e.matrixWorldInverse,Pm),mi.matrixWorld.copy(mi.matrixWorldInverse).invert(),mi.matrixAutoUpdate=mi.matrixWorldAutoUpdate=!1,Sr.mirrorBy.value.multiplyMatrices(mi.projectionMatrix,_e.matrixWorldInverse).multiply(Pm),Oe.setRenderTarget(jd),Oe.clear();for(let e of Lr.children)e.userData.thin?.(.35);Oe.render(Lr,mi);for(let e of Lr.children)e.userData.thin?.(1);Oe.render(Oh,mi),Qs.depth.value=null,Qs.isMirror.value=1,Oe.render(Bh,mi),Qs.isMirror.value=0,Oe.setRenderTarget(il),Oe.clear(),Oe.render(Lr,_e),Oe.render(Jd,_e),Oe.render(Oh,_e),Qs.depth.value=il.depthTexture,Oe.setRenderTarget(Qd),Oe.clear(),Oe.render(Bh,_e),Oe.render(Vb,_e),Fh(Lm,kh),Fm.has(Ao)||Ao.render(Oe,null,kh,i,!1),Oe.setRenderTarget(tf),Oe.clear(),Oe.render(Dm,_e),Fh(qb,null)}var Bm={en:{title:"The Flash Runs Back",slow:"You want to buy bread with bitcoin. The next page of the book comes in about ten minutes, and it has room for only a few thousand payments. For the whole world.",idea:"So small payments are passed along from hand to hand, between people who have set some bitcoin aside for it. Only much later is it written into the book. That is called Lightning.",problem:"But the people in between are strangers. What if one of them simply keeps the money?",stepOne:"Tom\xE1s, the baker, thinks of a secret word. And he hands out a lock that only this word can open.",stepTwo:"Ida puts the money for the bread into a box with that lock. The next one does the same with a box of their own, all the way to Tom\xE1s.",stepThree:"Tom\xE1s opens the last box with his word, and is paid. Now the one before him knows the word too, opens the next box, and so on, back to Ida.",safe:"Without the word, no box opens. So nobody can run off with the money. And if somebody drops out, each box goes back to whoever filled it.",quick:"You notice nothing of all this. You scan, a few seconds, and it is paid.",take:"You can pay through strangers without having to trust them.",next:"And who gets to see what you buy?",s1:"A word and a lock",s2:"Money in locked boxes",s3:"The word runs back",cues:{page:"The next page",room:"it has room",world:"For the whole",aside:"people who",later:"Only much",name:"That is called",keep:"one of them",lock:"And he hands",only:"only this word",another:"The next one",learns:"Now the one",run:"nobody can run",drops:"if somebody",back:"each box",scan:"You scan",few:"a few",paid:"it is paid"},ida:"Ida",tomas:"Tom\xE1s, baker",stranger:"a stranger",page:"The next page of the book",book:"The book",minutes:"in about 10 minutes",full:"full",bread:"Ida\u2019s bread",waits:"has to wait",aside:"set aside for this",written:"written down, much later",keeps:"keeps it",nothing:"gets nothing",secret:"his secret word",fill:"Put the money in",paid:"paid",extra:"one coin more",shut:"stays shut",gone:"drops out",returned:"back with Ida",scan:"Scan to pay",wait:"One moment",done:"Paid",pool:["cinnamon","driftwood","lullaby","thimble","buttermilk","marmalade","sparrow","moonrise","chestnut","windmill","sourdough","nutmeg","feather","honeycomb","rosemary","starfish"],truth:["The baker\u2019s word stands for a real secret: 32 random bytes, made on your device. The lock is its fingerprint (a SHA-256), and the sign on it is drawn from that. At every box the word was really checked against the lock before a coin moved. The boxes, the coins, the phone and its code are only drawn.","In the real network, computers do all this for people, usually in a few seconds. Each one on the way knows only its two neighbours. How much they keep for passing a payment on is up to them. One coin each is here so that you can see it.","The bright part of a lightning flash really runs from the ground up into the cloud, at about a third of the speed of light. The charge flows down, the light climbs. Here it is slowed down very much.","Nobody here had to be good or to be trusted. Each did what was good for them, and it held. Adam Ferguson saw in 1767 that much of what holds us together was made by people and planned by nobody.","One honest limit: it needs a way with enough money on it, and somebody at home at the other end. If not, it fails and nobody has paid. In a bad case the money stays locked in for hours or days, until the time of the lock has run out and each box goes back."]},de:{title:"Der Blitz l\xE4uft zur\xFCck",slow:"Du willst Brot mit Bitcoin bezahlen. Die n\xE4chste Seite im Buch kommt in etwa zehn Minuten, und auf sie passen nur ein paar Tausend Zahlungen. F\xFCr die ganze Welt.",idea:"Kleine Zahlungen gehen deshalb von Hand zu Hand, \xFCber Leute, die daf\xFCr etwas Bitcoin beiseitegelegt haben. Ins Buch geschrieben wird erst viel sp\xE4ter. Das Ganze hei\xDFt Lightning.",problem:"Nur sind die Leute dazwischen Fremde. Was, wenn einer von ihnen das Geld einfach beh\xE4lt?",stepOne:"Tom\xE1s, der B\xE4cker, denkt sich ein geheimes Wort aus. Und er verteilt ein Schloss, das nur dieses Wort \xF6ffnet.",stepTwo:"Ida legt das Geld f\xFCr das Brot in eine Kiste mit diesem Schloss. Der N\xE4chste macht dasselbe mit einer eigenen Kiste, bis hin zu Tom\xE1s.",stepThree:"Tom\xE1s \xF6ffnet die letzte Kiste mit seinem Wort und bekommt sein Geld. Jetzt kennt auch der vor ihm das Wort, \xF6ffnet die n\xE4chste Kiste, und so weiter, zur\xFCck bis zu Ida.",safe:"Ohne das Wort geht keine Kiste auf. Also kann auch keiner mit dem Geld abhauen. Und steigt einer aus, geht jede Kiste an den zur\xFCck, der sie gef\xFCllt hat.",quick:"Du merkst von alldem nichts. Du scannst, ein paar Sekunden, und es ist bezahlt.",take:"Du kannst \xFCber Fremde bezahlen, ohne ihnen vertrauen zu m\xFCssen.",next:"Und wer bekommt zu sehen, was du kaufst?",s1:"Ein Wort und ein Schloss",s2:"Geld unter Verschluss",s3:"Das Wort l\xE4uft zur\xFCck",cues:{page:"Die n\xE4chste Seite",room:"auf sie passen",world:"F\xFCr die ganze",aside:"\xFCber Leute",later:"Ins Buch",name:"Das Ganze",keep:"einer von ihnen",lock:"Und er verteilt",only:"nur dieses Wort",another:"Der N\xE4chste",learns:"Jetzt kennt",run:"Also kann",drops:"Und steigt",back:"geht jede Kiste",scan:"Du scannst",few:"ein paar",paid:"es ist bezahlt"},ida:"Ida",tomas:"Tom\xE1s, B\xE4cker",stranger:"ein Fremder",page:"Die n\xE4chste Seite im Buch",book:"Das Buch",minutes:"in etwa 10 Minuten",full:"voll",bread:"Idas Brot",waits:"muss warten",aside:"daf\xFCr beiseitegelegt",written:"aufgeschrieben, viel sp\xE4ter",keeps:"beh\xE4lt es",nothing:"bekommt nichts",secret:"sein geheimes Wort",fill:"Geld hineinlegen",paid:"bezahlt",extra:"eine M\xFCnze mehr",shut:"bleibt zu",gone:"steigt aus",returned:"wieder bei Ida",scan:"Scannen und zahlen",wait:"Einen Moment",done:"Bezahlt",pool:["Zimtstern","Treibholz","Wiegenlied","Fingerhut","Buttermilch","Marmelade","Spatz","Mondschein","Kastanie","Windm\xFChle","Sauerteig","Muskat","Feder","Honigwabe","Rosmarin","Seestern"],truth:["Hinter dem Wort des B\xE4ckers steckt ein echtes Geheimnis: 32 zuf\xE4llige Bytes, entstanden auf deinem Ger\xE4t. Das Schloss ist sein Fingerabdruck (ein SHA-256), und das Zeichen darauf ist daraus gezeichnet. An jeder Kiste wurde das Wort wirklich am Schloss gepr\xFCft, bevor eine M\xFCnze flog. Die Kisten, die M\xFCnzen, das Handy und sein Code sind nur gezeichnet.","Im echten Netz erledigen das Computer f\xFCr die Leute, meist in wenigen Sekunden. Wer unterwegs weiterreicht, kennt nur seine beiden Nachbarn. Wie viel er daf\xFCr beh\xE4lt, bestimmt er selbst. Hier ist es je eine M\xFCnze, damit man es sieht.","Der helle Teil eines Blitzes l\xE4uft wirklich vom Boden hinauf in die Wolke, mit rund einem Drittel der Lichtgeschwindigkeit. Die Ladung flie\xDFt hinunter, das Licht klettert hinauf. Hier ist er stark verlangsamt.","Niemand musste hier gut sein, und niemand musste vertrauen. Jeder tat, was ihm selbst n\xFCtzt, und es trug. Adam Ferguson sah schon 1767, dass vieles, was uns zusammenh\xE4lt, von Menschen gemacht und von niemandem geplant ist.","Und ehrlich: Es braucht einen Weg, auf dem genug Geld liegt, und am anderen Ende jemanden, der da ist. Sonst klappt es nicht, und niemand hat bezahlt. Im schlechten Fall liegt das Geld Stunden oder Tage fest, bis die Zeit des Schlosses abl\xE4uft und jede Kiste zur\xFCckgeht."]}};var nf={en:{slow:9.95,idea:11.14,problem:4.92,stepOne:6.72,stepTwo:8.17,stepThree:10.8,safe:9.06,quick:4.67,take:2.97,next:2.21},de:{slow:8.39,idea:9.11,problem:4.61,stepOne:5.9,stepTwo:6.66,stepThree:9.35,safe:7.71,quick:4.3,take:3.03,next:1.95}};var hl=Math.min(innerWidth,innerHeight)<600,{sin:si,max:vi,min:Do,hypot:zm,random:Lo,abs:Wh,PI:ul}=Math,$b=5,Zb=[$t,ne,Re,Ce],Bo=new Ga(4,[[$t,ne],[ne,Re],[Re,Ce]],()=>.5);for(let i of Bo.channels)i.money={[i.a]:100,[i.b]:100};for(let i of Bo.fee)Object.assign(i,{base:1,part:0});var _i={word:Ld()};_i.lock=Pd(_i.word);_i.steps=Bo.along(Zb,$b);var xi=_i.steps.map(({amount:i})=>i);V0(_i.lock);G0(_i.lock);var Hm=Ih(jt),Vm=_m(jt),Rs=bm(700),Gm=Mm(jt),rl=new Float32Array(jt.length).fill(9),No=new Th(1,Er.map(([i,t])=>[Bd(jt[i]),Bd(jt[t])])),ie=new Eh(0),Yt=Am(Lr,yh,Cd),{people:$e,lanterns:Po}=Yt;Lr.add(sm(jt),rm(jt,hl?3400:6500),Hm.mesh,Vm.mesh,Gm.mesh);Oh.add(Rs.mesh);Bh.add(ie.mesh,No.mesh);Jd.add(om());var Co=hn(2009),ll=new Ga(jt.length,Er,Co),Dr=new Float32Array(jt.length).fill(1),ol=new Float32Array(jt.length).fill(1),Jb=jt.map(({luck:i})=>.35+i*.8),Wm=34,qm=Math.tan(Wm*ul/360)*2,Kb=()=>lt.isTall?[.2,.63]:lt.H<480?[.15,.62]:[.17,.7];function Io(i,t,e,n,s=0){let[r,o]=Kb(),a=vi((n-e)/(o-r),(t-i)/(lt.W/lt.H)),l=(o-r)*a-(n-e),[c,u]=[(i+t)/2,e-l/2+(o-.5)*a],h=[we.x+c*_n,we.y+u*_n,we.z+s*_n];return{at:[h[0],h[1]+.9,h[2]+a*_n/qm],to:h,fov:Wm,tall:a}}var Ve=i=>Yt.spots[i],$h={all:()=>Io(Ve(0).x-Yt.half-.1,Ve(3).x+Yt.half+.5,Ve(3).y,Ve(0).y+1.7),first:()=>sf(0),second:()=>sf(1),third:()=>sf(2),baker:()=>Io(Ve(3).x-1.1,Ve(3).x+1.7,Ve(3).y,Ve(3).y+2.05,Ve(3).z),counter:()=>Io(Ve(3).x-.75,Ve(3).x+Yt.half+2.25,Ve(3).y,Ve(3).y+2.1,Ve(3).z),calm:()=>lt.isTall?Io(Ve(1).x-.9,Ve(3).x+3.15,Ve(3).y,Ve(1).y+1.8):Io(Ve(0).x+.8,Ve(3).x+4,Ve(3).y,Ve(0).y+1.6),sky:()=>lt.isTall?{at:[we.x+14,24,776],to:[we.x+26,190,80],fov:58}:{at:[we.x+52,34,740],to:[we.x+72,176,80],fov:58},bay:()=>lt.isTall?{at:[-10,330,700],to:[16,112,-60],fov:60}:{at:[-86,236,800],to:[-50,104,0],fov:55}},sf=i=>Io(Ve(i).x-.95,Ve(i+1).x+.95,Ve(i+1).y,Ve(i).y+1.7),df=()=>lt.H/$h.all().tall<88,cl=(i,t="all")=>df()?i:t,qe={at:new V,to:new V,fov:50,shake:0},jn={from:void 0,name:"all",k:1};function ai(i,t=0){if(i===jn.name&&jn.k>=1)return lt.wait(0);jn={from:t?{at:qe.at.clone(),to:qe.to.clone(),fov:qe.fov}:void 0,name:i,k:t?0:1};let e=jn;return t?lt.during(ze?t*.8:t,n=>e===jn&&(e.k=n)):void 0}var Nr=new V;function jb(i){let t=$h[jn.name](),e=Fn(jn.k);qe.at.fromArray(t.at),qe.to.fromArray(t.to),qe.fov=t.fov,jn.from&&jn.k<1&&(qe.at.lerpVectors(jn.from.at,Nr.copy(qe.at),e),qe.to.lerpVectors(jn.from.to,Nr.copy(qe.to),e),qe.fov=ee(jn.from.fov,t.fov,e)),_e.position.copy(qe.at);let n=vi(.06,qe.at.distanceTo(qe.to)*.0016);ze||(_e.position.x+=(si(i*.31)+.5*si(i*.73+1))*n*1.6,_e.position.y+=(si(i*.27+2)+.5*si(i*.61))*n,_e.position.x+=si(i*41)*qe.shake*n,_e.position.y+=si(i*37+1)*qe.shake*n),_e.position.y=vi(_e.position.y,6),_e.fov=qe.fov,_e.lookAt(qe.to),_e.updateProjectionMatrix(),_e.updateMatrixWorld()}var li=({x:i,y:t,z:e})=>(Nr.set(i,t,e).project(_e),{x:(Nr.x*.5+.5)*lt.W,y:(.5-Nr.y*.5)*lt.H}),ff=({x:i,y:t,z:e})=>_n*lt.H/(2*Math.tan(_e.fov*ul/360)*Nr.set(i,t,e).distanceTo(_e.position)),Uo=(i,t,e,n=.4,s=0)=>()=>{let r=Yt.at(i,t,e,n),o=fe(ff(r)/128,.78,1.25),{x:a,y:l}=li(r);return{x:a,y:l-s*o,k:o}},Xm=(i,t,e)=>()=>{let[n,s,r]=[i(),t(),Fn(e())];return{x:ee(n.x,s.x,r),y:ee(n.y,s.y,r)-si(r*ul)*34,k:ee(n.k,s.k,r)}},Is={light:0,wanted:0,at:{x:-126,y:632,z:80}},al=[],Ro=(i,t,e,n=[1,.95,1.1])=>e>.003&&al.push({at:i,size:t,strong:e,tint:n}),Qb=(i,t,e)=>i>t?0:.3+.9*Math.exp(-(t-i)/(e*.22))+.55*Math.exp(-(t-i)/e),Ki={value:0,last:-9};function tM(i,t,e){let n=!ze&&i>Ki.value+.25&&e-Ki.last>1.1;n&&(Ki.last=e);let s=n||e-Ki.last<.09?60:ze?.9:1.6;return Ki.value=i>Ki.value?Do(i,Ki.value+s*t):vi(i,Ki.value-(ze?.8:2.4)*t),Ki.value}var Hh=0,gi={t:3,at:{x:0,y:900,z:-1400},light:0,wanted:0};function eM(i,t){al=[],Is.light=Je(Is.light,Is.wanted,i,2.2),Ro(Is.at,60,Is.light*(.85+.15*si(t*2.1)*si(t*.9))*.95),gi.t-=i*(.3+.7*Do(1,Wh(ji.now))),gi.t<0&&(gi.t=2.4+Co()*4,gi.at={x:-1500+Co()*2600,y:780+Co()*350,z:-900-Co()*900},gi.wanted=(ze?1.6:3.4)*(.5+Co()*.6));let e=vi(0,gi.light);gi.wanted=Je(gi.wanted,0,i,ze?.8:2.4),gi.light=Je(gi.light,gi.wanted,i,6),Ro(gi.at,160,e*3*ir.wet);let n=0,{back:s,bright:r,faint:o,out:a,long:l,tail:c}=ie.state;if(ie.isMet){if(r>.004&&s>0){for(let[h,d]of[[.9,2.4],[.72,1.5],[.45,.8],[.2,.6],[.02,.5]]){let p=Qb(l*h,s,c)*r;p>0&&Ro(ie.place(l*h),34,p*d*cf.value),n+=p*d/5}s<l&&Ro(ie.place(s),16,r*.9)}o>.05&&a>0&&Ro(Ym(a),12,o*.1)}for(let h of pf)Ro(h.at,h.size,h.strong,h.tint),n+=h.strong*.05;let u=tM(n,i,t);cf.value=n>.001?fe(u/n,.02,1):1,Hh=u*.017+e*.0016,De.glow.value.set(Hh*.92,Hh*.86,Hh*1.1),al.sort((h,d)=>d.strong-h.strong),De.lampCount.value=Do(Jn,al.length);for(let h=0;h<Jn;h++){let d=al[h];d&&De.lampAt.value[h].set(d.at.x,d.at.y,d.at.z,d.size),De.lampIs.value[h].set(...d?d.tint.map(p=>p*d.strong):[0,0,0])}return Vh.value=Je(Vh.value,1.5/(1+u*.42),i,u>.6?7:.9),sl.light.value=Vh.value,Ao.strength=Je(Ao.strength,sr.length>5?.24:.4,i,1.5),sl.wideGlow.value.copy(De.glow.value).multiplyScalar(2.2),fe(u)}var cf={value:1},Vh={value:1.5},pf=[],ji={now:1,wanted:1,soon:5},ir={wet:.55,wanted:.55},Gh=(i,t=5)=>Object.assign(ji,{wanted:i,soon:t}),Fo=[],km=i=>(Fo.find(t=>t.y<=i)??Fo.at(-1)).out,Ym=i=>Fo.findLast(t=>t.out<=i)??Fo[0],nM=i=>(ie.path.findLast(t=>t.y<=i)??ie.path[0]).back;async function iM(){let i=$h.all(),t=i.at[0]+(lt.isTall?.27:.195)*qm*(lt.W/lt.H)*(i.at[2]-80);for(let e=5;!ie.isMet;e++){Is.at={x:t+24,y:632,z:80},Fo=[],ie.begin({from:Is.at,to:{x:t,y:0,z:80},cell:13,seed:e,pull:.5,sharp:2.3,most:1450}),ie.state.faint=0;let n=()=>ie.growth.distance(ie.tip)<22;await lt.until(()=>{ie.grow(9);let{x:s,y:r,z:o}=ie.tip;return Fo.push({x:s,y:r,z:o,out:ie.length}),n()||ie.growth.sites.length>=1440}),n()&&ie.meet()}ie.state.out=0}async function sM(i,t){let e=ie.state.out||km(230),n=i<=0?ie.length:km(i);ie.state.tail=420;let s=0;await lt.during(t,r=>{let o=Math.floor(r*9)/9;if(ie.state.out=ee(e,n,ze?r:o+(r-o)*.25),ie.state.faint=Je(ie.state.faint,1,1/60,2),o!==s){s=o;let{x:a,y:l}=li(Ym(ie.state.out));be.step(a/lt.W,l/lt.H,Zm)}}),ie.state.out=n}function rM(i,t){let e=vi(0,ie.state.back),n=i>=600?ie.state.long*1.04:nM(i);return lt.during(t,s=>ie.state.back=ee(e,n,tn(s)))}var qh=new Map;function oM({channel:i,from:t},e){let{id:n}=i,s=qh.get(n),r=(e.bright??0)*3+(e.faint??0);s&&s.weight>r||qh.set(n,{weight:r,state:{...e,isTurned:i.a===t?0:1}})}var aM=({channel:i,from:t},e)=>No.place(i.id,i.a===t?e:1-e);function lM(i,{out:t,back:e=0,faint:n=0,bright:s=0,isTurned:r}){let o=No.long[i],a=vi(3,Math.ceil(o/16));for(let l=0;l<=a;l++){let c=l/a,u=r?c*o:(1-c)*o,h=(u<=e?s*.34:0)+(o-u<=t?n*.045:0);h>.004&&wh.put(No.place(i,c),h*cf.value)}}var hf=i=>No.long[i.channel.id];function cM(i){i.steps.forEach((t,e)=>{let n=hf(t),s=fe(i.at-e)*n*1.02,r=fe(i.back-(i.steps.length-1-e))*n*1.02;s>0&&oM(t,{out:s,back:r,faint:i.faint*Xh*(i.back>0?.6:1),bright:r>0?i.bright*Xh:0,tail:n*1.6,warm:i.warm})})}var uf=0,$m=0,Xh=0,Oo=0,rf=0,sr=[];function hM(i,t){if(i===t||sr.length>(hl?34:60))return;let{steps:e}=ll.search(i,t,1e3+Math.floor(Lo()**3*4e6));if(!e||e.length>14)return;let n=Ld(),s=Pd(n);if(!e.every(r=>ll.lock(r,s)))return void e.forEach(r=>ll.giveBack(r));sr.push({steps:e,word:n,at:0,back:0,bright:0,faint:.55,warm:Lo()**2*.9,t:0,opened:0})}function uM(){let i=Math.floor(Lo()*jt.length),t=jt.map((e,n)=>n).filter(e=>e!==i&&(Lo()<.12||zm(jt[e].x-jt[i].x,jt[e].z-jt[i].z)<420));t.length&&hM(i,t[Math.floor(Lo()*t.length)])}function of(i,t){if(!ll.open(t,i.word))throw new Error("A promise stayed shut for the right word")}function dM(i){for(rf+=i*Oo;rf>1;rf--)uM();let t=ze?.55:1;Xh=Je(Xh,jn.name==="bay"?1:.22,i,.4);let e=0;for(let n of sr){let{steps:s}=n;if(n.at<s.length)n.at=Do(s.length,n.at+i*1150*t/hf(s[Math.floor(n.at)]));else if(n.back<s.length){n.bright=.34;let r=Math.floor(n.back),o=s[s.length-1-r];for(;n.opened<r;n.opened++)of(n,s[s.length-1-n.opened]);if(n.opened===r&&(of(n,o),n.opened++,ol[o.to]=2,rl[o.to]=0,uf>(r===0?.03:.075)&&(uf=0,be.paid(jt[o.to].y/300,li(jt[o.to]).x/lt.W,.07))),n.back=Do(s.length,n.back+i*1900*t/hf(o)),n.back===s.length)for(;n.opened<s.length;n.opened++)of(n,s[s.length-1-n.opened]);e<6&&(e++,pf.push({at:aM(o,1-(n.back-r)),size:-22,strong:.36,tint:[1,.95,1.1]}))}else n.t+=i,n.bright=.34*vi(0,1-n.t/.55)**1.4,n.faint=.55*vi(0,1-n.t/.5);cM(n)}for(let n=sr.length-1;n>=0;n--)sr[n].t>.55&&(sr.splice(n,1),$m++)}var Zm=0,lt=E0({resize(i){Um(i),Yt.lay(lt.isTall)},step(i,t){Zm=t,ji.now=Je(ji.now,ji.wanted,i,ji.soon),ir.wet=Je(ir.wet,ir.wanted,i,.7),De.time.value+=i*ji.now,De.wet.value=ir.wet,Eo.blur.value=Wh(ji.now)*.017,qe.shake=Je(qe.shake,0,i,2.6),jb(t),be.weather(ji.now,ir.wet),uf+=i,qh.clear(),pf=[],dM(i),Yt.update(i,t,eM(i,t)),ie.show(),wh.begin(),Er.forEach((e,n)=>{let s=qh.get(n);s&&lM(n,s.state),(s||af.has(n))&&No.tell(n,s?s.state:{}),s?af.add(n):af.delete(n)}),wh.end(),fM(i,t),q0(lt.W,lt.H,lt.H*(lt.isTall?.74:lt.H<480?.75:.82))},draw:i=>lt.isBlind||Om(i)}),af=new Set,Tn=L0(lt,Nt,Bm,()=>W0()),rr=C0(lt,Nt,Tn,nf),{tell:ts}=rr,or=(i,t)=>{let e=Tn.of(i),n=e.indexOf(Tn.of("cues")[t]);if(n<0)throw new Error(`${i} does not say ${t}`);return .3+n/e.length*nf[Tn.language][i]},ri=(i,t,e=0)=>lt.wait(vi(0,or(i,t)-e)),oi="";function fM(i,t){Rs.begin();let e=lt.isTall?1.25:1,n=s=>fe(zm(s.x-qe.at.x,s.y-qe.at.y,s.z-qe.at.z)/420,.02,1);jt.forEach((s,r)=>{let o=Dr[r];Dr[r]=Je(Dr[r],ol[r]*Jb[r],i,3),ol[r]=Je(ol[r],Do(ol[r],1.35),i,.8),Wh(o-Dr[r])>.002&&(s.isBoat?Vm:Hm).light(r,Dr[r]),rl[r]+=i,Gm.set(r,rl[r]<.9?Wh(si(rl[r]/.45*ul))*.55*(1-rl[r]):0,.35+Dr[r]*.8);let a=Dr[r]*(.93+.07*si(t*3+r*9))*n(s)*.7;if(s.isBoat){let[l,c]=[Math.cos(s.turn)*1.08*s.size,si(s.turn)*1.08*s.size],u=s.y+(5.1+si(De.time.value*1.1+s.z)*.16)*s.size;Rs.put(s.x+l,u,s.z-c,12*e,.55*a,.27*a,.085*a),Rs.put(s.x+l,u,s.z-c,20,.12*a,.055*a,.016*a);return}for(let l of[-1,1])Rs.put(s.x+l*2.35*s.size,s.y+2.75*s.size,s.z+3.6*s.size,9*e,.34*a,.155*a,.045*a);Rs.put(s.x,s.y+3*s.size,s.z+5*s.size,24,.085*a,.036*a,.01*a)});for(let s of Po){if(s.is<.01)continue;let{x:r,y:o,z:a}=s.light.getWorldPosition(Nr);Rs.put(r,o,a,3.6,.26*s.is,.14*s.is,.048*s.is),Rs.put(r,o,a,11,.035*s.is,.017*s.is,.006*s.is)}Rs.end()}var un=(i,t)=>$e[i].lookAt(t===void 0?null:$e[t]);function Zh(i,t,e=1.1){let n=Yt.at(t,0,1,.3);$e[i].reachFor(new V(n.x,n.y,n.z)),$e[i].pose("reach",.85,{seconds:.35}),lt.wait(e).then(()=>$e[i].pose("stand",1,{seconds:.5}))}function mf(i,t=!0){let e=$e[i];if(Po[i].wanted=t?1:0,t){e.group.visible=!0,e.back=1,e.backTo=0,e.turnTo=e.turn,lt.during(.35,n=>e.group.scale.setScalar(vi(.001,tn(n))));return}e.turnTo=e.turn+ul,e.backTo=1}var Ls=[],Yh=i=>(Ls[i]??=js("name",Uo(i,0,-.17,.95),{text:()=>Tn.of(["ida","stranger","stranger","tomas"][i]),lean:[-1,1.2,-1.2,1][i]}),Ls[i]),Qi=(i,t,e="",n={})=>js(`note ${e}`,i,{text:()=>Tn.of(t),lean:Lo()*3-1.5,...n}),lf=i=>Uo(i,0,lt.H<480?.7:.8,.5),Jm=i=>()=>({...li(Yt.lockAt(i)),k:.3}),Ur=i=>li(Yt.at(i)).x/lt.W,Jh=(i,t)=>()=>{let e=Yt.till(i,0),n=fe(ff(e)/128,.78,1.25),{x:s,y:r}=li(e);return{x:s,y:r+t*n,k:n}},pM=()=>Tn.of("pool")[_i.word[0]%Tn.of("pool").length],Kh=i=>t=>be.coin(t,li(Yt.at(i)).x/lt.W);async function mM(){oi="slow",$e[ne].group.visible=$e[Re].group.visible=!1,Po[$t].wanted=Po[Ce].wanted=1,Yt.deal([xi[0],0,0,0]),un($t,Ce),un(Ce,$t),iM().catch(EM),rr.ready("slow","idea","problem"),await A0(lt,{to:()=>({...li(Po[$t].light.getWorldPosition(new V)),size:34})}),Nt.mood("night",{loud:.45,open:560,seconds:2});let i=ts("slow",{rest:.7});Yh($t),lt.wait(.7).then(()=>Yh(Ce)),await ri("slow","page");let t=()=>({x:lt.W*(lt.isTall?.62:.52),y:lt.H*(lt.isTall?.26:lt.H<480?.35:.33),k:lt.isTall?.86:lt.H<480?.68:1}),e=Id(t,Tn);be.paper(.5),await ri("slow","room",or("slow","page"));let n=0;await lt.during(1.7,o=>{e.fillUp(o),Math.floor(o*14)!==n&&(n=Math.floor(o*14),be.scratch(n))}),be.stamp(),await lt.wait(.5);let s=()=>{let{x:o,y:a,k:l}=t();return{x:o,y:a+152*l,k:l*1.1}},r=[Qi(s,"bread","",{lean:-1}),Qi(()=>({...s(),y:s().y+32*s().k}),"waits","bad",{lean:1,late:.5})];be.no(.5),$e[$t].pose("look",.4),await i,ii(e,...r),$e[$t].pose("stand")}async function gM(){oi="idea",Nt.mood("open",{loud:.5,open:800,seconds:2});let i=ts("idea",{rest:.9});for(let r of[ne,Re])mf(r),be.hop(r,r/3),lt.wait(.5).then(()=>Yh(r)),await lt.wait(.45);await ri("idea","aside",.9),Yt.deal([0,xi[1],xi[2]],{drops:!0,only:[ne,Re]});for(let r of[ne,Re])for(let o=0;o<xi[r];o++)be.coin(o,r/3,.35+o*.09+(r-1)*.04);let t=[ne,Re].map(r=>Qi(Jh(r,lt.isTall?26:-84),"aside","good",{late:.7}));await ri("idea","later",or("idea","aside")),ii(...t),await lt.wait(.2);let e=()=>lt.isTall?{x:lt.W*.56,y:lt.H*.15,k:.8}:lt.H<480?{x:lt.W*.9,y:lt.H*.24,k:.6}:{x:lt.W*.71,y:lt.H*.17,k:.9},n=Id(e,Tn,{isLater:!0});n.fillUp(.1);let s=Qi(()=>{let{x:r,y:o,k:a}=e();return{x:r,y:o+a*128,k:lt.H<480?.8:1}},"written","",{lean:1});be.paper(.5),await ri("idea","name",.2+or("idea","later")),ii(n,s),es(!0),Oo=hl?9:15,ai("bay",3.2),Nt.mood("lift",{loud:.65,open:1200,seconds:2}),await i,await lt.wait(2)}var es=i=>Ls.forEach(t=>t?.box.classList.toggle("shown",!i));async function xM(){oi="problem",Oo=0,rr.ready("stepOne","stepTwo","stepThree"),Nt.mood("tense",{loud:.45,open:480,seconds:1.5}),ai(cl("first"),2.4).then(()=>es(!1));let i=ts("problem",{rest:.9});await lt.wait(1.1),Zh($t,ne,1.6),un($t,ne),un(ne,$t),await ri("problem","keep",1.1),await lt.wait(Yt.give($t,ne,1/0,{onLand:Kh(ne)})),$e[ne].lookAt(null),$e[ne].turnTo=$e[ne].turn+2.5,$e[ne].backTo=.5,be.no(.4);let t=[Qi(Jh(ne,lt.isTall?26:-118),"keeps","bad")];df()||t.push(Qi(Uo(Ce,0,2.12,0,0),"nothing","bad",{late:.5})),await i,await lt.wait(1.1),ii(...t),be.rewind(),$e[ne].turnTo=$e[ne].turn,$e[ne].backTo=0,await lt.wait(Yt.give(ne,$t,xi[0],{seconds:.5,apart:.04}))}var Cs;async function Km(i,t,e=1){let n={k:0};Cs.at=Xm(t,Jm(i),()=>n.k),await lt.during(e,s=>n.k=s),Cs.show(!1),Yt.boxes[i].shine=1,be.click(Ur(i)),Yt.box(i,{isLocked:!1})}async function vM(){oi="one",Nt.mood("night",{loud:.5,open:640,seconds:1.5}),rr.steps(["s1","s2","s3"],1),un(ne),un($t),un(Ce),ai("baker",2);let i=ts("stepOne",{rest:.9});await lt.wait(1.6),es(!0);let t=lt.isTall?Uo(Ce,-.3,.62,.7):Uo(Ce,-.78,1.42,.5);Cs=Y0(t,Tn,pM),be.word(.8),await ri("stepOne","lock",1.6),Yt.showLock(lt.isTall?[.62,.55,.75]:[-.78,.68,.5]),be.snap(.5),await ri("stepOne","only",or("stepOne","lock")),await Km(Re,t,.8),await lt.wait(.7),ai("all",1.6).then(()=>es(!1));for(let e of[$t,ne,Re])Yt.box(e,{isThere:!0,isOpen:!0});await lt.wait(.5);for(let e of[$t,ne,Re])Yt.handOutLock(e),be.hop(4-e*2,.6),await lt.wait(.3);await i,await lt.wait(1)}async function _M(){oi="two",rr.steps(["s1","s2","s3"],2),ai(cl("first"),1.4),un($t,ne),un(ne,$t);let i=ts("stepTwo",{rest:.5}),t=!1;await lt.wait(1.2);let e=X0(()=>{let{x:n,y:s}=li(Yt.overBox($t,.42));return{x:n+(lt.isTall?92:0),y:s-44,k:lt.H<480?.85:1}},()=>Tn.of("fill"),()=>(lt.touched(),t=!0));lt.waits="fill",await lt.until(()=>t,vi(5.6,or("stepTwo","another")-1.2)),lt.waits=void 0,lt.isTouched=t,ii(e);for(let n of[$t,ne,Re]){if(n>0&&(ai(cl(["first","second","third"][n]),1),un(n,n+1),un(n+1,n),await lt.wait(.6)),!Bo.lock(_i.steps[n],_i.lock))throw new Error("Somebody has too little money for the box");Zh(n,n+1,1.3);let s=Yt.give(n,Rr+n,xi[n],{seconds:.6,onLand:r=>be.coin(r,Ur(n))});await lt.wait(s+.1),Yt.box(n,{isOpen:!1}),await lt.wait(.4),Yt.box(n,{isLocked:!0}),Yt.boxes[n].shine=.5,be.snap(Ur(n)),await lt.wait(.55)}await i,await lt.wait(.5)}async function yM(){oi="three",rr.steps(["s1","s2","s3"],3),Nt.mood("warm",{loud:.5,open:900,seconds:1.5}),rr.ready("safe","quick","take","next");let i=ts("stepThree",{rest:.4});es(!0),Cs.brief(),Cs.at=lf(Ce),Cs.show(!0),be.word(.9),$e[Ce].pose("sing",.6,{seconds:.3}),await lt.wait(1.1),$e[Ce].pose("stand");for(let t of[Re,ne,$t]){if(un(t+1,t),un(t,t+1),Zh(t+1,t,1.6),!Bo.open(_i.steps[t],_i.word))throw new Error("The right word did not open the lock");await Km(t,lf(t+1),.95),be.right(2-t,Ur(t)),await lt.wait(.3),Yt.box(t,{isOpen:!0}),await lt.wait(.3);let e=Yt.give(Rr+t,t+1,xi[t],{onLand:Kh(t+1)});await lt.wait(e*.9);let n=Qi(Jh(t+1,lt.isTall?26:-(38+xi[t]*8)),t===Re?"paid":"extra","good");await lt.wait(.6),t===Re&&await ri("stepThree","learns",4.4),ii(n),t>$t&&ai(cl(["first","second","third"][t-1]),1);let s={k:0},r=Jm(t);Cs.at=Xm(r,lf(t),()=>s.k),Cs.show(!0),be.word(Ur(t)),await lt.during(.8,o=>s.k=o),await lt.wait(.5)}await i,await lt.wait(.3),rr.noSteps(),ii(Cs)}async function bM(){oi="sky",es(!0),Tn.hush(),Nt.hush(.3),Gh(.35,1.5),Is.wanted=.8,ai("sky",3.8),await sM(0,1.9),be.rise(1.2,.16),Gh(.06,2),ie.state.tail=520,ie.state.bright=.6,await rM(632,ze?2.6:1.7),Nt.mood("home",{loud:.85,open:1500,seconds:.4}),Nt.theme("string",{beat:.42,loud:.36}),Nt.thump({note:26,loud:.8,seconds:2.6}),be.thunder(.9,.5),lt.wait(.5).then(()=>qe.shake=1),ie.state.tail=1500,await lt.during(3,i=>{ie.state.bright=ze?.8*(1-.6*i):ee(1.35,.42,tn(i*1.4))+.5*Math.exp(-(((i*3-.9)/.13)**2))}),Gh(.8,1.6),await lt.during(1,i=>{ie.state.bright=.42*(1-i)**1.5,ie.state.faint=.6*(1-i)}),ie.state.bright=ie.state.faint=ie.state.back=0,Is.wanted=0}async function MM(){oi="safe",Nt.mood("open",{loud:.45,open:760,seconds:2}),Yt.deal([0,0,0,0,...xi]);for(let s of[$t,ne,Re])Yt.box(s,{isOpen:!1,isLocked:!0});ai(cl("second"),2).then(()=>es(!1));let i=ts("safe",{rest:1});await lt.wait(1.9),un(Re,ne),Zh(Re,ne,1.6),await lt.wait(.3),Yt.boxes[ne].rattle=1,be.rattle(Ur(ne));let t=Qi(()=>({...li(Yt.overBox(ne,.24)),k:1}),"shut","bad",{late:.3});await ri("safe","drops",2.2),ii(t),ai("all",1.4),mf(Re,!1),be.no(.62);let e=Qi(Uo(Re,0,1.95,0),"gone","bad");await ri("safe","back",or("safe","drops"));for(let s of[Re,ne,$t])Yt.box(s,{isOpen:!0,isLocked:!1}),be.back(s*2,Ur(s)),lt.wait(.25).then(()=>Yt.give(Rr+s,s,xi[s],{onLand:Kh(s)})),await lt.wait(.35);await lt.wait(1);let n=Qi(Jh($t,lt.isTall?26:-94),"returned","good");be.right(3,.1),un($t),await i,await lt.wait(.4),ii(n,e)}async function wM(){oi="quick",Nt.mood("warm",{loud:.5,open:900,seconds:1.5}),ir.wanted=.25,Gh(1,1),await lt.wait(.2),es(!0);for(let e of[$t,ne,Re])Yt.box(e,{isThere:!1});Yt.visit(!0),$e[$t].turnTo=-.55,un($t,Ce),un(Ce,$t),$e[Ce].turnTo=.5,mf(Re),Yt.code.visible=!0,ai("counter",0),Oo=hl?2:4;let i=ts("quick",{rest:.9});await lt.wait(.5),Ls[$t]=ii(Ls[$t]),Ls[Ce]=ii(Ls[Ce]),Ls[$t]=js("name",()=>{let e=Yt.at(Ce,Yt.half+1.72,-.17,.95);return{...li(e),k:fe(ff(e)/128,.78,1.25)}},{text:()=>Tn.of("ida"),lean:-1}),Yh(Ce);let t=$0(()=>{let e=Yt.at(Ce,Yt.half+(lt.isTall?.95:1.02),lt.isTall?2.1:1.52,.3);return{...li(e),k:lt.H<480?.56:lt.isTall?.78:1}},Tn);$e[$t].pose("reach",.8),await ri("quick","few",.5),t.show("waits"),be.right(0,.6),await ri("quick","paid",or("quick","few")),t.show("done");for(let e=0;e<3;e++)Yt.give(e,e+1,xi[e],{apart:.03,onLand:e===2?Kh(Ce):void 0});be.right(3,.6),Nt.thump({note:45,loud:.3}),$e[$t].pose("stand"),await lt.wait(.7),Yt.handOver(),be.paper(.6),await i,await lt.wait(.8),ii(t)}async function SM(){oi="home",Oo=hl?4:7,Nt.mood("home",{loud:.6,open:1e3,seconds:2}),ir.wanted=.08,ai("calm",3.4),lt.wait(1.6).then(()=>es(!1)),un(Ce),un($t),await ts("take",{rest:1.6}),oi="next",Oo=0,Nt.mood("open",{loud:.4,open:700,seconds:2});let i=ts("next",{rest:.9});await lt.wait(.6);for(let t of[Ce,Re,ne])un(t,$t),await lt.wait(.25);$e[$t].turnTo=.9,await i,es(!0),await Tn.end({from:()=>({...li(Yt.loaf()),size:60})}),oi="over"}var EM=i=>setTimeout(()=>{throw i});document.fonts?.load?.("400 24px Fraunces").catch(()=>{});Yt.lay(innerWidth<innerHeight*.95);lt.start(Oe);ai("all");globalThis.film=Object.assign(lt,{path:Yt,hands:Bo,deal:_i,amounts:xi,crowd:sr,words:Tn,view:qe,guard:Ki,flash:ie,tempo:ji,eye:Vh,names:Ls,net:ll,SHOTS:$h,lanterns:Po,isClose:df,async to(i,t=240){lt.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.05)await lt.run(.05,.05);return lt.isBlind=!1,e}});Object.defineProperties(lt,{act:{get:()=>oi},paid:{get:()=>$m},shot:{get:()=>jn},line:{get:()=>document.getElementById("together-line").textContent}});for(let i of[mM,gM,xM,vM,_M,yM,bM,MM,wM,SM])await i();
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
