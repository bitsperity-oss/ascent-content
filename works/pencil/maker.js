(()=>{function Ja({nodes:i,land:t,size:e,half:n,globe:s,top:r,many:a}){let o=(S,C)=>t[Math.floor((C/n+1)*e*.5)*e+Math.floor((S/n+1)*e*.5)]>127,l=11,c=()=>(l=l*16807%2147483647)/2147483647,h=(()=>{let S=Float32Array.from({length:4096},c),C=(N,A)=>S[((A&63)<<6)+(N&63)];return(N,A)=>{let[L,U]=[Math.floor(N),Math.floor(A)],[k,$]=[N-L,A-U].map(O=>O*O*(3-2*O));return(C(L,U)*(1-k)+C(L+1,U)*k)*(1-$)+(C(L,U+1)*(1-k)+C(L+1,U+1)*k)*$}})(),u=r*Math.PI/180,f=i.map(({x:S,z:C})=>({x:S,z:C,r:Math.hypot(S,C),isNode:!0}));for(;f.length<a+i.length;){let S=Math.acos(1-2*c()),C=c()*Math.PI*2,[N,A]=[Math.cos(C)*S*s,Math.sin(C)*S*s],L=Math.asin(Math.cos(S)*Math.sin(u)-Math.sin(S)*Math.cos(u)*Math.sin(C));if(L<-1||!o(N,A))continue;let U=.65*h(N*.021+9,A*.021)+.35*h(N*.07,A*.07+5);c()>.05+1.6*Math.max(0,U-.3)**1.35*(1-.6*Math.max(0,Math.abs(L)-.9))||f.push({x:N,z:A,r:S*s})}let p=({x:S,z:C,r:N})=>{let A=N/s,L=Math.sin(A)/(N||1);return[S*L*s,Math.cos(A)*s,C*L*s]};f.sort((S,C)=>S.r-C.r);let m=new Map,g=9,x=(S,C,N)=>(S+200)*1e6+(C+200)*1e3+N+200;for(let[S,C]of f.entries()){C.i=S,C.flow=1,C.p=p(C),C.long=C.r;let[N,A,L]=C.p.map(k=>Math.floor(k/g));if(!C.isNode){let k,$=1/0;for(let O=1;O<60&&(!k||O<3);O=O<3?O+1:O*2)for(let B=N-O;B<=N+O;B++)for(let X=A-O;X<=A+O;X++)for(let j=L-O;j<=L+O;j++)for(let V of m.get(x(B,X,j))??[]){let at=Math.hypot(C.p[0]-V.p[0],C.p[1]-V.p[1],C.p[2]-V.p[2])+.32*(V.long-V.r)+.55*V.r;at<$&&([k,$]=[V,at])}C.to=k,k&&(C.long=k.long+Math.hypot(C.p[0]-k.p[0],C.p[1]-k.p[1],C.p[2]-k.p[2]))}let U=x(N,A,L);m.has(U)||m.set(U,[]),m.get(U).push(C)}for(let S=f.length-1;S>=0;S--)f[S].to&&(f[S].to.flow+=f[S].flow);let M=f.filter(({to:S})=>S),[_,v]=[new Float32Array(M.length*4),new Float32Array(M.length*4)];M.forEach((S,C)=>{_.set([S.to.x,S.to.z,S.x,S.z],C*4),v.set([(c()-.5)*.24,.045+.034*Math.min(1400,S.flow)**.5,c(),2],C*4)});let y=f.filter(({isNode:S,x:C,z:N,r:A})=>!S&&(A>230||i.every(L=>(L.x-C)**2+(L.z-N)**2>(L.room+.8)**2))),T=new Float32Array(y.length*3);return y.forEach(({x:S,z:C},N)=>T.set([S,C,c()],N*3)),{ends:_,line:v,people:T}}var Fo=1;var Oo=3,ya=0,Bo=1;var zo=1,Yi=2;var Ho=100;var Vo=204,Go=205;var Jr=0,$r=1,Kr=2,Ns=3,Qr=4,jr=5,ta=6,ea=7,Ma=0,ko=1,Wo=2;var ba=1,Sa=2,wa=3,Ea=4,Ta=5,Aa=6,Ra=7,na="attached",Xo="detached",Ca=300;var qo=302;var Us=1e3,Mi=1001,ia=1002,sa=1003;var hr=1006;var Yo=1008;var Ia=1009;var ur=1015;var dr=1023;var Ei=2300,Fs=2301,Ps=2302,ra=2303,aa=2400,oa=2401,la=2402;var Zo=0;var Pa="",Ee="srgb",ca="srgb-linear",ha="linear",Ls="srgb";var Ds=7680;var Jo=519;var La=35044;var rn=2e3,Ti=2001;function Tl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Al={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Al.Float16Array=Float16Array);function Rl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var $a={},Kn=null;function da(...i){let t="THREE."+i.shift();Kn?Kn("log",t,...i):console.log(t,...i)}function $o(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=$o(i);let t="THREE."+i.shift();if(Kn)Kn("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=$o(i);let t="THREE."+i.shift();if(Kn)Kn("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function an(...i){let t=i.join(" ");t in $a||($a[t]=!0,zt(...i))}var Cl={[Jr]:Jr,[Kr]:ta,[Qr]:Qr,[Ns]:jr,[$r]:$r,[ta]:Kr,[ea]:ea,[jr]:Ns},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vr=Math.PI/180,fa=180/Math.PI;function $e(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ne[i&255]+ne[i>>8&255]+ne[i>>16&255]+ne[i>>24&255]+"-"+ne[t&255]+ne[t>>8&255]+"-"+ne[t>>16&15|64]+ne[t>>24&255]+"-"+ne[e&63|128]+ne[e>>8&255]+"-"+ne[e>>16&255]+ne[e>>24&255]+ne[n&255]+ne[n>>8&255]+ne[n>>16&255]+ne[n>>24&255]).toLowerCase()}function xt(i,t,e){return Math.max(t,Math.min(e,i))}function Il(i,t){return(i%t+t)%t}function yr(i,t,e){return(1-e)*i+e*t}function fr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ko(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qo(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var q=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||l!==f||c!==p||h!==m){let x=l*f+c*p+h*m+u*g;x<0&&(f=-f,p=-p,m=-m,g=-g,x=-x);let M=1-o;if(x<.9995){let _=Math.acos(x),v=Math.sin(_);M=Math.sin(M*_)/v,o=Math.sin(o*_)/v,l=l*M+f*o,c=c*M+p*o,h=h*M+m*o,u=u*M+g*o}else{l=l*M+f*o,c=c*M+p*o,h=h*M+m*o,u=u*M+g*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ka.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ka.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mr=new w,Ka=new Qt,gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],g=s[0],x=s[3],M=s[6],_=s[1],v=s[4],y=s[7],T=s[2],S=s[5],C=s[8];return r[0]=a*g+o*_+l*T,r[3]=a*x+o*v+l*S,r[6]=a*M+o*y+l*C,r[1]=c*g+h*_+u*T,r[4]=c*x+h*v+u*S,r[7]=c*M+h*y+u*C,r[2]=f*g+p*_+m*T,r[5]=f*x+p*v+m*S,r[8]=f*M+p*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return an("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(br.makeScale(t,e)),this}rotate(t){return an("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(br.makeRotation(-t)),this}translate(t,e){return an("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},br=new gt,Qa=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pl(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ls&&(s.r=Ze(s.r),s.g=Ze(s.g),s.b=Ze(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ls&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pa?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Qa,fromXYZ:ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:Ls,toXYZ:Qa,fromXYZ:ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var we=Pl();function Ze(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $n(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Un,Os=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Un===void 0&&(Un=ua("canvas")),Un.width=t.width,Un.height=t.height;let s=Un.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Un}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ze(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ze(e[n]/255)*255):e[n]=Ze(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ll=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=$e(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sr(s[a].image)):r.push(Sr(s[a]))}else r=Sr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Os.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Dl=0,wr=new w,Sn=class i extends on{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=hr,a=Yo,o=dr,l=Ia,c=i.DEFAULT_ANISOTROPY,h=Pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=$e(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ca)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ca;Sn.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],g=l[2],x=l[6],M=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,T=(M+1)/2,S=(h+f)/4,C=(u+g)/4,N=(m+x)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=C/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=N/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=N/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this.w=xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this.w=xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var St=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,m,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,g,x)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,g,x){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=s,M[1]=r,M[5]=a,M[9]=o,M[13]=l,M[2]=c,M[6]=h,M[10]=u,M[14]=f,M[3]=p,M[7]=m,M[11]=g,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fn.setFromMatrixColumn(t,0).length(),r=1/Fn.setFromMatrixColumn(t,1).length(),a=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,m=c*h,g=c*u;e[0]=f+g*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,m=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nl,t,Ul)}lookAt(t,e,n){let s=this.elements;return _e.subVectors(t,e),_e.lengthSq()===0&&(_e.z=1),_e.normalize(),tn.crossVectors(n,_e),tn.lengthSq()===0&&(Math.abs(n.z)===1?_e.x+=1e-4:_e.z+=1e-4,_e.normalize(),tn.crossVectors(n,_e)),tn.normalize(),ts.crossVectors(_e,tn),s[0]=tn.x,s[4]=ts.x,s[8]=_e.x,s[1]=tn.y,s[5]=ts.y,s[9]=_e.y,s[2]=tn.z,s[6]=ts.z,s[10]=_e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],g=n[6],x=n[10],M=n[14],_=n[3],v=n[7],y=n[11],T=n[15],S=s[0],C=s[4],N=s[8],A=s[12],L=s[1],U=s[5],k=s[9],$=s[13],O=s[2],B=s[6],X=s[10],j=s[14],V=s[3],J=s[7],at=s[11],pt=s[15];return r[0]=a*S+o*L+l*O+c*V,r[4]=a*C+o*U+l*B+c*J,r[8]=a*N+o*k+l*X+c*at,r[12]=a*A+o*$+l*j+c*pt,r[1]=h*S+u*L+f*O+p*V,r[5]=h*C+u*U+f*B+p*J,r[9]=h*N+u*k+f*X+p*at,r[13]=h*A+u*$+f*j+p*pt,r[2]=m*S+g*L+x*O+M*V,r[6]=m*C+g*U+x*B+M*J,r[10]=m*N+g*k+x*X+M*at,r[14]=m*A+g*$+x*j+M*pt,r[3]=_*S+v*L+y*O+T*V,r[7]=_*C+v*U+y*B+T*J,r[11]=_*N+v*k+y*X+T*at,r[15]=_*A+v*$+y*j+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],g=t[7],x=t[11],M=t[15],_=l*p-c*f,v=o*p-c*u,y=o*f-l*u,T=a*p-c*h,S=a*f-l*h,C=a*u-o*h;return e*(g*_-x*v+M*y)-n*(m*_-x*T+M*S)+s*(m*v-g*T+M*C)-r*(m*y-g*S+x*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],g=t[13],x=t[14],M=t[15],_=e*o-n*a,v=e*l-s*a,y=e*c-r*a,T=n*l-s*o,S=n*c-r*o,C=s*c-r*l,N=h*g-u*m,A=h*x-f*m,L=h*M-p*m,U=u*x-f*g,k=u*M-p*g,$=f*M-p*x,O=_*$-v*k+y*U+T*L-S*A+C*N;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*$-l*k+c*U)*B,t[1]=(s*k-n*$-r*U)*B,t[2]=(g*C-x*S+M*T)*B,t[3]=(f*S-u*C-p*T)*B,t[4]=(l*L-a*$-c*A)*B,t[5]=(e*$-s*L+r*A)*B,t[6]=(x*y-m*C-M*v)*B,t[7]=(h*C-f*y+p*v)*B,t[8]=(a*k-o*L+c*N)*B,t[9]=(n*L-e*k-r*N)*B,t[10]=(m*S-g*y+M*_)*B,t[11]=(u*y-h*S-p*_)*B,t[12]=(o*A-a*U-l*N)*B,t[13]=(e*U-n*A+s*N)*B,t[14]=(g*v-m*T-x*_)*B,t[15]=(h*T-u*v+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,g=a*h,x=a*u,M=o*u,_=l*c,v=l*h,y=l*u,T=n.x,S=n.y,C=n.z;return s[0]=(1-(g+M))*T,s[1]=(p+y)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(f+M))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(m+v)*C,s[9]=(x-_)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fn.set(s[0],s[1],s[2]).length(),o=Fn.set(s[4],s[5],s[6]).length(),l=Fn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ie.copy(this);let c=1/a,h=1/o,u=1/l;return Ie.elements[0]*=c,Ie.elements[1]*=c,Ie.elements[2]*=c,Ie.elements[4]*=h,Ie.elements[5]*=h,Ie.elements[6]*=h,Ie.elements[8]*=u,Ie.elements[9]*=u,Ie.elements[10]*=u,e.setFromRotationMatrix(Ie),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===rn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ti)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===rn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ti)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fn=new w,Ie=new St,Nl=new w(0,0,0),Ul=new w(1,1,1),tn=new w,ts=new w,_e=new w,to=new St,eo=new Qt,Te=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return to.makeRotationFromQuaternion(t),this.setFromRotationMatrix(to,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eo.setFromEuler(this),this.setFromQuaternion(eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Te.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fl=0,no=new w,On=new Qt,ke=new St,es=new w,di=new w,Ol=new w,Bl=new Qt,io=new w(1,0,0),so=new w(0,1,0),ro=new w(0,0,1),ao={type:"added"},zl={type:"removed"},Bn={type:"childadded",child:null},Er={type:"childremoved",child:null},Tr=!0,Ar=!0,Ne=class i extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=$e(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new Te,n=new Qt,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new gt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Tr,this.matrixWorldAutoUpdate=Ar,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(io,t)}rotateY(t){return this.rotateOnAxis(so,t)}rotateZ(t){return this.rotateOnAxis(ro,t)}translateOnAxis(t,e){return no.copy(t).applyQuaternion(this.quaternion),this.position.add(no.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(io,t)}translateY(t){return this.translateOnAxis(so,t)}translateZ(t){return this.translateOnAxis(ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ke.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?es.copy(t):es.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ke.lookAt(di,es,this.up):ke.lookAt(es,di,this.up),this.quaternion.setFromRotationMatrix(ke),s&&(ke.extractRotation(s.matrixWorld),On.setFromRotationMatrix(ke),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ao),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zl),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ao),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,t,Ol),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,Bl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ar}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ar=t}};Ne.DEFAULT_UP=new w(0,1,0);var Ue=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pe={h:0,s:0,l:0},_n={h:0,s:0,l:0};function Rr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Il(t,1),e=xt(e,0,1),n=xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rr(a,r,t+1/3),this.g=Rr(a,r,t),this.b=Rr(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=jo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ze(t.r),this.g=Ze(t.g),this.b=Ze(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return we.workingToColorSpace(ie.copy(this),t),Math.round(xt(ie.r*255,0,255))*65536+Math.round(xt(ie.g*255,0,255))*256+Math.round(xt(ie.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(ie.copy(this),e);let n=ie.r,s=ie.g,r=ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(ie.copy(this),e),t.r=ie.r,t.g=ie.g,t.b=ie.b,t}getStyle(t=Ee){we.workingToColorSpace(ie.copy(this),t);let e=ie.r,n=ie.g,s=ie.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pe),this.setHSL(Pe.h+t,Pe.s+e,Pe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pe),t.getHSL(_n),Pe.s===0&&(Pe.h=_n.h),_n.s===0&&(_n.h=Pe.h);let n=yr(Pe.h,_n.h,e),s=yr(Pe.s,_n.s,e),r=yr(Pe.l,_n.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ie=new Pt;Pt.NAMES=jo;var Le=new w,We=new w,Cr=new w,Xe=new w,zn=new w,Hn=new w,oo=new w,Ir=new w,Pr=new w,Lr=new w,Dr=new ce,Nr=new ce,Ur=new ce,Qn=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Le.subVectors(t,e),s.cross(Le);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Le.subVectors(s,e),We.subVectors(n,e),Cr.subVectors(t,e);let a=Le.dot(Le),o=Le.dot(We),l=Le.dot(Cr),c=We.dot(We),h=We.dot(Cr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xe)===null?!1:Xe.x>=0&&Xe.y>=0&&Xe.x+Xe.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xe)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xe.x),l.addScaledVector(a,Xe.y),l.addScaledVector(o,Xe.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dr.setScalar(0),Nr.setScalar(0),Ur.setScalar(0),Dr.fromBufferAttribute(t,e),Nr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dr,r.x),a.addScaledVector(Nr,r.y),a.addScaledVector(Ur,r.z),a}static isFrontFacing(t,e,n,s){return Le.subVectors(n,e),We.subVectors(t,e),Le.cross(We).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Le.subVectors(this.c,this.b),We.subVectors(this.a,this.b),Le.cross(We).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zn.subVectors(s,n),Hn.subVectors(r,n),Ir.subVectors(t,n);let l=zn.dot(Ir),c=Hn.dot(Ir);if(l<=0&&c<=0)return e.copy(n);Pr.subVectors(t,s);let h=zn.dot(Pr),u=Hn.dot(Pr);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(zn,a);Lr.subVectors(t,r);let p=zn.dot(Lr),m=Hn.dot(Lr);if(m>=0&&p<=m)return e.copy(r);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Hn,o);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return oo.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(oo,o);let M=1/(x+g+f);return a=g*M,o=f*M,e.copy(n).addScaledVector(zn,a).addScaledVector(Hn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Je=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(De.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(De.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=De.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,De):De.fromBufferAttribute(r,a),De.applyMatrix4(t.matrixWorld),this.expandByPoint(De);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,De),De.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fi),is.subVectors(this.max,fi),Vn.subVectors(t.a,fi),Gn.subVectors(t.b,fi),kn.subVectors(t.c,fi),!Fr(Hl,Vn,Gn,kn,is)))return!1;en.subVectors(Gn,Vn),nn.subVectors(kn,Gn),xn.subVectors(Vn,kn);let e=[0,-en.z,en.y,0,-nn.z,nn.y,0,-xn.z,xn.y,en.z,0,-en.x,nn.z,0,-nn.x,xn.z,0,-xn.x,-en.y,en.x,0,-nn.y,nn.x,0,-xn.y,xn.x,0];return Fr(e,Vn,Gn,kn,is)?(ss.crossVectors(en,nn),e=[ss.x,ss.y,ss.z],Fr(e,Vn,Gn,kn,is)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,De).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(De).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qe=[new w,new w,new w,new w,new w,new w,new w,new w],De=new w,ns=new Je,Vn=new w,Gn=new w,kn=new w,en=new w,nn=new w,xn=new w,fi=new w,is=new w,ss=new w,vn=new w,Hl=[1,0,0,0,1,0,0,0,1];function Fr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vn.fromArray(i,r);let o=s.x*Math.abs(vn.x)+s.y*Math.abs(vn.y)+s.z*Math.abs(vn.z),l=t.dot(vn),c=e.dot(vn),h=n.dot(vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new w,rs=new q,Vl=0,Zt=class extends on{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=ur,this.version=0,this._normalizationScale=t!==void 0?fr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix3(t),this.setXY(e,rs.x,rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix3(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix4(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.applyNormalMatrix(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Yt.fromBufferAttribute(this,e),Yt.transformDirection(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ko(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qo(t,this.array)}};var Ai=class extends Zt{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Hs=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gl=new Je,pi=new w,Or=new w,ln=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pi.subVectors(t,this.center);let e=pi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pi.copy(t.center).add(Or)),this.expandByPoint(pi.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kl=0,Se=new St,Br=new Ne,Wn=new w,xe=new Je,mi=new Je,Oe=new w,as=new w,os=new w,se=class i extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=$e(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tl(t)?Vs:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Se.makeRotationFromQuaternion(t),this.applyMatrix4(Se),this}rotateX(t){return Se.makeRotationX(t),this.applyMatrix4(Se),this}rotateY(t){return Se.makeRotationY(t),this.applyMatrix4(Se),this}rotateZ(t){return Se.makeRotationZ(t),this.applyMatrix4(Se),this}translate(t,e,n){return Se.makeTranslation(t,e,n),this.applyMatrix4(Se),this}scale(t,e,n){return Se.makeScale(t,e,n),this.applyMatrix4(Se),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xe.setFromBufferAttribute(r),this.morphTargetsRelative?(as.addVectors(this.boundingBox.min,xe.min),os.addVectors(this.boundingBox.max,xe.max),this.boundingBox.expandByPoint(as),this.boundingBox.expandByPoint(os)):(this.boundingBox.expandByPoint(xe.min),this.boundingBox.expandByPoint(xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mi.setFromBufferAttribute(o),this.morphTargetsRelative?(as.addVectors(xe.min,mi.min),os.addVectors(xe.max,mi.max),xe.expandByPoint(as),xe.expandByPoint(os)):(xe.expandByPoint(mi.min),xe.expandByPoint(mi.max))}xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(t,c),Oe.add(Wn)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new w,l[A]=new w;let h=new w,u=new w,f=new w,p=new q,m=new q,g=new q,x=new w,M=new w;function _(A,L,U){c[A]=c[L]=c[U]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,U),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,L),g.fromBufferAttribute(r,U),u.sub(h),f.sub(h),m.sub(p),g.sub(p);let k=1/(m.x*g.y-g.x*m.y);isFinite(k)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(k),M.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(k),o[A].add(x),o[L].add(x),o[U].add(x),l[A].add(M),l[L].add(M),l[U].add(M))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,L=v.length;A<L;++A){let U=v[A],k=U.start,$=U.count;for(let O=k,B=Math.min(t.count,k+$);O<B;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new w,T=new w,S=new w,C=new w;function N(A){S.fromBufferAttribute(s,A),C.copy(S);let L=o[A];y.copy(L),y.sub(S.multiplyScalar(S.dot(L))).normalize(),y.lengthSq()===0&&(Math.abs(C.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(C,y).normalize()),T.crossVectors(C,L);let k=T.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,k)}for(let A=0,L=n.count;A<L;++A)c[A]&&N(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let M=0;M<h;M++)f[m++]=c[p++]}return new Zt(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=La,this.updateRanges=[],this.version=0,this.uuid=$e()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lo(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$e()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var le=new w,Ri=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ko(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qo(t,this.data.array)}},zr=new w,Wl=new w,Xl=new gt,ze=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zr.subVectors(n,e).cross(Wl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xl.getNormalMatrix(t),s=this.coplanarPoint(zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ql=0,jn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=$e(),this.name="",this.type="Material",this.blending=zo,this.side=ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Go,this.blendEquation=Ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ze().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new q().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wn=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xn,gi=new w,qn=new w,Yn=new w,Zn=new q,_i=new q,tl=new St,ls=new w,xi=new w,cs=new w,co=new q,Hr=new q,ho=new q,ti=class extends Ne{constructor(t=new wn){if(super(),this.isSprite=!0,this.type="Sprite",Xn===void 0){Xn=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gs(e,5);Xn.setIndex([0,1,2,0,2,3]),Xn.setAttribute("position",new Ri(n,3,0,!1)),Xn.setAttribute("uv",new Ri(n,2,3,!1))}this.geometry=Xn,this.material=t,this.center=new q(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qn.setFromMatrixScale(this.matrixWorld),tl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qn.multiplyScalar(-Yn.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;hs(ls.set(-.5,-.5,0),Yn,a,qn,s,r),hs(xi.set(.5,-.5,0),Yn,a,qn,s,r),hs(cs.set(.5,.5,0),Yn,a,qn,s,r),co.set(0,0),Hr.set(1,0),ho.set(1,1);let o=t.ray.intersectTriangle(ls,xi,cs,!1,gi);if(o===null&&(hs(xi.set(-.5,.5,0),Yn,a,qn,s,r),Hr.set(0,1),o=t.ray.intersectTriangle(ls,cs,xi,!1,gi),o===null))return;let l=t.ray.origin.distanceTo(gi);l<t.near||l>t.far||e.push({distance:l,point:gi.clone(),uv:Qn.getInterpolation(gi,ls,xi,cs,co,Hr,ho,new q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function hs(i,t,e,n,s,r){Zn.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_i.x=r*Zn.x-s*Zn.y,_i.y=s*Zn.x+r*Zn.y):_i.copy(Zn),i.copy(t),i.x+=_i.x,i.y+=_i.y,i.applyMatrix4(tl)}var Ye=new w,Vr=new w,us=new w,ds=new w,Ci=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ye)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ye.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ye.copy(this.origin).addScaledVector(this.direction,e),Ye.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vr.copy(t).add(e).multiplyScalar(.5),us.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Vr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(us),o=ds.dot(this.direction),l=-ds.dot(us),c=ds.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vr).addScaledVector(us,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ye.subVectors(t.center,this.origin);let n=Ye.dot(this.direction),s=Ye.dot(Ye)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ye)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,g=e.y-a.y,x=e.z-a.z,M=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),C,N,A,L,U,k,$,O,B,X,j,V;if(y>=T&&y>=S?(A=l,k=u,B=m,V=M,l>=0?(C=c,N=h,L=f,U=p,$=g,O=x,X=_,j=v):(C=h,N=c,L=p,U=f,$=x,O=g,X=v,j=_)):T>=S?(A=c,k=f,B=g,V=_,c>=0?(C=h,N=l,L=p,U=u,$=x,O=m,X=v,j=M):(C=l,N=h,L=u,U=p,$=m,O=x,X=M,j=v)):(A=h,k=p,B=x,V=v,h>=0?(C=l,N=c,L=u,U=f,$=m,O=g,X=M,j=_):(C=c,N=l,L=f,U=u,$=g,O=m,X=_,j=M)),A===0)return null;let J=C/A,at=N/A,pt=1/A,At=L-J*k,Ct=U-at*k,Mt=$-J*B,Lt=O-at*B,Dt=X-J*V,Re=j-at*V,me=Dt*Lt-Re*Mt,$t=At*Re-Ct*Dt,Me=Mt*Ct-Lt*At;if(s){if(me<0||$t<0||Me<0)return null}else if((me<0||$t<0||Me<0)&&(me>0||$t>0||Me>0))return null;let Fe=me+$t+Me;if(Fe===0)return null;let Gt=pt*(me*k+$t*B+Me*V);return(Fe>0?Gt<0:Gt>0)?null:this.at(Gt/Fe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uo=new St,yn=new Ci,fs=new ln,fo=new w,ps=new w,ms=new w,gs=new w,po=new w,mo=new w,go=new w,_s=new q,xs=new q,vs=new q,Gr=new ce,ys=new ce,_o=new w,Ms=new w,He=class extends Ne{constructor(t=new se,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ys.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gr.fromBufferAttribute(a[c],e),o?ys.addScaledVector(Gr,u):ys.addScaledVector(Gr.sub(n),u))}n.add(ys)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),yn.copy(t.ray).recast(t.near),!(fs.containsPoint(yn.origin)===!1&&(yn.intersectSphere(fs,fo)===null||yn.origin.distanceToSquared(fo)>(t.far-t.near)**2))&&(uo.copy(r).invert(),yn.copy(t.ray).applyMatrix4(uo),!(n.boundingBox!==null&&yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let x=f[m],M=a[x.materialIndex],_=Math.max(x.start,p.start),v=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=o.getX(y),C=o.getX(y+1),N=o.getX(y+2);s=bs(this,M,t,n,c,h,u,S,C,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let x=m,M=g;x<M;x+=3){let _=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);s=bs(this,a,t,n,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let x=f[m],M=a[x.materialIndex],_=Math.max(x.start,p.start),v=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=_,T=v;y<T;y+=3){let S=y,C=y+1,N=y+2;s=bs(this,M,t,n,c,h,u,S,C,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let x=m,M=g;x<M;x+=3){let _=x,v=x+1,y=x+2;s=bs(this,a,t,n,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Yl(i,t,e,n,s,r,a,o){let l;if(t.side===Bo?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ya,o),l===null)return null;Ms.copy(o),Ms.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ms);return c<e.near||c>e.far?null:{distance:c,point:Ms.clone(),object:i}}function bs(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ps),i.getVertexAttribute("position",l,ms),i.getVertexAttribute("position",c,gs);let h=Yl(i,t,e,n,ps,ms,gs,_o);if(h){let u=new w;Qn.getBarycoord(_o,ps,ms,gs,u),s&&(i.getVertexAttribute("uv",o,_s),i.getVertexAttribute("uv",l,xs),i.getVertexAttribute("uv",c,vs),h.uv=new q().addScaledVector(_s,u.x).addScaledVector(xs,u.y).addScaledVector(vs,u.z)),r&&(i.getVertexAttribute("uv1",o,_s),i.getVertexAttribute("uv1",l,xs),i.getVertexAttribute("uv1",c,vs),h.uv1=new q().addScaledVector(_s,u.x).addScaledVector(xs,u.y).addScaledVector(vs,u.z)),a&&(i.getVertexAttribute("normal",o,po),i.getVertexAttribute("normal",l,mo),i.getVertexAttribute("normal",c,go),h.normal=new w().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new w,materialIndex:0};Qn.getNormal(ps,ms,gs,f.normal),h.face=f,h.barycoord=u}return h}var vi=new ce,xo=new ce,vo=new ce,yo=new ce,yi=new ce,Ss=new w,kr=new ln,Mo=new St,Wr=new Ci,Ii=class extends He{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=na,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Je),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ss),this.boundingBox.expandByPoint(Ss)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ss),this.boundingSphere.expandByPoint(Ss)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(s),t.ray.intersectsSphere(kr)!==!1&&(Mo.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(Mo),!(this.boundingBox!==null&&Wr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(yi.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,yi),n.x=yi.x,n.y=yi.y,n.z=yi.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===na?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xo?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;xo.fromBufferAttribute(s.attributes.skinIndex,t),vo.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(vi.copy(e),e.set(0,0,0,0)):(vi.set(e.x,e.y,e.z,1),e.set(0,0,0)),vi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=vo.getComponent(r);if(a!==0){let o=xo.getComponent(r);yo.copy(vi).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(yo,a)}}return e.isVector4&&(e.w=vi.w),e.applyMatrix4(this.bindMatrixInverse)}},ei=class extends Ne{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sa,h=sa,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bo=new St,Zl=new St,Pi=class i{constructor(t=[],e=[]){this.uuid=$e(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new St;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Zl;bo.multiplyMatrices(o,e[r]),bo.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ni(e,t,t,dr,ur);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(zt("Skeleton: No bone found with UUID:",r),a=new ei),this.bones.push(a),this.boneInverses.push(new St().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}};var Mn=new ln,Jl=new q(.5,.5),ws=new w,ks=class{constructor(t=new ze,e=new ze,n=new ze,s=new ze,r=new ze,a=new ze){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],g=r[9],x=r[10],M=r[11],_=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,M-m,T-_).normalize(),s[1].setComponents(c+a,p+h,M+m,T+_).normalize(),s[2].setComponents(c+o,p+u,M+g,T+v).normalize(),s[3].setComponents(c-o,p-u,M-g,T-v).normalize(),n)s[4].setComponents(l,f,x,y).normalize(),s[5].setComponents(c-l,p-f,M-x,T-y).normalize();else if(s[4].setComponents(c-l,p-f,M-x,T-y).normalize(),e===rn)s[5].setComponents(c+l,p+f,M+x,T+y).normalize();else if(e===Ti)s[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mn)}intersectsSprite(t){Mn.center.set(0,0,0);let e=Jl.distanceTo(t.center);return Mn.radius=.7071067811865476+e,Mn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ws.x=s.normal.x>0?t.max.x:t.min.x,ws.y=s.normal.y>0?t.max.y:t.min.y,ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ws)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Li=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function m(g,x,M,_,v,y,T,S,C,N,A){let L=y/C,U=T/N,k=y/2,$=T/2,O=S/2,B=C+1,X=N+1,j=0,V=0,J=new w;for(let at=0;at<X;at++){let pt=at*U-$;for(let At=0;At<B;At++){let Ct=At*L-k;J[g]=Ct*_,J[x]=pt*v,J[M]=O,c.push(J.x,J.y,J.z),J[g]=0,J[x]=0,J[M]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(At/C),u.push(1-at/N),j+=1}}for(let at=0;at<N;at++)for(let pt=0;pt<C;pt++){let At=f+pt+B*at,Ct=f+pt+B*(at+1),Mt=f+(pt+1)+B*(at+1),Lt=f+(pt+1)+B*at;l.push(At,Ct,Lt),l.push(Ct,Mt,Lt),V+=6}o.addGroup(p,V,A),p+=V,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,g=[],x=n/2,M=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(p,2));function _(){let y=new w,T=new w,S=0,C=(e-t)/n;for(let N=0;N<=r;N++){let A=[],L=N/r,U=L*(e-t)+t;for(let k=0;k<=s;k++){let $=k/s,O=$*l+o,B=Math.sin(O),X=Math.cos(O);T.x=U*B,T.y=-L*n+x,T.z=U*X,u.push(T.x,T.y,T.z),y.set(B,C,X).normalize(),f.push(y.x,y.y,y.z),p.push($,1-L),A.push(m++)}g.push(A)}for(let N=0;N<s;N++)for(let A=0;A<r;A++){let L=g[A][N],U=g[A+1][N],k=g[A+1][N+1],$=g[A][N+1];(t>0||A!==0)&&(h.push(L,U,$),S+=3),(e>0||A!==r-1)&&(h.push(U,k,$),S+=3)}c.addGroup(M,S,0),M+=S}function v(y){let T=m,S=new q,C=new w,N=0,A=y===!0?t:e,L=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*L,0),f.push(0,L,0),p.push(.5,.5),m++;let U=m;for(let k=0;k<=s;k++){let O=k/s*l+o,B=Math.cos(O),X=Math.sin(O);C.x=A*X,C.y=x*L,C.z=A*B,u.push(C.x,C.y,C.z),f.push(0,L,0),S.x=B*.5+.5,S.y=X*.5*L+.5,p.push(S.x,S.y),m++}for(let k=0;k<s;k++){let $=T+k,O=U+k;y===!0?h.push(O,O+1,$):h.push(O+1,O,$),N+=3}c.addGroup(M,N,y===!0?1:2),M+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ws=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new w,y=new w,T=new w;for(let S=0;S<e.length;S+=3)p(e[S+0],v),p(e[S+1],y),p(e[S+2],T),l(v,y,T,_)}function l(_,v,y,T){let S=T+1,C=[];for(let N=0;N<=S;N++){C[N]=[];let A=_.clone().lerp(y,N/S),L=v.clone().lerp(y,N/S),U=S-N;for(let k=0;k<=U;k++)k===0&&N===S?C[N][k]=A:C[N][k]=A.clone().lerp(L,k/U)}for(let N=0;N<S;N++)for(let A=0;A<2*(S-N)-1;A++){let L=Math.floor(A/2);A%2===0?(f(C[N][L+1]),f(C[N+1][L]),f(C[N][L])):(f(C[N][L+1]),f(C[N+1][L+1]),f(C[N+1][L]))}}function c(_){let v=new w;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new w;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,T=M(_)/Math.PI+.5;a.push(y,1-T)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],T=a[_+4],S=Math.max(v,y,T),C=Math.min(v,y,T);S>.9&&C<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new w,v=new w,y=new w,T=new w,S=new q,C=new q,N=new q;for(let A=0,L=0;A<r.length;A+=9,L+=6){_.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(a[L+0],a[L+1]),C.set(a[L+2],a[L+3]),N.set(a[L+4],a[L+5]),T.copy(_).add(v).add(y).divideScalar(3);let U=x(T);g(S,L+0,_,U),g(C,L+2,v,U),g(N,L+4,y,U)}}function g(_,v,y,T){T<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function M(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ve=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new q:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new w,s=[],r=[],a=[],o=new w,l=new St;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(xt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ii=class extends ve{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new q){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xs=class extends ii{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Da(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var So=new w,wo=new w,Xr=new Da,qr=new Da,Yr=new Da,si=class extends ve{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Xr.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),qr.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Yr.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Xr.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),qr.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yr.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Xr.calc(l),qr.calc(l),Yr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eo(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $l(i,t){let e=1-i;return e*e*t}function Kl(i,t){return 2*(1-i)*i*t}function Ql(i,t){return i*i*t}function Si(i,t,e,n){return $l(i,t)+Kl(i,e)+Ql(i,n)}function jl(i,t){let e=1-i;return e*e*e*t}function tc(i,t){let e=1-i;return 3*e*e*i*t}function ec(i,t){return 3*(1-i)*i*i*t}function nc(i,t){return i*i*i*t}function wi(i,t,e,n,s){return jl(i,t)+tc(i,e)+ec(i,n)+nc(i,s)}var Di=class extends ve{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wi(t,s.x,r.x,a.x,o.x),wi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qs=class extends ve{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wi(t,s.x,r.x,a.x,o.x),wi(t,s.y,r.y,a.y,o.y),wi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ni=class extends ve{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ys=class extends ve{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ui=class extends ve{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Si(t,s.x,r.x,a.x),Si(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fi=class extends ve{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Si(t,s.x,r.x,a.x),Si(t,s.y,r.y,a.y),Si(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oi=class extends ve{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Eo(o,l.x,c.x,h.x,u.x),Eo(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this}},Zs=Object.freeze({__proto__:null,ArcCurve:Xs,CatmullRomCurve3:si,CubicBezierCurve:Di,CubicBezierCurve3:qs,EllipseCurve:ii,LineCurve:Ni,LineCurve3:Ys,QuadraticBezierCurve:Ui,QuadraticBezierCurve3:Fi,SplineCurve:Oi}),Js=class extends ve{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zs[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zs[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bi=class extends Js{constructor(t){super(),this.type="Path",this.currentPoint=new q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ni(this.currentPoint.clone(),new q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ui(this.currentPoint.clone(),new q(t,e),new q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Di(this.currentPoint.clone(),new q(t,e),new q(n,s),new q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ii(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class extends Bi{constructor(t){super(t),this.uuid=$e(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Bi().fromJSON(s))}return this}};function ic(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=el(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=lc(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zi(r,a,e,o,l,c,0),a}function el(i,t,e,n,s){let r;if(s===vc(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=To(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=To(a/n|0,i[a],i[a+1],r);return r&&ai(r,r.next)&&(Vi(r),r=r.next),r}function Tn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ai(e,e.next)||Vt(e.prev,e,e.next)===0)){if(Vi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zi(i,t,e,n,s,r,a){if(!i)return;!a&&r&&fc(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rc(i,n,s,r):sc(i)){t.push(l.i,i.i,c.i),Vi(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ac(Tn(i),t),zi(i,t,e,n,s,r,2)):a===2&&oc(i,t,e,n,s,r):zi(Tn(i),t,e,n,s,r,1);break}}}function sc(i){let t=i.prev,e=i,n=i.next;if(Vt(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&bi(s,o,r,l,a,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rc(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(h,u,f),g=Math.max(o,l,c),x=Math.max(h,u,f),M=pa(p,m,t,e,n),_=pa(g,x,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=M&&y&&y.z<=_;){if(v.x>=p&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&bi(o,h,l,u,c,f,v.x,v.y)&&Vt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&bi(o,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=M;){if(v.x>=p&&v.x<=g&&v.y>=m&&v.y<=x&&v!==s&&v!==a&&bi(o,h,l,u,c,f,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&bi(o,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ac(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ai(n,s)&&il(n,e,e.next,s)&&Hi(n,s)&&Hi(s,n)&&(t.push(n.i,e.i,s.i),Vi(e),Vi(e.next),e=i=s),e=e.next}while(e!==i);return Tn(e)}function oc(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gc(a,o)){let l=sl(a,o);a=Tn(a,a.next),l=Tn(l,l.next),zi(a,t,e,n,s,r,0),zi(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lc(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=el(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mc(c))}s.sort(cc);for(let r=0;r<s.length;r++)e=hc(s[r],e);return e}function cc(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hc(i,t){let e=uc(i,t);if(!e)return t;let n=sl(e,i);return Tn(n,n.next),Tn(e,e.next)}function uc(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ai(i,e))return e;do{if(ai(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nl(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hi(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&dc(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function dc(i,t){return Vt(i.prev,i,t.prev)<0&&Vt(t.next,i,i.next)<0}function fc(i,t,e,n){let s=i;do s.z===0&&(s.z=pa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pc(s)}function pc(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function pa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mc(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nl(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function bi(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nl(i,t,e,n,s,r,a,o)}function gc(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_c(i,t)&&(Hi(i,t)&&Hi(t,i)&&xc(i,t)&&(Vt(i.prev,i,t.prev)||Vt(i,t.prev,t))||ai(i,t)&&Vt(i.prev,i,i.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ai(i,t){return i.x===t.x&&i.y===t.y}function il(i,t,e,n){let s=Ts(Vt(i,t,e)),r=Ts(Vt(i,t,n)),a=Ts(Vt(e,n,i)),o=Ts(Vt(e,n,t));return!!(s!==r&&a!==o||s===0&&Es(i,e,t)||r===0&&Es(i,n,t)||a===0&&Es(e,i,n)||o===0&&Es(e,t,n))}function Es(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ts(i){return i>0?1:i<0?-1:0}function _c(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&il(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hi(i,t){return Vt(i.prev,i,i.next)<0?Vt(i,t,i.next)>=0&&Vt(i,i.prev,t)>=0:Vt(i,t,i.prev)<0||Vt(i,i.next,t)<0}function xc(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sl(i,t){let e=ma(i.i,i.x,i.y),n=ma(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function To(i,t,e,n){let s=ma(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vi(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ma(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vc(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ga=class{static triangulate(t,e,n=2){return ic(t,e,n)}},bn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ao(t),Ro(n,t);let a=t.length;e.forEach(Ao);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ro(n,e[l]);let o=ga.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ao(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ro(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gi=class i extends se{constructor(t=new ri([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:yc,v,y=!1,T,S,C,N;if(M){v=M.getSpacedPoints(h),y=!0,f=!1;let K=M.isCatmullRomCurve3?M.closed:!1;T=M.computeFrenetFrames(h,K),S=new w,C=new w,N=new w}f||(x=0,p=0,m=0,g=0);let A=o.extractPoints(c),L=A.shape,U=A.holes;!bn.isClockWise(L)&&(L=L.reverse());for(let K=0,et=U.length;K<et;K++){let st=U[K];bn.isClockWise(st)&&(U[K]=st.reverse())}function $(K){let st=10000000000000001e-36,Y=K[0];for(let ct=1;ct<=K.length;ct++){let _t=ct%K.length,ht=K[_t],Ut=ht.x-Y.x,Rt=ht.y-Y.y,kt=Ut*Ut+Rt*Rt,jt=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Y.x),Math.abs(Y.y)),ge=st*jt*jt;if(kt<=ge){K.splice(_t,1),ct--;continue}Y=ht}}$(L),U.forEach($);let O=U.length,B=L;for(let K=0;K<O;K++){let et=U[K];L=L.concat(et)}function X(K,et,st){return et||Ft("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,st)}let j=L.length;function V(K,et,st){let Y,ct,_t,ht=K.x-et.x,Ut=K.y-et.y,Rt=st.x-K.x,kt=st.y-K.y,jt=ht*ht+Ut*Ut,ge=ht*kt-Ut*Rt;if(Math.abs(ge)>Number.EPSILON){let ee=Math.sqrt(jt),hi=Math.sqrt(Rt*Rt+kt*kt),Dn=et.x-Ut/ee,Ce=et.y+ht/ee,b=st.x-kt/hi,E=st.y+Rt/hi,R=((b-Dn)*kt-(E-Ce)*Rt)/(ht*kt-Ut*Rt);Y=Dn+ht*R-K.x,ct=Ce+Ut*R-K.y;let I=Y*Y+ct*ct;if(I<=2)return new q(Y,ct);_t=Math.sqrt(I/2)}else{let ee=!1;ht>Number.EPSILON?Rt>Number.EPSILON&&(ee=!0):ht<-Number.EPSILON?Rt<-Number.EPSILON&&(ee=!0):Math.sign(Ut)===Math.sign(kt)&&(ee=!0),ee?(Y=-Ut,ct=ht,_t=Math.sqrt(jt)):(Y=ht,ct=Ut,_t=Math.sqrt(jt/2))}return new q(Y/_t,ct/_t)}let J=[];for(let K=0,et=B.length,st=et-1,Y=K+1;K<et;K++,st++,Y++)st===et&&(st=0),Y===et&&(Y=0),J[K]=V(B[K],B[st],B[Y]);let at=[],pt,At=J.concat();for(let K=0,et=O;K<et;K++){let st=U[K];pt=[];for(let Y=0,ct=st.length,_t=ct-1,ht=Y+1;Y<ct;Y++,_t++,ht++)_t===ct&&(_t=0),ht===ct&&(ht=0),pt[Y]=V(st[Y],st[_t],st[ht]);at.push(pt),At=At.concat(pt)}let Ct;if(x===0)Ct=bn.triangulateShape(B,U);else{let K=[],et=[];for(let st=0;st<x;st++){let Y=st/x,ct=p*Math.cos(Y*Math.PI/2),_t=m*Math.sin(Y*Math.PI/2)+g;for(let ht=0,Ut=B.length;ht<Ut;ht++){let Rt=X(B[ht],J[ht],_t);$t(Rt.x,Rt.y,-ct),Y===0&&K.push(Rt)}for(let ht=0,Ut=O;ht<Ut;ht++){let Rt=U[ht];pt=at[ht];let kt=[];for(let jt=0,ge=Rt.length;jt<ge;jt++){let ee=X(Rt[jt],pt[jt],_t);$t(ee.x,ee.y,-ct),Y===0&&kt.push(ee)}Y===0&&et.push(kt)}}Ct=bn.triangulateShape(K,et)}let Mt=Ct.length,Lt=m+g;for(let K=0;K<j;K++){let et=f?X(L[K],At[K],Lt):L[K];y?(C.copy(T.normals[0]).multiplyScalar(et.x),S.copy(T.binormals[0]).multiplyScalar(et.y),N.copy(v[0]).add(C).add(S),$t(N.x,N.y,N.z)):$t(et.x,et.y,0)}for(let K=1;K<=h;K++)for(let et=0;et<j;et++){let st=f?X(L[et],At[et],Lt):L[et];y?(C.copy(T.normals[K]).multiplyScalar(st.x),S.copy(T.binormals[K]).multiplyScalar(st.y),N.copy(v[K]).add(C).add(S),$t(N.x,N.y,N.z)):$t(st.x,st.y,u/h*K)}for(let K=x-1;K>=0;K--){let et=K/x,st=p*Math.cos(et*Math.PI/2),Y=m*Math.sin(et*Math.PI/2)+g;for(let ct=0,_t=B.length;ct<_t;ct++){let ht=X(B[ct],J[ct],Y);$t(ht.x,ht.y,u+st)}for(let ct=0,_t=U.length;ct<_t;ct++){let ht=U[ct];pt=at[ct];for(let Ut=0,Rt=ht.length;Ut<Rt;Ut++){let kt=X(ht[Ut],pt[Ut],Y);y?$t(kt.x,kt.y+v[h-1].y,v[h-1].x+st):$t(kt.x,kt.y,u+st)}}}Dt(),Re();function Dt(){let K=s.length/3;if(f){let et=0,st=j*et;for(let Y=0;Y<Mt;Y++){let ct=Ct[Y];Me(ct[2]+st,ct[1]+st,ct[0]+st)}et=h+x*2,st=j*et;for(let Y=0;Y<Mt;Y++){let ct=Ct[Y];Me(ct[0]+st,ct[1]+st,ct[2]+st)}}else{for(let et=0;et<Mt;et++){let st=Ct[et];Me(st[2],st[1],st[0])}for(let et=0;et<Mt;et++){let st=Ct[et];Me(st[0]+j*h,st[1]+j*h,st[2]+j*h)}}n.addGroup(K,s.length/3-K,0)}function Re(){let K=s.length/3,et=0;me(B,et),et+=B.length;for(let st=0,Y=U.length;st<Y;st++){let ct=U[st];me(ct,et),et+=ct.length}n.addGroup(K,s.length/3-K,1)}function me(K,et){let st=K.length;for(;--st>=0;){let Y=st,ct=st-1;ct<0&&(ct=K.length-1);for(let _t=0,ht=h+x*2;_t<ht;_t++){let Ut=j*_t,Rt=j*(_t+1),kt=et+Y+Ut,jt=et+ct+Ut,ge=et+ct+Rt,ee=et+Y+Rt;Fe(kt,jt,ge,ee)}}}function $t(K,et,st){l.push(K),l.push(et),l.push(st)}function Me(K,et,st){Gt(K),Gt(et),Gt(st);let Y=s.length/3,ct=_.generateTopUV(n,s,Y-3,Y-2,Y-1);oe(ct[0]),oe(ct[1]),oe(ct[2])}function Fe(K,et,st,Y){Gt(K),Gt(et),Gt(Y),Gt(et),Gt(st),Gt(Y);let ct=s.length/3,_t=_.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);oe(_t[0]),oe(_t[1]),oe(_t[3]),oe(_t[1]),oe(_t[2]),oe(_t[3])}function Gt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function oe(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zs[s.type]().fromJSON(s)),new i(n,t.options)}},yc={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new q(r,a),new q(o,l),new q(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],g=t[r*3],x=t[r*3+1],M=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new q(a,1-l),new q(c,1-u),new q(f,1-m),new q(g,1-M)]:[new q(o,1-l),new q(h,1-u),new q(p,1-m),new q(x,1-M)]}};function Mc(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ki=class i extends Ws{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},An=class i extends se{constructor(t=[new q(0,-.5),new q(.5,0),new q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new w,f=new q,p=new w,m=new w,g=new w,x=0,M=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,p.x=M*1,p.y=-x,p.z=M*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:x=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,p.x=M*1,p.y=-x,p.z=M*0,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let _=0;_<=e;_++){let v=n+_*h*s,y=Math.sin(v),T=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*T,a.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),o.push(f.x,f.y);let C=l[3*S+0]*y,N=l[3*S+1],A=l[3*S+0]*T;c.push(C,N,A)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,T=y,S=y+t.length,C=y+t.length+1,N=y+1;r.push(T,S,N),r.push(C,N,S)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wi=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new w,f=new w,p=[],m=[],g=[],x=[];for(let M=0;M<=n;M++){let _=[],v=M/n,y=a+v*o,T=t*Math.cos(y),S=Math.sqrt(t*t-T*T),C=0;M===0&&a===0?C=.5/e:M===n&&l===Math.PI&&(C=-.5/e);for(let N=0;N<=e;N++){let A=N/e,L=s+A*r;u.x=-S*Math.cos(L),u.y=T,u.z=S*Math.sin(L),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(A+C,1-v),_.push(c++)}h.push(_)}for(let M=0;M<n;M++)for(let _=0;_<e;_++){let v=h[M][_+1],y=h[M][_],T=h[M+1][_],S=h[M+1][_+1];(M!==0||a>0)&&p.push(v,y,S),(M!==n-1||l<Math.PI)&&p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(g,3)),this.setAttribute("uv",new wt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new w,p=new w,m=new w;for(let g=0;g<=n;g++){let x=a+g/n*o;for(let M=0;M<=s;M++){let _=M/s*r;p.x=(t+e*Math.cos(x))*Math.cos(_),p.y=(t+e*Math.cos(x))*Math.sin(_),p.z=e*Math.sin(x),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(M/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let M=(s+1)*g+x-1,_=(s+1)*(g-1)+x-1,v=(s+1)*(g-1)+x,y=(s+1)*g+x;l.push(M,_,y),l.push(_,v,y)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xi=class i extends se{constructor(t=new Fi(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,l=new w,c=new q,h=new w,u=[],f=[],p=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(p,2));function g(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),_(),M()}function x(v){h=t.getPointAt(v/e,h);let y=a.normals[v],T=a.binormals[v];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,N=Math.sin(C),A=-Math.cos(C);l.x=A*y.x+N*T.x,l.y=A*y.y+N*T.y,l.z=A*y.z+N*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function M(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let T=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),C=(s+1)*v+y,N=(s+1)*(v-1)+y;m.push(T,S,N),m.push(S,C,N)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rl(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Co(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Co(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function he(i){let t={};for(let e=0;e<i.length;e++){let n=rl(i[e]);for(let s in n)t[s]=n[s]}return t}function Co(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}var Cn=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Te,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Jn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function As(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$s=class extends hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aa,endingEnd:aa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oa:r=t,o=2*e-n;break;case la:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oa:a=t,l=2*n-e;break;case la:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,M=-f*x+2*f*g-f*m,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,v=(-1-p)*x+(1.5+p)*g+.5*m,y=p*x-p*g;for(let T=0;T!==o;++T)r[T]=M*a[h+T]+_*a[c+T]+v*a[l+T]+y*a[u+T];return r}},Ks=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Qs=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},js=class extends hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),g=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*g+a[l+x]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let g=a[c+m],x=a[l+m],M=p*f+m*2,_=u[M],v=u[M+1],y=t*f+m*2,T=h[y],S=h[y+1],C=Sc(n,e,_,T,s);r[m]=al(C,g,v,S,x)}return r}};function al(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bc(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sc(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=al(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bc(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jn(e,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jn(t.times,Array),values:Jn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),As(t.settings)&&(n.settings={inTangents:Jn(t.settings.inTangents,Array),outTangents:Jn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ks(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $s(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new js(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ei:e=this.InterpolantFactoryMethodDiscrete;break;case Fs:e=this.InterpolantFactoryMethodLinear;break;case Ps:e=this.InterpolantFactoryMethodSmooth;break;case ra:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ei;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Ps;case this.InterpolantFactoryMethodBezier:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;As(this.settings)&&(Io(this.settings.inTangents,t),Io(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;As(this.settings)&&(Po(this.settings.inTangents,t),Po(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rl(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ps,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,As(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Io(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Po(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ye.prototype.ValueTypeName="";ye.prototype.TimeBufferType=Float32Array;ye.prototype.ValueBufferType=Float32Array;ye.prototype.DefaultInterpolation=Fs;var un=class extends ye{constructor(t,e,n){super(t,e,n)}};un.prototype.ValueTypeName="bool";un.prototype.ValueBufferType=Array;un.prototype.DefaultInterpolation=Ei;un.prototype.InterpolantFactoryMethodLinear=void 0;un.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}};tr.prototype.ValueTypeName="color";var er=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}};er.prototype.ValueTypeName="number";var nr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},qi=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nr(this.times,this.values,this.getValueSize(),t)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var dn=class extends ye{constructor(t,e,n){super(t,e,n)}};dn.prototype.ValueTypeName="string";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=Ei;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}};ir.prototype.ValueTypeName="vector";var sr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ol=new sr,rr=class{constructor(t){this.manager=t!==void 0?t:ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Zr=new St,Lo=new w,Do=new w,or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=Ia,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lo),Do.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Do),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zr,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ti||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rs=new w,Cs=new Qt,Be=new w,lr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rs,Cs,Be),Be.x===1&&Be.y===1&&Be.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rs,Cs,Be.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rs,Cs,Be),Be.x===1&&Be.y===1&&Be.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rs,Cs,Be.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sn=new w,No=new q,Uo=new q,cr=class extends lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sn.x,sn.y).multiplyScalar(-t/sn.z),sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sn.x,sn.y).multiplyScalar(-t/sn.z)}getViewSize(t,e){return this.getViewBounds(t,No,Uo),e.subVectors(Uo,No)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _a=class extends or{constructor(){super(new cr(90,1,.5,500)),this.isPointLightShadow=!0}},oi=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _a}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}};var fn=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Na="\\[\\]\\.:\\/",wc=new RegExp("["+Na+"]","g"),Ua="[^"+Na+"]",Ec="[^"+Na.replace("\\.","")+"]",Tc=/((?:WC+[\/:])*)/.source.replace("WC",Ua),Ac=/(WCOD+)?/.source.replace("WCOD",Ec),Rc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ua),Cc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ua),Ic=new RegExp("^"+Tc+Ac+Rc+Cc+"$"),Pc=["material","materials","bones","map"],Is=["__proto__","constructor","prototype"],xa=class{constructor(t,e,n){let s=n||Ot.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ot=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wc,"")}static parseTrackName(t){let e=Ic.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Is.includes(n)||Is.includes(e.objectIndex)||Is.includes(s)||Is.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=xa;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tf=new Float32Array(1);var va=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Vc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gc=`#ifdef USE_ALPHAHASH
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
#endif`,kc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yc=`#ifdef USE_AOMAP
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
#endif`,Zc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jc=`#ifdef USE_BATCHING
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
#endif`,$c=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,th=`#ifdef USE_IRIDESCENCE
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
#endif`,eh=`#ifdef USE_BUMPMAP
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
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ah=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hh=`#define PI 3.141592653589793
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
} // validated`,uh=`vec3 transformedNormal = objectNormal;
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
#endif`,dh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ph=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",_h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xh=`#ifdef USE_ENVMAP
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
#endif`,vh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yh=`#ifdef USE_ENVMAP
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
#endif`,Mh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Th=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ah=`#ifdef USE_GRADIENTMAP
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
}`,Rh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ch=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ph=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lh=`#ifdef USE_ANISOTROPY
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
#endif`,Dh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oh=`PhysicalMaterial material;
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
#endif`,Bh=`uniform sampler2D dfgLUT;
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
}`,zh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$h=`#if defined( USE_POINTS_UV )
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
#endif`,Kh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tu=`#if defined( USE_MORPHCOLORS )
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
#endif`,eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nu=`#ifdef USE_MORPHTARGETS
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
#endif`,iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cu=`#ifdef USE_NORMALMAP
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
#endif`,hu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,du=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eu=`float getShadowMask() {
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
}`,Tu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Au=`#ifdef USE_SKINNING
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
#endif`,Ru=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cu=`#ifdef USE_SKINNING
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
#endif`,Iu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Du=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nu=`#ifdef USE_TRANSMISSION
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
#endif`,Uu=`#ifdef USE_TRANSMISSION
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vu=`uniform sampler2D t2D;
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
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ku=`uniform float backgroundBlurriness;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qu=`#include <common>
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
}`,Yu=`#if DEPTH_PACKING == 3200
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
}`,Zu=`#define DISTANCE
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
}`,Ju=`#define DISTANCE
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ku=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`uniform float scale;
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
}`,ju=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#define LAMBERT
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
}`,id=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,rd=`#define MATCAP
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
}`,ad=`#define NORMAL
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
}`,od=`#define NORMAL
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
}`,ld=`#define PHONG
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
}`,cd=`#define PHONG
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
}`,hd=`#define STANDARD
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
}`,ud=`#define STANDARD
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
}`,dd=`#define TOON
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
}`,fd=`#define TOON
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
}`,pd=`uniform float size;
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#include <common>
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
}`,_d=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,vd=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Vc,alphahash_pars_fragment:Gc,alphamap_fragment:kc,alphamap_pars_fragment:Wc,alphatest_fragment:Xc,alphatest_pars_fragment:qc,aomap_fragment:Yc,aomap_pars_fragment:Zc,batching_pars_vertex:Jc,batching_vertex:$c,begin_vertex:Kc,beginnormal_vertex:Qc,bsdfs:jc,iridescence_fragment:th,bumpmap_pars_fragment:eh,clipping_planes_fragment:nh,clipping_planes_pars_fragment:ih,clipping_planes_pars_vertex:sh,clipping_planes_vertex:rh,color_fragment:ah,color_pars_fragment:oh,color_pars_vertex:lh,color_vertex:ch,common:hh,defaultnormal_vertex:uh,displacementmap_pars_vertex:dh,displacementmap_vertex:fh,emissivemap_fragment:ph,emissivemap_pars_fragment:mh,colorspace_fragment:gh,colorspace_pars_fragment:_h,envmap_fragment:xh,envmap_common_pars_fragment:vh,envmap_pars_fragment:yh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Lh,envmap_vertex:bh,fog_vertex:Sh,fog_pars_vertex:wh,fog_fragment:Eh,fog_pars_fragment:Th,gradientmap_pars_fragment:Ah,lightmap_pars_fragment:Rh,lights_lambert_fragment:Ch,lights_lambert_pars_fragment:Ih,lights_pars_begin:Ph,lights_toon_fragment:Dh,lights_toon_pars_fragment:Nh,lights_phong_fragment:Uh,lights_phong_pars_fragment:Fh,lights_physical_fragment:Oh,lights_physical_pars_fragment:Bh,lights_fragment_begin:zh,lights_fragment_maps:Hh,lights_fragment_end:Vh,lightprobes_pars_fragment:Gh,logdepthbuf_fragment:kh,logdepthbuf_pars_fragment:Wh,logdepthbuf_pars_vertex:Xh,logdepthbuf_vertex:qh,map_fragment:Yh,map_pars_fragment:Zh,map_particle_fragment:Jh,map_particle_pars_fragment:$h,metalnessmap_fragment:Kh,metalnessmap_pars_fragment:Qh,morphinstance_vertex:jh,morphcolor_vertex:tu,morphnormal_vertex:eu,morphtarget_pars_vertex:nu,morphtarget_vertex:iu,normal_fragment_begin:su,normal_fragment_maps:ru,normal_pars_fragment:au,normal_pars_vertex:ou,normal_vertex:lu,normalmap_pars_fragment:cu,clearcoat_normal_fragment_begin:hu,clearcoat_normal_fragment_maps:uu,clearcoat_pars_fragment:du,iridescence_pars_fragment:fu,opaque_fragment:pu,packing:mu,premultiplied_alpha_fragment:gu,project_vertex:_u,dithering_fragment:xu,dithering_pars_fragment:vu,roughnessmap_fragment:yu,roughnessmap_pars_fragment:Mu,shadowmap_pars_fragment:bu,shadowmap_pars_vertex:Su,shadowmap_vertex:wu,shadowmask_pars_fragment:Eu,skinbase_vertex:Tu,skinning_pars_vertex:Au,skinning_vertex:Ru,skinnormal_vertex:Cu,specularmap_fragment:Iu,specularmap_pars_fragment:Pu,tonemapping_fragment:Lu,tonemapping_pars_fragment:Du,transmission_fragment:Nu,transmission_pars_fragment:Uu,uv_pars_fragment:Fu,uv_pars_vertex:Ou,uv_vertex:Bu,worldpos_vertex:zu,background_vert:Hu,background_frag:Vu,backgroundCube_vert:Gu,backgroundCube_frag:ku,cube_vert:Wu,cube_frag:Xu,depth_vert:qu,depth_frag:Yu,distance_vert:Zu,distance_frag:Ju,equirect_vert:$u,equirect_frag:Ku,linedashed_vert:Qu,linedashed_frag:ju,meshbasic_vert:td,meshbasic_frag:ed,meshlambert_vert:nd,meshlambert_frag:id,meshmatcap_vert:sd,meshmatcap_frag:rd,meshnormal_vert:ad,meshnormal_frag:od,meshphong_vert:ld,meshphong_frag:cd,meshphysical_vert:hd,meshphysical_frag:ud,meshtoon_vert:dd,meshtoon_frag:fd,points_vert:pd,points_frag:md,shadow_vert:gd,shadow_frag:_d,sprite_vert:xd,sprite_frag:vd};var nt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ll={basic:{uniforms:he([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:he([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:he([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:he([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:he([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:he([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:he([nt.points,nt.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:he([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:he([nt.common,nt.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:he([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:he([nt.sprite,nt.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:he([nt.common,nt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:he([nt.lights,nt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};ll.physical={uniforms:he([ll.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var yd=new gt;yd.set(-1,0,0,0,1,0,0,0,1);var m_={[ba]:"LINEAR_TONE_MAPPING",[Sa]:"REINHARD_TONE_MAPPING",[wa]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Aa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Ta]:"CUSTOM_TONE_MAPPING"};var g_=new Float32Array(16),__=new Float32Array(9),x_=new Float32Array(4);var v_={[ba]:"Linear",[Sa]:"Reinhard",[wa]:"Cineon",[Ea]:"ACESFilmic",[Aa]:"AgX",[Ra]:"Neutral",[Ta]:"Custom"};var y_={[Fo]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};var M_={[qo]:"ENVMAP_MODE_REFRACTION"};var b_={[Ma]:"ENVMAP_BLENDING_MULTIPLY",[ko]:"ENVMAP_BLENDING_MIX",[Wo]:"ENVMAP_BLENDING_ADD"};var Md=new gt;Md.set(-1,0,0,0,1,0,0,0,1);var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var It=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Z=(i,t,e)=>i+(t-i)*e,mn=i=>(i=It(i))*i*(3-2*i),rt=(i,t,e)=>mn((e-i)/(t-i)),bt=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Xt=Math.PI*2;function $i(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var P=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),E_=Object.keys(P).length,pl=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],W=Object.fromEntries(pl.map((i,t)=>[i,t])),bd={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Sd={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},wd={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},Ed=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Oa=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Td=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],Ad=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Ve=(i,t)=>i[Math.floor(t*i.length)%i.length];function Rd(i,t){let e=$i(i+11),n=Ve(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Ve(["none","none","flat","beanie","none","hat","flat","none","beanie"],e()),r=!t&&e()<.2,a={skin:Ve(Ed,e()),coat:Ve(Oa,e()),legs:Ve(Td,e()),accent:Ve(Oa,e()),hair:r?"#e9e2d6":Ve(Ad,e()),trim:Ve(Oa,e()),shoe:Ve(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:Z(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:Ve(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&s!=="hat"&&e()<.3?.4+e()*.6:0,scarf:e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:a}}function Cd({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:a=!0}){let o=i?wd[i]:Rd(t,e);if(!o)throw new Error(`Nobody here is called ${i}`);let l={...bd,...o,...s,child:e};return n&&(l.height=n),a||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...Sd,...o.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(i?i.length*13+i.charCodeAt(0):0),l}function Id(i){let t=i.height,e=i.child?It((1.5-t)/.5):0,n=Z(.136,.121,e),s=t-n*2,r=s*Z(.606,.575,e),a=s*Z(.958,.945,e),o=t/1.68,l=Z(.158,.142,e)*i.wide*Z(1,o,.8),c=(a-r)*Z(.55,.6,e),h=c*.86,u=1+i.belly*.1,f=[l+c*.16*u,a-.03-c*.985,-.02],p=[f[0]+h*.03,f[1]-h*.985,f[2]+h*.15],m=([v,y,T])=>[-v,y,T],g=.078*Z(1,o,.7)*(1+i.belly*.2),x=.07*Z(1,o,.6),M=Z(x,r,.515),_=[];_[P.pelvis]=[0,r+.03*o,0],_[P.spine]=[0,Z(r,a,.3),-.01],_[P.chest]=[0,Z(r,a,.62),-.015],_[P.neck]=[0,a+.01,-.012],_[P.head]=[0,s+.03*o,0],_[P.armL]=[l,a-.03,-.012],_[P.foreL]=f,_[P.handL]=p,_[P.armR]=m(_[P.armL]),_[P.foreR]=m(f),_[P.handR]=m(p),_[P.legL]=[g,r,0],_[P.shinL]=[g,M,.012],_[P.footL]=[g,x,-.01],_[P.legR]=m(_[P.legL]),_[P.shinR]=m(_[P.shinL]),_[P.footR]=m(_[P.footL]);for(let v of["skirtF","skirtB","skirtL","skirtR"])_[P[v]]=[0,r+.03*o,0];return _[P.skirtF2]=[0,M,.09],_[P.skirtB2]=[0,M,-.09],_[P.tail]=[.05*o,a+.02,.1*o],_[P.tail2]=[.06*o,a-.17*o,.13*o],_[P.lamp]=[0,0,0],_[P.tool]=[0,0,0],{at:_,h:t,k:o,c:e,skull:n,top:s,hip:r,shoulder:a,sw:l,arm:c,fore:h,hx:g,ankle:x,knee:M,thigh:r-M,shin:M-x,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Va=class{constructor(t,e){this.detail=t,this.random=$i(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:a=!1,open:o=!1,rough:l=.0016,from:c=0,to:h=Xt}){let u=Array.isArray(e)?e:Array.from({length:e+1},(v,y)=>y/e),f=o?t+1:t,p=this.points.length/3,m=[];for(let v of u)for(let y=0;y<f;y++)m.push(n(c+(h-c)*y/t,v,y,t));let g=[];for(let v=0;v+1<u.length;v++)for(let y=0;y<t;y++){let T=v*f+y,S=v*f+(y+1)%f,C=T+f,N=S+f,A=(y+v)%2?[T,S,C,S,N,C]:[T,S,N,T,N,C];g.push(...a?A.reverse():A)}let x=()=>{let v=m.map(()=>[0,0,0]);for(let y=0;y<g.length;y+=3){let[T,S,C]=[m[g[y]],m[g[y+1]],m[g[y+2]]],[N,A,L,U,k,$]=[S[0]-T[0],S[1]-T[1],S[2]-T[2],C[0]-T[0],C[1]-T[1],C[2]-T[2]],O=[A*$-L*k,L*U-N*$,N*k-A*U];for(let B=0;B<3;B++)for(let X=0;X<3;X++)v[g[y+B]][X]+=O[X]}for(let y of v){let T=Math.hypot(...y)||1;for(let S=0;S<3;S++)y[S]/=T}return v},M=x();l>0&&(m.forEach((v,y)=>{let T=m[y+(y%f===f-1?-1:1)],S=(this.random()-.5)*2*l*It(Math.hypot(T[0]-v[0],T[1]-v[1],T[2]-v[2])/.009);for(let C=0;C<3;C++)v[C]+=M[y][C]*S}),M=x());let _=0;for(let v of u)for(let y=0;y<f;y++,_++){let T=c+(h-c)*y/t,[S,C=1,N=0]=s(T,v,m[_]);this.points.push(...m[_]),this.normals.push(...M[_]),this.slots.push(S),this.shades.push(C),this.warms.push(N);let A=r(m[_],T,v).filter(([,U])=>U>.004).sort((U,k)=>k[1]-U[1]).slice(0,4),L=A.reduce((U,[,k])=>U+k,0)||1;for(let U=0;U<4;U++)this.bones.push(A[U]?.[0]??0),this.weights.push((A[U]?.[1]??0)/L)}for(let v of g)this.index.push(p+v)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:a,turn:o,rough:l}){let c=o?new Qt().setFromEuler(new Te(...o)):void 0,h=new w;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:a,rough:l,at:(u,f)=>{let p=.02+f*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(p)*e[0],-Math.cos(p)*e[1],Math.cos(u)*Math.sin(p)*e[2]),c&&h.applyQuaternion(c),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:a=1,rough:o,shape:l,inside:c=!1}){let h=Qe(t.map(x=>[x[0],x[1],x[2],x[3],x[4]??1])),[u,f,p,m,g]=[new w,new w,new w,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:o,flip:!c,at:(x,M)=>{h(M,m),h(Math.min(1,M+.01),g);let _=h(Math.max(0,M-.01),[]);u.set(g[0]-_[0],g[1]-_[1],g[2]-_[2]).normalize(),f.set(1,0,0),Math.abs(u.x)>.9&&f.set(0,1,0),f.addScaledVector(u,-f.dot(u)).normalize(),p.crossVectors(u,f);let v=m[3],y=l?l(x,M):1,[T,S]=[Math.sin(x)*v*y,Math.cos(x)*v*m[4]*a*y];return[m[0]+f.x*T+p.x*S,m[1]+f.y*T+p.y*S,m[2]+f.z*T+p.z*S]}})}patch(t,[e,n],[s,r],{lift:a=.006,cols:o=6,rows:l=6,paint:c,bind:h,round:u=0}){let[f,p]=[this.count(o,2)+2,this.count(l,2)+2],m=.01,g=(M,_)=>It((M-1)/(_-2)),x=(M,_,v)=>{let y=Z(e,n,M),T=Z(s,r,_);u&&(y=Z(y,(e+n)/2,u*(1-_)**4));let S=t(y,T),[C,N]=[t(y+m,T),t(y,T+m)],[A,L,U,k,$,O]=[C[0]-S[0],C[1]-S[1],C[2]-S[2],N[0]-S[0],N[1]-S[1],N[2]-S[2]],B=[L*O-U*$,U*k-A*O,A*$-L*k],X=Math.hypot(...B)||1;return S.map((j,V)=>j+B[V]/X*v)};this.net({cols:f,rows:p,open:!0,from:0,to:1,paint:c,bind:h,rough:6e-4,at:(M,_)=>{let[v,y]=[Math.round(M*f),Math.round(_*p)],T=v===0||y===0||v===f||y===p;return x(g(v,f),g(y,p),T?-.004:a)}})}};function Qe(i){let t=i.length-1;return(e,n=[])=>{let s=It(e)*t,r=Math.min(t-1,Math.floor(s)),a=s-r,[o,l,c,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<l.length;u++)n[u]=.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a*a*a);return n}}function Pd(i,t){let e=new Va(t,i.seed),n=Id(i),{at:s,k:r,hip:a,shoulder:o,knee:l,ankle:c,top:h,skull:u,sw:f,arm:p,fore:m}=n,g=t>.6,x=$i(i.seed+3),M=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",_=Z(1,r,.75)*Z(1,i.wide,.7),v=(b,E=1,R=0)=>()=>[b,E,R],y=(...b)=>()=>b.map(E=>[E,1/b.length]),T=Math.max(.03,i.hem*a),S=Z(a,o,.7),C=Z(a,o,.36),N=i.belly,A=i.hunch,L=i.garment==="dress"?.93:1,U=i.flare*(M?1.6:1),k=[a+.02,.158+N*.035+U*.35,.122+N*.07+U*.25,.128+N*.02+U*.3,.2],$=[...M?[[T,.165+U,.15+U*.8,.155+U,1],[Z(T,a,.45),.162+U*.75+N*.02,.14+U*.6+N*.035,.148+U*.7,.75]]:[[T,.163+U+N*.03,.128+U+N*.06,.132+U+N*.02,.35]],k,[C,(.138+N*.066)*L,.108+N*.105,.098+N*.01+A*.02,.05],[S,.158+N*.022,.118+N*.05-A*.01,.112+A*.055,0],[o-.045,.172,.092+N*.02,.112+A*.045,0],[o-.004,.148,.072,.092+A*.02,0],[o+.026,.082,.058,.07,0],[o+.045,.056,.05,.054,0]].map(([b,E,R,I,D])=>[b,E*_*(b>S-.01?f/(.158*_):1),R*_,I*_,D]),O=Qe($),B=[5+Math.floor(x()*3),8+Math.floor(x()*4),x()*9,x()*9],X=b=>.55*Math.sin(B[0]*b+B[2])+.45*Math.sin(B[1]*b+B[3]+Math.sin(b)*1.3),j=[],V=(b,E,R=1)=>{O(E,j);let[I,D,z,G,Q]=j,[tt,dt]=[Math.sin(b),Math.cos(b)],ft=.86,mt=R*(1+Q*(i.garment==="dress"?.1:M?.07:.05)*X(b));return[Math.sign(tt)*Math.abs(tt)**ft*D*mt,I+(M?Q*.012*X(b+.4):0),Math.sign(dt)*Math.abs(dt)**ft*(dt>0?z:G)*mt-.006-A*.012*rt(C,S,I)]},J=b=>{let[E,R]=[0,1];for(let I=0;I<18;I++)O((E+R)/2,j)[0]<b?E=(E+R)/2:R=(E+R)/2;return E},at=(b,E)=>{let R=b[1],I=rt(Z(a,o,.42),Z(a,o,.75),R),D=rt(a+.02,Z(a,o,.36),R)-I,z=rt(o-.005,o+.05,R)*.7,G=rt(a+.07*r,a-.1*r,R)*(M?1:.8),Q=rt(l+.1*r,l-.07*r,R),[tt,dt]=[Math.sin(E)**2,Math.cos(E)],ft=dt>0?dt*dt:0,mt=dt<0?dt*dt:0;return[[P.neck,z],[P.chest,I-z],[P.spine,D],[P.pelvis,Math.max(0,1-I-D)*(1-G)],[P.skirtF,G*ft*(1-Q)],[P.skirtB,G*mt*(1-Q)],[pt(E)?P.skirtL:P.skirtR,G*tt*(1-Q*.88)],[P.skirtF2,G*Q*(ft+(dt>0?tt*.88:0))],[P.skirtB2,G*Q*(mt+(dt>0?0:tt*.88))]]},pt=b=>Math.sin(b)>=0,At=(b,E)=>1-.2*Math.abs(Math.sin(b))**3*rt(a-.1,a+.1,E)*rt(o,S,E),Ct=$.length,Mt=W.coat,Lt=i.belt?[J(C-.022*r),J(C+.022*r)]:[2,2],Dt=b=>{if(!i.bands)return!1;let E=(b-T)/r;return E>.045&&E<.075||E>.095&&E<.16||E>.18&&E<.195},Re=[];if(i.bands)for(let b of[.045,.075,.095,.16,.18,.195])Re.push(J(T+b*r)-.002,J(T+b*r)+.002);if(i.piping)for(let b of[.018,.038])Re.push(J(T+b*r)-.002,J(T+b*r)+.002);let me=Array.from({length:e.count(M?26:20,8)+1},(b,E,R)=>E/e.count(M?26:20,8)),$t=[...new Set([...me,...g?Re:[]])].filter(b=>b>=0&&b<=1).sort((b,E)=>b-E);e.net({cols:e.count(44,9),rows:$t,at:(b,E)=>V(b,E),bind:at,rough:.0022*r,paint:(b,E,R)=>{let I=R[1],D=At(b,I)*(.8+.2*rt(T,T+.45*r,I))*(1-.3*Me(X(b))*rt(a+.05,T,I));if(Dt(I-(M?.012*X(b+.4):0)))return[W.trim,D];let z=I-T-.012*X(b+.4)*(M?1:0);return i.piping&&z>.018*r&&z<.038*r?[W.trim,D]:[Mt,D]}});function Me(b){return It(-b)}t>.15&&e.net({cols:e.count(28,8),rows:g?2:1,flip:!0,rough:0,at:(b,E)=>{let R=V(b,E*.16,.965);return E===0?V(b,0,1):R},bind:at,paint:(b,E)=>[W.lining,.9-E*.5]});let Fe=(b,E,R,I,D)=>e.patch(V,[R,I],[J(b),J(E)],{bind:at,...D});if((g||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:at,at:(b,E)=>V(b,Z(Lt[0],Lt[1],E),E===0||E===1?.99:g?1.085:1.12),paint:v(i.garment==="dress"?W.accent:W.trim,.95)}),g){if(i.garment==="coat"||i.garment==="jacket"){Fe(T+.006,o-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:v(W.coat,1.06)});for(let b=0;b<(i.buttons?5:4);b++){let E=V(.085,J(Z(a-.02,o-.07*r,b/(i.buttons?4:3))));e.ball([E[0],E[1],E[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>at(E,.05),paint:v(i.buttons?W.metal:W.trim,1.1)})}if(i.buttons)for(let b=0;b<5;b++){let E=V(-.42,J(Z(a-.02,o-.07*r,b/4)));e.ball([E[0],E[1],E[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>at(E,-.4),paint:v(W.metal,1.1)})}}if(i.pockets){for(let b of[1,-1]){let E=M?a-.1*r:a-.075*r;Fe(E-.02*r,E+.095*r,b*.42,b*1,{lift:.009,paint:(R,I)=>[W.coat,I>.8?.8:1.05],round:.12}),Fe(E+.075*r,E+.1*r,b*.4,b*1.02,{lift:.013,rows:2,paint:v(W.trim,1)})}M||Fe(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:v(W.coat,1.06)})}}if(i.apron){let b=M?Math.max(T+.1,a*.35):a*.56,E=M?V:(z,G)=>{let Q=Z(b,o-.08*r,G),tt=V(z,J(Math.max(Q,T))),dt=It((a+.06-Q)/(a*.5));return[tt[0]*(1+dt*.06),Q,tt[2]+.012+dt*.012*(1+Math.sin(z*7))-dt*dt*.03]},R=(z,G)=>Z(.52,1.18,rt(.78,.66,G))*(z*2-1),I=e.count(16,4)+2,D=e.count(20,5)+2;if(e.net({cols:I,rows:D,open:!0,from:0,to:1,rough:.001,bind:(z,G,Q)=>at(z,R(G,Q)),at:(z,G)=>{let[Q,tt]=[It((z*I-1)/(I-2)),It((G*D-1)/(D-2))],dt=z===0||z===1||G===0||G===1,ft=E(R(Q,tt),M?Z(J(b),J(S+.02),tt):tt),mt=Math.hypot(ft[0],ft[2])||1,ot=dt?-.004:.012;return[ft[0]+ft[0]/mt*ot,ft[1],ft[2]+ft[2]/mt*ot]},paint:(z,G)=>[W.apron,(.9+.12*G)*(Math.abs(z-.5)>.47?.92:1)]}),g){M||e.net({cols:30,rows:[0,.3,.7,1],bind:at,at:(z,G)=>{let Q=V(z,J(C+(G-.5)*.028*r+.005),G===0||G===1?1:1.075);return[Q[0],Q[1],Q[2]+.004]},paint:v(W.apron,.82)});for(let z of[1,-1])e.tube([0,.35,.7,1].map(G=>{let Q=Z(o-.09*r,o+.03*r,G),tt=V(z*Z(.5,1.7,G),J(Q));return[tt[0]*1.03,tt[1]+.006,tt[2]+.012*(1-G),.0085,.6]}),{cols:6,bind:Gt(P.chest),paint:v(W.apron,.85)})}}function Gt(b){return()=>[[b,1]]}let oe=.062*_*(1+N*.25),K=i.garment==="dress";for(let b of[1,-1]){let[E,R,I]=b>0?[P.legL,P.shinL,P.footL]:[P.legR,P.shinR,P.footR],D=n.hx*b,z=ft=>{let mt=rt(l+.05*r,l-.05*r,ft[1]);return[[E,1-mt],[R,mt]]},G=K?.7:1;e.tube([[D,a-.01,0,oe*1.12],[D,Z(a,l,.5),.004,oe*1.02*G],[D,l,.012,oe*.9*G],[D,Z(l,c,.5),-.004,oe*.86*G],[D,c+.01,-.012,oe*(K?.6:.88)]],{cols:13,rows:e.count(12,5),bind:z,paint:(ft,mt)=>[W.legs,.72+.28*mt-(mt>.97?.3:0)],rough:.002});let Q=.95*Z(1,r,.85),tt=Qe([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),dt=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[I,1]],rough:.001,flip:!0,at:(ft,mt)=>{tt(mt,dt);let[ot,ut]=[Math.sin(ft),Math.cos(ft)],Ht=mt>.4?.008*rt(.4,1,mt):0;return[D+ot*dt[1]*Q*(ut<0?1.04:.95)+b*.012*rt(.3,1,mt),(ut>0?dt[2]*ut**.8*Q+.02:.02+ut*.02)+Ht,(dt[0]+.004)*Q]},paint:(ft,mt,ot)=>[W.shoe,ot[1]<.016?.55:.95+.12*bt(mt,.85,.12)]}),e.tube([[D,c+.045*r,-.012,.045*Q],[D,c+.01,-.01,.043*Q],[D,.03,-.004,.036*Q]],{cols:11,rows:g?3:[0,1],bind:()=>[[I,1]],paint:v(W.shoe,.9)})}let et=i.sleeves==="rolled",st=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let b of[1,-1]){let[E,R,I]=b>0?[P.armL,P.foreL,P.handL]:[P.armR,P.foreR,P.handR],[D,z,G]=[s[E],s[R],s[I]],Q=.05*_*(1+N*.12)*(i.shawl||i.garment==="cloak"?.86:1),tt=(Kt,te,Nn)=>Kt.map((ui,ji)=>Z(ui,te[ji],Nn)),dt=Kt=>{let te=rt(z[1]+.045*r,z[1]-.045*r,Kt[1]);return[[E,1-te],[R,te]]},mt=[[...[D[0]-b*.05*r,D[1]+.014*r,D[2]],.004],[D[0]-b*.026*r,D[1]-.004*r,D[2],Q*.86,1.2],[...tt(D,z,.13),Q*1.12,1.16],[...tt(D,z,.55),Q*1.04,1.08],[...z,Q*.96],...et?[[...tt(z,G,.1),Q*1.08]]:[[...tt(z,G,.5),Q*Z(.92,1.1,st),Z(1,1.25,st)],[...tt(z,G,.93),Q*Z(.84,1.25,st),Z(1,1.6,st)]]];e.tube(mt,{cols:13,rows:e.count(18,6),bind:dt,rough:.002,paint:(Kt,te)=>[W.coat,(.86+.16*rt(0,.4,te))*(Math.sin(Kt)*b<-.3?.82:1)*(et&&te>.93?1.12:1)]});let ot=mt[mt.length-1];if(g){let Kt=et?tt(z,G,.02):tt(z,G,.78),te=i.cuffs||i.piping||i.bands?W.trim:W.coat;(!st||i.bands)&&e.tube([[...Kt,ot[3]*.985],[...tt(Kt,ot.slice(0,3),.1),ot[3]*1.1],[...tt(Kt,ot.slice(0,3),.95),ot[3]*1.1],[...tt(Kt,ot.slice(0,3),1.04),ot[3]*.9]].map(Nn=>[...Nn,ot[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:dt,paint:v(et?W.coat:te,1.05),rough:8e-4}),e.tube([[...ot.slice(0,3),ot[3]*.98,ot[4]??1],[...tt(ot.slice(0,3),z,.06),ot[3]*.8,ot[4]??1],[...tt(ot.slice(0,3),z,.2),.002]],{cols:13,rows:3,bind:dt,paint:v(W.lining,.8),rough:0,inside:!0})}e.tube([[...tt(z,G,et?.02:.6),.034*_*(et?1.05:1)],[...tt(z,G,.6),.032*_],[...G,.0235*_],[G[0],G[1]-.014,G[2]+.002,.024*_]],{cols:10,rows:g?4:[0,1],bind:Gt(R),paint:v(W.skin,.96)});let ut=1*Z(1,r,.75),Ht=-b,be=[[G[0],G[1]+.012,G[2],.021*ut,1.05],[G[0],G[1]-.024*ut,G[2]+.004,.0205*ut,1.75],[G[0]+Ht*.002,G[1]-.06*ut,G[2]+.008,.019*ut,2.05],[G[0]+Ht*.012*ut,G[1]-.094*ut,G[2]+.012,.0165*ut,2],[G[0]+Ht*.028*ut,G[1]-.122*ut,G[2]+.012,.0125*ut,1.95],[G[0]+Ht*.036*ut,G[1]-.132*ut,G[2]+.012,.003,1.6]];e.tube(be,{cols:14,rows:e.count(12,4),bind:Gt(I),rough:8e-4,paint:(Kt,te)=>[W.skin,1-.1*rt(.5,1,te)*(.5+.5*Math.cos(Math.cos(Kt)*9)),.25*rt(.6,1,te)]}),g&&e.tube([[G[0]+Ht*.004,G[1]-.018*ut,G[2]+.02*ut,.012*ut],[G[0]+Ht*.012*ut,G[1]-.045*ut,G[2]+.041*ut,.0125*ut],[G[0]+Ht*.022*ut,G[1]-.072*ut,G[2]+.047*ut,.01*ut],[G[0]+Ht*.026*ut,G[1]-.082*ut,G[2]+.046*ut,.002]],{cols:8,rows:7,bind:Gt(I),paint:v(W.skin,.98),rough:5e-4})}let Y=[0,h+u*.98,.012*r],ct=u*.76,_t=u*.86,ht=Gt(P.head),Ut=i.child,Rt=(b,E,R=0,I=1)=>{let D=Math.sqrt(Math.max(0,1-Math.abs(E)**2.25)),z=Math.cos(b),G=Math.sin(b),Q=Math.atan2(G,z),tt=Z(Ut?.86:.74,1,rt(-1,.05,E)),dt=G*ct*D*tt,ft=z*_t*D*(z>0?Z(.93,1,rt(-1,-.2,E)):Z(.72,1.06,rt(-.9,.2,E)));if(I&&z>0){let ot=bt(Q,0,.17)*(E<-.16?rt(-.27,-.16,E):rt(.3,-.16,E))*u*(Ut?.13:.235),ut=(bt(Q,.4,.2)+bt(Q,-.4,.2))*bt(E,.02,.12)*u*.014,Ht=bt(Q,0,.75)*bt(E,.27,.09)*u*.045,be=bt(Q,0,.3)*(bt(E,-.43,.05)-.8*bt(E,-.5,.03)+bt(E,-.56,.05))*u*.028,Kt=bt(Q,0,.4)*bt(E,-.8,.16)*u*.07,te=(bt(Q,.72,.3)+bt(Q,-.72,.3))*bt(E,-.2,.2)*u*.03;ft+=ot+Ht+Kt+be-ut+te*.6,dt+=Math.sign(G)*te}let mt=Math.hypot(dt/ct,ft/_t,E)||1;return[Y[0]+dt+dt/ct/mt*R,Y[1]+E*u+E/mt*R,Y[2]+ft+ft/_t/mt*R]},kt=b=>b-.6*Math.sin(b),jt=(b,E=1)=>Array.from({length:b+1},(R,I)=>-Math.cos((.02+I/b*(1-.03))*Math.PI)*E);if(e.net({cols:e.count(48,9),rows:jt(g?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ht,at:(b,E)=>Rt(kt(b),E),paint:(b,E)=>{let R=kt(b),I=Math.atan2(Math.sin(R),Math.cos(R)),D=(bt(I,.4,.17)+bt(I,-.4,.17))*bt(E,.075,.075),z=g?bt(I,0,.19)*bt(E,-.5,.03):0,G=(bt(I,.62,.28)+bt(I,-.62,.28))*bt(E,-.2,.17);return[W.skin,1-D*.2-z*.4-.22*rt(-.6,-1,E),G*.62+D*.3+.1+bt(I,0,.16)*bt(E,-.14,.1)*.5+z*.7]}}),g)for(let b of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([R,I,D])=>[...Rt(b*R,I,3e-4),.0021*D*u/.13]),{cols:6,rows:10,bind:ht,paint:v(W.skin,.2),rough:0});let E=i.moustache||i.beard?1.7:1;(!i.glasses||E>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([R,I,D])=>[...Rt(b*R,I,5e-4),.0031*E*D*u/.13,1.2]),{cols:6,rows:9,bind:ht,paint:v(W.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*_],[0,o+.02,-.01,.05*_],[0,o-.03,-.012,.062*_]],{cols:14,rows:g?4:[0,1],bind:b=>[[P.neck,.6],[b[1]>o+.05?P.head:P.chest,.4]],paint:(b,E)=>[W.skin,.72+.1*E]}),g&&!["bob","long"].includes(i.hair))for(let b of[1,-1]){let E=Rt(b*1.62,0,.004);e.ball(E,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,b*-.35,b*.12],bind:ht,paint:(R,I)=>[W.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([E[0]+b*.006,E[1]-u*.33,E[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ht,paint:v(W.trim,1.15),rough:0})}let ge=(b,E,R,{rows:I=36,cols:D=56,paint:z,bind:G=ht,low:Q=-1,move:tt,rough:dt=.0018}={})=>{let ft=e.count(I,8),mt=ot=>g?ot-.42*Math.sin(ot):ot;e.net({cols:e.count(D,9),rows:jt(ft).map(ot=>Math.max(Q,ot)),rough:dt*(g?1:.5),bind:G,at:(ot,ut)=>{ot=mt(ot);let Ht=Math.atan2(Math.sin(ot),Math.cos(ot)),be=b(Ht,ut),Kt=Rt(ot,ut,Z(-.018,typeof E=="function"?E(Ht,ut):E,be),0);return tt?tt(Kt,Ht,ut):Kt},paint:z?(ot,ut)=>(ot=mt(ot),z(Math.atan2(Math.sin(ot),Math.cos(ot)),ut)):(ot,ut)=>[R,.86+.16*rt(-.2,.9,ut)+.06*Math.sin(ot*13)]})},ee=(b,E)=>{let R=Math.sin(b)*Math.sqrt(Math.max(0,1-E*E));return Math.abs(R)<.035?-1.6:Math.sin(Math.abs(R)*34+E*2)},hi=(b,E=11)=>.0026*Math.sin(b*E+1.3*Math.sin(b*3))*(g?1:0);if(i.hair!=="none"||i.head==="none"){let b=i.hair==="none"?"short":i.hair,E=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(b==="short"&&ge((R,I)=>{let D=Math.abs(R),z=D<.95?.44+.1*Math.sin(R*1.5+.6):D<1.42?Z(.42,-.16,rt(.95,1.3,D)):D<1.85?.2:Z(0,-.62,rt(1.85,2.3,D));return rt(z-.05,z+.09,I)},(R,I)=>u*E*(.11+.12*rt(.2,.8,I)+.1*bt(R,.45,.9)*bt(I,.66,.26))+(g?.0042*Math.sin(R*7+I*6)*rt(.98,.7,I)*rt(.1,.5,I+Math.abs(R)*.3):0),W.hair,{rows:42,move:(R,I,D)=>[R[0]+.01*rt(.3,1,D),R[1],R[2]],paint:(R,I)=>[W.hair,.88+.1*rt(0,.9,I)+.12*Math.sin(R*7+I*6)*rt(.98,.7,I)]}),b==="bob"||b==="long"){let R=b==="bob"?-.72:-1;ge((I,D)=>{let z=Math.abs(I),G=z<.78?.36:Z(.36,-1.2,rt(.78,.98,z));return rt(G-.03,G+.07,D)},(I,D)=>u*(E*.12+.1*rt(.5,-.5,D)+.05)+hi(I,14),W.hair,{rows:40,low:R,move:(I,D,z)=>{let G=rt(.55,.95,Math.abs(D)),Q=rt(0,-1,z)*G,tt=b==="bob"?.02:.85,dt=Math.sqrt(Math.max(.02,1-Math.min(0,z)**2)),ft=Z(1,It(.95/dt,1,b==="bob"?2.4:2.1),Q);return[I[0]*ft,I[1]-Q*u*tt,(I[2]-Y[2])*ft+Y[2]-Q*(b==="bob"?0:.012)]},paint:(I,D)=>[W.hair,.9+.3*bt(D,.42,.13)+.08*Math.sin(I*14)-(D<-.93?.4:0)]})}b==="bun"&&(ge((R,I)=>{let D=Math.abs(R),z=D<1.25?Z(.5,.2,rt(0,1.2,D)):Z(.1,-.5,rt(1.25,2.2,D));return rt(z-.05,z+.1,I)},(R,I)=>u*(.1+.05*bt(I,.55,.3))*E+(g?.003*ee(R,I):0),W.hair,{rows:44,rough:8e-4,paint:(R,I)=>[W.hair,.9+.09*ee(R,I)]}),e.ball([0,Y[1]+u*.62,Y[2]-_t*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ht,paint:(R,I)=>[W.hair,.9+.12*Math.sin(R*3+I*9)]}),g&&e.tube([[-.05*r,Y[1]+u*.8,Y[2]-_t*1.2,.002],[-.045*r,Y[1]+u*.78,Y[2]-_t*1.2,.004],[.06*r,Y[1]+u*.45,Y[2]-_t*1.12,.0035],[.066*r,Y[1]+u*.43,Y[2]-_t*1.12,.002]],{cols:6,rows:5,bind:ht,paint:v(W.trim,1),rough:0})),b==="curls"&&ge((R,I)=>{let D=Math.abs(R),z=D<.9?.42:Z(.42,-.55,rt(.9,1.3,D));return rt(z-.06,z+.12,I)},(R,I)=>u*(E<1?.03+.3*rt(.3,.05,I):1)*(.42+.05*Math.sin(R*7+I*5)+.05*Math.sin(I*13-R*4)),W.hair,{rough:.006})}if(i.beard){let b=i.beard;ge((E,R)=>{let I=Math.abs(E),D=I<.36?-.4+.1*rt(0,.36,I):Z(-.3,.18,rt(.36,1.3,I)),z=bt(E,0,.17)*bt(R,-.5,.045);return rt(D+.06,D-.08,R)*rt(1.62,1.42,I)*(1-z*.9)},(E,R)=>u*(.1+.3*b*bt(R,-.75,.4))+hi(E,17),W.hair,{rows:40,move:(E,R,I)=>{let D=rt(-.4,-1,I)*rt(1.4,.5,Math.abs(R));return[E[0]*(1+.1*D),E[1]-D*u*.5*b,E[2]+D*u*.1]},paint:(E,R)=>[W.hair,.94+.09*Math.sin(E*17+R*4)]})}if(i.moustache||i.beard)for(let b of[1,-1]){let E=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*E,-.42+(i.moustache?.03:-.05),.04,.012]].map(([R,I,D,z])=>[...Rt(R*b,I,D*u),z*u*E]),{cols:8,rows:e.count(8,3),bind:ht,paint:v(W.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&g){let[b,E]=[Rt(1.45,.2,.008),Rt(2,.24,.02)].map(([D,z,G])=>[-D,z,G]),[R,I]=[b.map((D,z)=>D+(b[z]-E[z])*.62),b.map((D,z)=>D+(b[z]-E[z])*.84)];e.tube([[...E,.0045],[...b,.0045],[...R,.0045]],{cols:6,rows:3,bind:ht,paint:v(W.trim,2.1),rough:0}),e.tube([[...R,.0045],[...I,8e-4]],{cols:6,rows:2,bind:ht,paint:(D,z)=>[z>.9?W.lining:W.paper,1],rough:0})}if(i.glasses)for(let b of[1,-1]){if(!g)break;let E=Rt(b*.42,.06,.018),[R,I]=[u*.235,b*.24];e.tube(Array.from({length:13},(z,G)=>{let Q=G/12*Xt,tt=Math.cos(Q)*R;return[E[0]+tt*Math.cos(I),E[1]+Math.sin(Q)*R*.96,E[2]-tt*Math.sin(I)+.004,.0034]}),{cols:6,rows:26,bind:ht,paint:v(W.metal),rough:0});let D=[E[0]+b*R*Math.cos(I),E[1]+.008,E[2]-R*Math.abs(Math.sin(I))];e.tube([[...D,.003],[b*(ct+.008),Y[1]+.012,Y[2]+.02,.003],[b*(ct+.004),Y[1]+.005,Y[2]-.03,.002]],{cols:5,rows:4,bind:ht,paint:v(W.metal),rough:0}),b>0&&e.tube([[-.016,E[1]+.006,E[2]+.004,.003],[0,E[1]+.012,E[2]+.01,.003],[.016,E[1]+.006,E[2]+.004,.003]],{cols:5,rows:4,bind:ht,paint:v(W.metal),rough:0})}let Dn=(b,E,R)=>{let[I,D]=[b[1]-Y[1],b[2]-Y[2]];return[b[0]+R*I,b[1]-E*D-R*b[0],b[2]+E*I]},Ce=(b,{cols:E=30,slot:R,bind:I=ht,turn:D=[0,0],squash:z=[1,1],paint:G,wave:Q=()=>0,rows:tt})=>{let dt=Qe(b.map(([mt,ot,ut=0])=>[mt,ot,ut])),ft=[];e.net({cols:e.count(E,7),rows:tt??e.count(b.length*3.2,b.length),bind:I,rough:.0014,at:(mt,ot)=>{dt(ot,ft);let ut=1+Q(mt,ot);return Dn([Math.sin(mt)*ft[1]*u*z[0]*ut,Y[1]+ft[0]*u,Y[2]+Math.cos(mt)*ft[1]*u*z[1]*ut+ft[2]*u],...D)},paint:G??((mt,ot)=>[R,.86+.2*ot])})};if(i.head==="flat"){Ce([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:W.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(E,R)=>[W.accent,.78+.26*R+.05*Math.sin(E*8)]});let b=e.count(14,5);for(let E of[0,1])e.net({cols:b,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!E,rough:6e-4,bind:ht,at:(R,I)=>[Math.sin(R)*u*.95,Y[1]+u*(.52-I*.16-E*.05),Y[2]+Math.cos(R)*u*(1+I*.4*Math.cos(R))],paint:v(W.accent,E?.45:.9)})}if(i.head==="cap"){Ce([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:W.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(E,R)=>[W.trim,.95]}),Ce([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:W.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(E,R)=>[W.accent,.72+.4*R]});let b=e.count(16,6);for(let E of t>.15?[0,1]:[0])e.net({cols:b,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!E,rough:6e-4,bind:ht,at:(R,I)=>{let D=.92+I*.52*Math.cos(R*.9)**.7;return Dn([Math.sin(R)*u*.95*(.92+I*.1),Y[1]+u*(.42-I*.17-(1-Math.cos(R))*.05-E*.035),Y[2]+Math.cos(R)*u*D*1.1],-.12,0)},paint:v(W.lining,E?.6:1.5)});g&&e.ball(Dn([0,Y[1]+u*.86,Y[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ht,paint:v(W.metal,1.1),rough:0})}if(i.head==="toque"&&(Ce([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:W.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(b,E)=>[W.accent,.92]}),Ce([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:W.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(b,E)=>.05*Math.sin(b*9)*bt(E,.35,.35),paint:(b,E)=>[W.accent,.78+.26*E+.07*Math.sin(b*9)]})),i.head==="beanie"&&(Ce([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:W.accent,squash:[.92,1.06],turn:[-.1,0],wave:b=>.012*Math.sin(b*24),paint:b=>[W.accent,.85+.1*Math.sin(b*24)]}),Ce([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:W.accent,squash:[.92,1.06],turn:[-.1,0],wave:b=>.012*Math.sin(b*16)}),e.ball([0,Y[1]+u*1.36,Y[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ht,paint:v(W.trim),rough:.004})),i.head==="hat"){let b=(E,R)=>R<.4?.03*Math.sin(E*2+1):0;Ce([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:W.accent,squash:[.95,1.08],turn:[-.14,.05],wave:b,paint:(E,R)=>R>.5&&R<.66?[W.trim,.9]:[W.accent,R<.2?.55:.95]})}if(i.collar&&g&&e.net({cols:34,rows:7,open:!0,from:.3,to:Xt-.3,rough:8e-4,bind:b=>[[P.chest,.7],[P.neck,.3]],at:(b,E)=>{let R=Math.min(b,Xt-b),I=bt(R,.42,.28),D=Math.sin(E*Math.PI*.5),z=Math.sin(E*Math.PI)*.034*r;return[Math.sin(b)*(.06+D*.044)*_*1.02,o+.026*r+z-E*E*(.032+.045*I)*r,Math.cos(b)*(.056+D*(.032+.036*I))*_+.004]},paint:(b,E)=>[i.piping?W.trim:W.coat,.85+.22*E]}),i.scarf){let b=e.count(12,5),E=(Q,tt,dt,ft,mt)=>e.net({cols:e.count(36,8),rows:b,rough:.0025,bind:ot=>[[P.neck,.45],[P.chest,.4],[P.head,.15]],at:(ot,ut)=>{let Ht=ut*Xt,be=ft*(1+.1*Math.sin(ot*5+mt)+.08*Math.sin(Ht*3+ot*4));return[Math.sin(ot)*(tt+Math.cos(Ht)*be)*1.05,dt+Math.sin(Ht)*be*1.15+.012*r*Math.sin(ot*2+mt)-.012*r*Math.cos(ot),Math.cos(ot)*(tt+Math.cos(Ht)*be)*1.02-.004]},paint:(ot,ut)=>[W.accent,.84+.14*Math.cos(ut*Xt)+.08*Math.sin(ot*5+mt+ut*12)]});E(0,.084*r,o+.02*r,.04*r,0),E(1,.074*r,o+.07*r,.034*r,2.2);let[R,I,D]=s[P.tail],z=.4*r,G=.42;e.tube([[R-.01,I+.02,D-.02,.012*r,G],[R,I-.01,D+.004,.036*r,.62],[R+.006,I-z*.4,D+.03*r,.046*r,G],[R+.01,I-z*.8,D+.028*r,.05*r,G*.8],[R+.01,I-z*.99,D+.026*r,.05*r,G*.7],[R+.01,I-z,D+.026*r,.004*r,G]],{cols:12,rows:e.count(16,6),bind:Q=>{let tt=rt(I-.12*r,I-.24*r,Q[1]);return[[P.tail,1-tt],[P.tail2,tt]]},shape:(Q,tt)=>1+.07*Math.sin(Q*4+tt*3),paint:(Q,tt)=>g&&(tt>.74&&tt<.79||tt>.84&&tt<.89)?[W.paper,.98]:[W.accent,.86+.14*tt]})}if(i.shawl){let b=[],E=Qe([[o+.075*r,.066,.06,.075],[o+.03*r,.1,.086,.1],[o+.012*r,.196,.112,.138],[o-.05*r,.25,.142,.168],[Z(o,a,.4),.262,.162,.185],[Z(o,a,.64),.272,.172,.19],[Z(o,a,.655),.262,.165,.18]].map(([R,...I])=>[R,...I.map(D=>D*_)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(R,I)=>{E(I,b);let[D,z]=[Math.sin(R),Math.cos(R)],G=rt(.3,1,I),Q=G*(.24*r*Math.max(0,-z)**5+.13*r*bt(Math.atan2(D,z),.16,.34)-.05*r*Math.abs(D)),tt=1+G*.04*Math.sin(R*8+I*2)+.03*bt(Math.atan2(D,z)+I*.3,.2,.2);return[D*b[1]*tt,b[0]-Q,z*(z>0?b[2]:b[3])*tt-.012-A*.02*(1-G*.6)]},bind:(R,I)=>{let D=rt(Z(a,o,.3),Z(a,o,.66),R[1]),z=rt(.35,.8,Math.abs(Math.sin(I)))*rt(o+.03,o-.07,R[1])*.9;return[[P.chest,D*(1-z)],[P.spine,(1-D)*(1-z)],[pt(I)?P.armL:P.armR,z]]},paint:(R,I)=>{let D=g&&(I>.72&&I<.77||I>.81&&I<.9),z=Math.sin(R*24)>0;return D&&(I<.8||z)?[W.trim,.97]:[W.accent,.8+.2*rt(0,.5,I)+.05*Math.sin(R*8+I*2)]}}),g)for(let R=0;R<44;R++){let I=R/44*Xt,D=Math.cos(I);E(.97,b);let z=.24*r*Math.max(0,-D)**5+.13*r*bt(Math.atan2(Math.sin(I),D),.16,.34)-.05*r*Math.abs(Math.sin(I)),G=[Math.sin(I)*b[1]*.985,b[0]-z,D*(D>0?b[2]:b[3])*.985-.014],Q=rt(.35,.8,Math.abs(Math.sin(I)))*.9;e.tube([[...G,.0055],[G[0]*1.01,G[1]-.022*r,G[2]*1.01,.005],[G[0]*1.015,G[1]-.045*r,G[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[P.spine,1-Q],[pt(I)?P.armL:P.armR,Q]],paint:v(W.accent,.75)})}}if(i.garment==="cloak"){let b=[],E=Qe([[o+.05*r,.07,.066,.08],[o-.01*r,.15,.1,.12],[o-.08*r,.225,.13,.16],[C,.255,.165,.19],[Z(a,C,.1),.275,.185,.215],[Z(a,C,.07),.262,.175,.2]].map(([R,...I])=>[R,...I.map(D=>D*_)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(R,I)=>{E(I,b);let D=1+.05*rt(.3,1,I)*Math.sin(R*7+1);return[Math.sin(R)*b[1]*D,b[0],Math.cos(R)*(Math.cos(R)>0?b[2]:b[3])*D-.008]},bind:(R,I)=>{let D=rt(Z(a,o,.3),Z(a,o,.7),R[1]),z=Math.sin(I)**2*rt(o,o-.12,R[1])*.45;return[[P.chest,D*(1-z)],[P.spine,(1-D)*(1-z)],[pt(I)?P.armL:P.armR,z]]},paint:(R,I)=>[W.coat,1.06-.12*I+.05*Math.sin(R*7+1)]})}if(i.satchel){let b=(.19+i.flare*.5)*_,E=a-.03*r,R=D=>[[P.pelvis,.75],[P.skirtL,.25]],I=(D,z,G,Q,tt,dt,ft,mt,ot=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:R,at:(ut,Ht)=>{let be=Ht*Math.PI,[Kt,te]=[Math.sin(ut),Math.cos(ut)],Nn=Math.sin(be)**ot,ui=ji=>Math.sign(ji)*Math.abs(ji)**.4;return[D+ui(Kt)*Q*Nn,z-ui(Math.cos(be))*tt,G+ui(te)*dt*Nn]},paint:v(ft,mt)});I(b+.02*r,E-.03*r,.01,.036*r,.09*r,.12*r,W.wood,.88),I(b+.032*r,E+.012*r,.01,.034*r,.052*r,.127*r,W.wood,1.08),g&&e.ball([b+.068*r,E-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:R,paint:v(W.trim,2.2),rough:0});for(let[D,z,G]of[[1.25,-.75,1],[1.9,3.85,-1]]){let Q=Array.from({length:9},(tt,dt)=>{let ft=dt/8,mt=Z(E+.05*r,o+.012*r,ft),ot=V(Z(D,z,ft),J(mt),1.05);return[ot[0]+(ft<.15?.012:0),ot[1]+.008*ft,ot[2]+G*.004,.0125*r,.35]});e.tube(Q,{cols:6,rows:e.count(20,8),rough:0,bind:tt=>at(tt,0).filter(([dt])=>![P.neck,P.skirtF,P.skirtF2].includes(dt)).concat([[P.chest,.01]]),paint:v(W.wood,.8)})}}if(i.roll){let b=f+.022*r,E=o-.155*r,R=D=>[b+.02*D,E+D*.1,D-.02],I=()=>[[P.chest,1]];e.tube([[...R(-.27),.03*r],[...R(-.26),.034*r],[...R(0),.0335*r],[...R(.33),.034*r],[...R(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:I,rough:8e-4,paint:(D,z)=>[W.paper,.92+.08*Math.cos(D*1+1)]});for(let[D,z]of[[.34,-.05],[-.27,.05]])e.tube([[...R(D),.031*r],[...R(D+z*.1),.022*r],[...R(D+z),.012*r],[...R(D+z*1.1),.001]],{cols:14,rows:4,bind:I,rough:0,paint:(G,Q)=>[Q>.5?W.lining:W.paper,Q>.3?.55:.8]});if(g)for(let D of[-.12,.2])e.tube([[...R(D),.034*r],[...R(D+.004),.037*r],[...R(D+.012),.037*r],[...R(D+.016),.034*r]],{cols:16,rows:3,bind:I,rough:0,paint:v(W.trim,1.1)})}if(i.cup){let b=Gt(P.tool),E=Qe([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),R=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:b,rough:4e-4,at:(I,D)=>(E(D,R),[Math.sin(I)*R[1],R[0],Math.cos(I)*R[1]]),paint:(I,D)=>D>.86?[W.wood,.7]:D>.45&&D<.72?[W.accent,.95]:[W.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:b,paint:v(W.paper),rough:0})}if(i.stick){let b=a*.93,E=Gt(P.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-b*.5,-.01,.0115],[0,-b+.02,0,.01],[0,-b,0,.007]],{cols:8,rows:e.count(24,8),bind:E,paint:(R,I)=>[I>.96?W.lining:W.wood,1-.1*Math.sin(I*40)],rough:.0014})}{let b=i.child?.8:1,E=Gt(P.lamp),R=e.points.length/3,I=(D,z,G=16)=>{let Q=Qe(D),tt=[];e.net({cols:e.count(G,6),rows:e.count(D.length*2.4,D.length-1),bind:E,rough:4e-4,at:(dt,ft)=>(Q(ft,tt),[Math.sin(dt)*tt[1]*b,tt[0]*b,Math.cos(dt)*tt[1]*b]),paint:z})};if(g&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(D=>D.map(z=>z*b)),{cols:6,rows:18,bind:E,paint:v(W.metal,.9),rough:0}),I([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(D,z)=>[W.metal,.75+.5*z]),I([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[W.glass,1]),I([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(D,z)=>[W.metal,.6+.4*z]),g)for(let D=0;D<4;D++){let z=D/4*Xt+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([G,Q])=>[Math.sin(z)*Q*b,G*b,Math.cos(z)*Q*b,.0032*b]),{cols:5,rows:4,bind:E,paint:v(W.metal,.8),rough:0})}e.lampFrom=R}return{clay:e,J:n,stick:a*.93}}var ci=new Pt("#ffb45c"),Ld=`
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
`,cl=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function ml(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:a=!1,crowd:o}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Pt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:ci.clone()},uLampAt:{value:new w},...o?.uniforms};i.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=o?o.isRough?"rough":"crowd":a?"person":"thing";return i.customProgramCacheKey=()=>`people-${c}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,l);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${Ld}`).replace("#include <lights_physical_pars_fragment>",cl(vt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",cl(vt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var In;function gl(){if(In)return In;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=It(1-n);t.set([255,255,255,255*It(s**3.2*.75+s**14)],e*4)}return In=new ni(t,i,i),In.magFilter=In.minFilter=hr,In.needsUpdate=!0,In}var H=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),li=Object.keys(H).length,Dd=Array.from({length:li},(i,t)=>t>=H.Lx&&t<=H.Rb||t>=H.np&&t<=H.nr?1:t>=H.sp&&t<=H.sr?.6:0),yt=(i,t=1,e=0)=>Math.sin(i*t+e),Ge=(i,t)=>(yt(i,.61,t)+yt(i,.37,t*2.3)+yt(i,.173,t*1.7))/2.2,de=(i,t,e,n,s,r=0,a=0,o=0)=>{let l=t>0?H.Lx:H.Rx;i[l]=e,i[l+1]=n,i[l+2]=s,i[l+3]=r,i[l+4]=a,i[l+5]=o},pn=(i,t,e,n,s,r=0,a=0)=>{let o=t>0?H.fLx:H.fRx;i[o]=e,i[o+1]=n,i[o+2]=s,i[o+3]=r,i[o+4]=a},Ba=(i,t,e,...n)=>{let s=e>0?H.Lx:H.Rx,r=1-t.busy(e);for(let a=0;a<6;a++)i[s+a]=Z(i[s+a],n[a]??0,r)};function hl(i,t,e){let{one:n}=t;n.roll&&de(i,1,.2,-.62,.34,.5,.1,0),n.cup&&de(i,-1,-.12,-.42+.012*yt(e,.9),.55,-.15,.35,-.15),n.stick&&de(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?H.Rx:H.Lx,a=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let o=0;o<6;o++)i[r+o]=Z(i[r+o],a[o],s)}for(let r of[1,-1]){let a=r>0?t.holdL:t.holdR;if(a<.001)continue;let o=r>0?H.Lx:H.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)i[o+c]=Z(i[o+c],l[c],a)}}var Ga={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=It(Ge(e*.55,s)*2.6,-1,1),a=r*(1.15-Math.abs(r)*.15);i[H.hx]=.03*a,i[H.hy]=-.012-.006*Math.abs(a),i[H.pr]=.045*a,i[H.py]=-.05*a,i[H.sr]=-.06*a+.008*Ge(e,s+4),i[H.sy]=.05*a+.03*Ge(e*.7,s+2),i[H.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[H.pp]=n.hunch*.1;let o=Ge(e*.8,s+9);i[H.ny]=.42*Math.sign(o)*mn(Math.abs(o)*1.9-.25),i[H.np]=.05+.05*Ge(e*.6,s+7)+n.hunch*.12,i[H.nr]=.05*Ge(e*.5,s+5)-.02*a,i[H.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=It(-a*l);de(i,l,.13+n.belly*.06+.012*yt(e,.9,l+s),-.965,.07+.02*yt(e,.7,l*2+s)+n.hunch*.12,0,.12,.05),pn(i,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}hl(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,a=n.gait;i.fill(0);let o=Math.max(.05,t.pace),l=It(o/1.2,.35,1.6),c=t.stride/s.hip,h=.61,u=Math.cos(Xt*(r-.03)),f=Math.sin(Xt*(r-.06));i[H.hx]=.026*a.sway*f,i[H.hy]=-.004-.009*a.bounce*l*Math.cos(Xt*2*(r-.045)),i[H.hz]=.008*Math.sin(Xt*2*r),i[H.py]=-.13*c*.8*u,i[H.pr]=.045*a.sway*f,i[H.pp]=.03+n.hunch*.1,i[H.sp]=.055*l+a.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(Xt*2*r),i[H.sy]=.24*c*.8*Math.cos(Xt*(r-.06)),i[H.sr]=-.05*a.sway*f,i[H.np]=.06+n.hunch*.1-.02*Math.cos(Xt*2*r-.6),i[H.ny]=.1*Ge(e*.7,t.luck),i[H.nr]=.02*a.sway*f,i[H.breath]=Math.sin(e*2.2);for(let p of[1,-1]){let m=((p>0?r:r+.5)%1+1)%1,[g,x,M]=[0,0,0];if(m<h)g=c*(h/2-m),M=-.42*(1-rt(0,.09,m))+.8*rt(.36,h+.03,m)**1.3;else{let y=(m-h)/(1-h),T=-c*(1-h)*.8,[S,C]=[-c*h/2,c*h/2];g=(2*y**3-3*y*y+1)*S+(y**3-2*y*y+y)*T+(-2*y**3+3*y*y)*C+(y**3-y*y)*T,x=.055*a.bounce**.5*Math.sin(Math.PI*y)**1.2*(.6+.4*l),M=Z(.8,-.42,rt(0,.85,y))}pn(i,p,-.018+.02*(a.sway-1),x,g+.015,M,.1);let _=-.52*a.swing*l**.6*Math.cos(Xt*((p>0?r:r+.5)-.045))+.06,v=.965-.12*It(_+.1)*l;de(i,p,.12+n.belly*.07-.1*It(_),-Math.cos(_)*v,Math.sin(_)*v+n.hunch*.1,0,.15,-.05-.2*_)}if(hl(i,t,e),n.stick){let p=Math.cos(Xt*(r-.05));de(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(Xt*(r-.05))),.48+.16*p,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?H.Rz:H.Lz]+=.05*t.lampK*Math.cos(Xt*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,a=n.shin/n.hip;i[H.hx]*=.2,i[H.hy]=r+.09-1+.03,i[H.pr]*=.2,i[H.pp]=-.06,i[H.sp]=.1+s.hunch*.4+.02*Ge(e*.6,t.luck),i[H.py]=0;let o=It(a+.085-r-.03,0,.6),l=Math.max(0,r-a-.1);for(let c of[1,-1])pn(i,c,.03,l,n.thigh/n.hip*Math.sqrt(1-(o*.9)**2)*.96+o*.35-.02+.03*c,l?.25+.12*yt(e,1.6,c):0,.12);for(let c of[1,-1])Ba(i,t,c,-.05,-.68+o*.35,.52,.55,.6,-.4);s.stick&&de(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[H.hz]+=.04,i[H.sp]+=.13-t.one.hunch*.26,i[H.sy]+=-n*.24,i[H.np]=.08,i[H.ny]=n*.05,pn(i,n,.02,0,.12,0,.1),pn(i,-n,.02,0,-.13,.12,.3),de(i,n,-.12,-.2+.012*yt(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[H.sp]-=.06,i[H.sr]+=n*.05,i[H.np]=-.24,i[H.ny]=n*.22,i[H.hy]+=.006,de(i,n,.48+.02*yt(e,.8),.42+.02*yt(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[H.sp]-=.07,i[H.np]=-.42+.03*Ge(e,t.luck),i[H.ny]=.22*Ge(e*.5,t.luck+1),i[H.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=rt(0,.16,n)*(1-rt(.62,.98,n));i[H.sp]=t.one.hunch*.3-.02-.08*s,i[H.hx]=.03*yt(e,.785),i[H.pr]=.04*yt(e,.785),i[H.sr]=-.07*yt(e,.785,-.3),i[H.np]=.02-.3*s,i[H.ny]=.16*yt(e,.39),i[H.nr]=.07*yt(e,.785,.6),i[H.breath]=2.2*s-.6;for(let r of[1,-1])Ba(i,t,r,Z(0,.52,s),Z(-.55,-.26,s),Z(.42,.62,s)+.04*yt(e,1.1,r),.35,Z(.6,1.4,s),-.2)},write(i,t,e){i[H.sp]+=.12,i[H.np]=.42,i[H.ny]=-.08,de(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=rt(.86,1,n);de(i,-1,Z(-.12,-.42,It(n/.86)*(1-s))+.012*yt(e,17),-.4+.012*yt(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[H.sp]-=.05;for(let n of[1,-1])de(i,n,-.1,-.5+.008*yt(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=yt(e,7.2);i[H.sr]+=n*.07,i[H.np]=-.08,i[H.nr]=-n*.09,de(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[H.pp]=.42,i[H.sp]=.62,i[H.np]=.75,i[H.ny]=0,i[H.sy]=0,i[H.hz]=-.1,i[H.hy]-=.015,i[H.hx]=0,i[H.pr]=0;for(let e of[1,-1])pn(i,e,0,0,0,0,.12),Ba(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[H.tip]=1,i[H.sp]=.3+.012*n,i[H.np]=.38,i[H.nr]=-.2,i[H.breath]=n*1.8,pn(i,1,.02,0,.12,.5,0),pn(i,-1,.02,0,0,.5,0),de(i,1,-.12,.1,.86,.1,.9,0),de(i,-1,-.3,-.36,.5,.2,.5,0)}},_l=i=>Array.from({length:i},()=>new w),[Wt,Tt,re,Pn,Zi,za,ul]=_l(7),[je,fe,Ji]=[new Qt,new Qt,new Qt],Nd=new St,Ud=new Te,ue=(i,t,e,n,s="YXZ")=>i.setFromEuler(Ud.set(t,e,n,s));function Ke(i,t,e){return Zi.copy(t).negate().normalize(),za.copy(e).addScaledVector(Zi,-e.dot(Zi)).normalize(),ul.crossVectors(Zi,za),i.setFromRotationMatrix(Nd.makeBasis(ul,Zi,za))}var ka=class{constructor(t,e){this.one=t,this.J=e,this.luck=$i(t.seed+77)()*40,this.group=new Ue,this.bones=e.at.map((s,r)=>{let a=new ei;return a.name=Object.keys(P)[r],a.position.set(...s),this.group.add(a),a}),this.rest=e.at.map(s=>new w(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[P.armL,P.foreL,P.handL,1],[P.armR,P.foreR,P.handR,-1],[P.legL,P.shinL,P.footL,1],[P.legR,P.shinR,P.footR,-1]].map(([s,r,a,o],l)=>{let[c,h]=[n(s,r),n(r,a)],u=new w(0,0,1);return{a:s,b:r,c:a,side:o,isArm:l<2,u:c.length()*(l<2?1:1.012),l:h.length()*(l<2?1:1.012),uq:Ke(new Qt,c,u).invert(),lq:Ke(new Qt,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(li),this.one1=new Float32Array(li),this.still=new Float32Array(li),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?mn(this.lampK):0,mn(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*It(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(a=>a.name==="lift"||a.name==="wave")){let{one:a}=this,o=a.stick||a.cup;this.raises=this.lampK>.3||o?-a.lampHand:-1,this.waves=this.lampK>.3?o?-a.lampHand:a.lampHand:o?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Ga.stand(s,this,r),e.set(s);for(let a of[this.layers,this.above]){for(let o of a){o.w=It(o.w+(t/o.seconds||0)*(o.leaves?-1:1)),o.k+=(o.goal-o.k)*(1-Math.exp(-t*14));let l=mn(o.w)*o.k;if(l<5e-4||o.name==="stand"&&a===this.layers&&!o.under){if(o.name==="stand"&&a===this.layers)for(let h=0;h<li;h++)e[h]=Z(e[h],s[h],mn(o.w));continue}let c=a===this.above;n.set(c?e:s),Ga[o.name](n,this,r);for(let h=0;h<li;h++)e[h]=Z(e[h],n[h],l*(c?Dd[h]:1))}for(let o=a.length-1;o>=0;o--)a[o].leaves&&a[o].w<=0&&a.splice(o,1);if(a===this.layers){let o=a.findLastIndex(l=>l.w>=1);o>0&&a.splice(0,o)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:a}=this,o=e.hip,l=(x,M,_)=>{n[x].position.copy(M),n[x].quaternion.copy(_)},c=(x,M)=>Wt.copy(r[x]).sub(r[M]).applyQuaternion(n[M].quaternion).add(n[M].position),h=s[H.tip],u=this.tipQ??=new Qt;if(ue(u,0,0,h*-Math.PI*.5),ue(je,s[H.pp],s[H.py],s[H.pr]).premultiply(u),Tt.set(s[H.hx]*o,r[P.pelvis].y+s[H.hy]*o,s[H.hz]*o),h<.01){let x=1/0;for(let M of[this.limbs[2],this.limbs[3]]){this.ankle(M,re);let[_,v]=[re.x-(Tt.x+r[M.a].x),re.z-Tt.z],y=re.y+Math.sqrt(Math.max(.01,((M.u+M.l)*.994)**2-_*_-v*v));x=x===1/0?y:-.008*Math.log(Math.exp(-x/.008)+Math.exp(-y/.008))}Tt.y=Math.min(Tt.y,x+r[P.pelvis].y-r[P.legL].y)}Tt.y=Z(Tt.y,.15*e.k*a.wide+.02,h),Tt.x-=h*.3*e.k,l(P.pelvis,Tt,je);let f=s[H.breath];ue(fe,s[H.sp]*.45,s[H.sy]*.4,s[H.sr]*.5),n[P.spine].quaternion.copy(je).multiply(fe),n[P.spine].position.copy(c(P.spine,P.pelvis)),ue(fe,s[H.sp]*.55-f*.011,s[H.sy]*.6,s[H.sr]*.5),n[P.chest].quaternion.copy(n[P.spine].quaternion).multiply(fe),n[P.chest].position.copy(c(P.chest,P.spine)),n[P.chest].scale.set(1+f*.006,1,1+f*.012);let p=s[H.py]+s[H.sy],[m,g]=[s[H.np],s[H.ny]];this.eye.w>.001&&(g=Z(g,It(this.eye.yaw-p,-1.25,1.25),this.eye.w),m=Z(m,It(this.eye.pitch,-.85,.8),this.eye.w)),ue(fe,m,p+g,s[H.nr]+s[H.sr]*.3).premultiply(u),Ji.copy(n[P.chest].quaternion).slerp(fe,.5),l(P.neck,c(P.neck,P.chest),Ji),l(P.head,c(P.head,P.neck),fe),ue(this.yawQ??=new Qt,0,p,0).premultiply(u);for(let x of this.limbs){let{side:M}=x;if(x.isArm){let _=M>0?H.Lx:H.Rx;Tt.set(s[_]*M,s[_+1],s[_+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let v=rt(-.4,.8,s[_+1]);c(x.a,P.chest),Wt.y+=v*.035*e.k+f*.0022,Wt.addScaledVector(re.set(M,0,0).applyQuaternion(n[P.chest].quaternion),-v*.022*e.k);let y=M>0?this.goalL:this.goalR;y&&y.w>.001&&Tt.lerp(re.copy(y.at).sub(Wt),y.w),re.set(-M*.42-M*s[_+3],.3+1.4*It(s[_+1]),.9).applyQuaternion(this.yawQ),this.bend(x,Wt,Tt,re),fe.copy(n[x.b].quaternion),n[x.c].quaternion.copy(fe).multiply(ue(Ji,-s[_+5],-M*s[_+4],0))}else{let _=M>0?H.fLx:H.fRx;this.ankle(x,Tt),ue(fe,s[_+3],s[_+4]*M,0),c(x.a,P.pelvis),h>0&&(Pn.set(r[x.c].x+.01*M,-o*(M<0?.56:.66),o*(.14+s[_+2])).applyQuaternion(u).add(Wt),M<0&&(Pn.y=Math.max(Pn.y,.05)),Tt.lerp(Pn,h),fe.slerp(ue(Ji,.5,0,0).premultiply(u),h)),Tt.sub(Wt),re.set(M*(.12+s[_+4]*.6),.25,1).applyQuaternion(ue(Ji,0,s[H.py]*.5,0)).normalize(),h>0&&re.lerp(Pn.set(0,.3,1).applyQuaternion(u),h),this.bend(x,Wt,Tt,re),n[x.c].quaternion.copy(fe)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:a}=this,o=t>0?H.fLx:H.fRx,l=s[o+3],c=l>0?.095*r.k:-.05*r.k,{x:h,y:u,z:f}=a[e],[p,m]=[Math.sin(l),Math.cos(l)];return n.set(h+s[o]*r.hip*t,s[o+1]*r.hip+u*m+c*p,s[o+2]*r.hip+f+c-c*m+u*p)}bend(t,e,n,s){let{bones:r}=this,{u:a,l:o}=t,l=It(n.length(),Math.abs(a-o)+.02,(a+o)*.9985),c=Pn.copy(n).normalize(),h=s.addScaledVector(c,-s.dot(c)).normalize(),u=(a*a-o*o+l*l)/(2*l),f=Math.sqrt(Math.max(0,a*a-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let p=r[t.b].position.copy(e).addScaledVector(c,u).addScaledVector(h,f),m=r[t.c].position.copy(e).addScaledVector(c,l),g=new w().subVectors(p,e),x=new w().subVectors(m,p);Ke(r[t.a].quaternion,g,h).multiply(t.uq),Ke(r[t.b].quaternion,x,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:a}=this,o=(A,L)=>(Wt.copy(e[L].position).sub(e[A].position).applyQuaternion(je.copy(this.tipQ).invert()),Math.atan2(Wt.z,-Wt.y)),[l,c,h,u]=[o(P.legL,P.shinL),o(P.legR,P.shinR),o(P.shinL,P.footL),o(P.shinR,P.footR)],f=(A,L,U=130,k=15)=>{let $=`v${A}`;if(!(t>0)||t>.2){n[A]=L,n[$]=0;return}let O=Math.ceil(t/.012);for(let B=0;B<O;B++)n[$]+=((L-n[A])*U-n[$]*k)*(t/O),n[A]+=n[$]*(t/O)},p=Math.max(l,c),m=rt(.8,1.3,p);f("f",Math.max(0,p)*Z(.9,.98,m)),f("f2",Z(It(Math.max(h,u),0,.6)*.9,Math.max(h,u),m));let g=Math.min(l,c);f("b",Z(Math.min(0,g)*.85,.2,m)),f("b2",Z(Math.max(-.42,Math.min(0,h,u)*.55),0,m),90,12);let x=.012*yt(this.time,1.7,this.luck),M=(A,L,U,k=0)=>{let $=A===P.skirtF2||A===P.skirtB2?Wt.copy(s[A]).sub(s[L]).applyQuaternion(e[L].quaternion).add(e[L].position):Wt.copy(s[A]).sub(s[P.pelvis]).applyQuaternion(e[P.pelvis].quaternion).add(e[P.pelvis].position);e[A].position.copy($),ue(e[A].quaternion,-U,this.now[H.py]*.7,k).premultiply(this.tipQ)};M(P.skirtF,P.pelvis,n.f+x),M(P.skirtB,P.pelvis,n.b-x);let _=(l+c)/2;M(P.skirtL,P.pelvis,Z(l*.42+_*.1,p*.9,m),this.now[H.pr]*.5+m*.05),M(P.skirtR,P.pelvis,Z(c*.42+_*.1,p*.9,m),this.now[H.pr]*.5-m*.05),M(P.skirtF2,P.skirtF,n.f2+x*2),M(P.skirtB2,P.skirtB,n.b2-x*2);let v=this.group.matrixWorld,y=Fd.copy(v).invert(),T=(A,L,U,k,$)=>{let O=Tt.copy(L).applyMatrix4(v),B=this.swing[A];(!B||!(t>0)||t>.2||B.at.distanceTo(O)>U*4+.5)&&(B=this.swing[A]={at:O.clone().setY(O.y-U),v:new w});let X=Math.max(1,Math.ceil(t/.01)),j=t/X;for(let V=0;V<X&&j>0;V++)B.v.y-=9.8*j,B.v.x+=$*yt(this.time,1.3,this.luck)*j,B.v.z+=$*yt(this.time,.9,this.luck+1)*j,B.v.multiplyScalar(Math.exp(-k*j)),re.copy(B.at).addScaledVector(B.v,j).sub(O).setLength(U).add(O),B.v.subVectors(re,B.at).divideScalar(j),B.at.copy(re);return Pn.copy(B.at).applyMatrix4(y).sub(L)},S=(A,L)=>{let U=A>0?P.handL:P.handR;return L.set(-A*.014,-.075*r.k,.018).applyQuaternion(e[U].quaternion).add(e[U].position)};this.palm=S;let C=S(-a.lampHand,e[P.lamp].position),N=T("lamp",C,.34,3.4,.1);if(ue(je,0,this.now[H.py]+this.now[H.sy],0),re.set(0,0,1).applyQuaternion(je),Ke(e[P.lamp].quaternion,N,re),a.scarf){let A=e[P.tail];A.position.copy(Wt.copy(s[P.tail]).sub(s[P.chest]).applyQuaternion(e[P.chest].quaternion).add(e[P.chest].position));let L=new w(0,0,1).applyQuaternion(e[P.chest].quaternion),U=(j,V)=>{let J=j.dot(L);return J<V&&j.addScaledVector(L,V-J),j},k=s[P.tail].distanceTo(s[P.tail2]),$=U(T("tail",A.position,k,3,.7).clone(),.03*r.k+a.belly*.03),O=s[P.tail2].clone().sub(s[P.tail]);Ke(A.quaternion,$,L).multiply(Ke(fe,O,dl).invert());let B=e[P.tail2];B.position.copy(Wt.copy(O).applyQuaternion(A.quaternion).add(A.position));let X=U(T("tail2",B.position,k,3,1.2).clone(),-.01);Ke(B.quaternion,X,L).multiply(Ke(fe,O.setX(0).setZ(0),dl).invert())}if(a.cup||a.stick){let A=e[P.tool];S(-1,A.position);let L=[...this.layers,...this.above].reduce((U,k)=>["write","carry","sleep"].includes(k.name)?Math.max(U,mn(k.w)*k.k):U,this.holdR);if(A.scale.setScalar(Math.max(1e-4,1-rt(.2,.6,L))),a.cup)A.position.add(Wt.set(.03,.03,.02).applyQuaternion(this.yawQ)),ue(A.quaternion,0,this.now[H.py]+this.now[H.sy]-2.2,0);else{let U=r.hip*.93,k=this.layers.find(B=>B.name==="walk")?.w??0,$=Math.sin(Xt*(this.phase-.1))*.17*mn(k)+.05;ue(A.quaternion,$,this.now[H.py]*.5,.05);let O=A.position.y-Math.cos($)*U;(O<0||k<.5)&&(A.position.y-=O)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},Fd=new St,dl=new w(0,0,1);function xl(i={}){if(i.who==="plumb")return Od(i);let{detail:t=1,pointLight:e=!1}=i,n=Cd(i),{clay:s,J:r}=Pd(n,t),a=new ka(n,r),{group:o,bones:l}=a;o.name=i.who??"somebody";let c=s.slots.length,h=new se,u=new Float32Array(c*3),f=new Float32Array(c*2),p=pl.map(V=>new Pt(n.colors[V]));for(let V=0;V<c;V++){let J=p[s.slots[V]],at=s.shades[V];u.set([J.r*at,J.g*at,J.b*at],V*3),f.set([s.slots[V]===W.glass?1:0,s.warms[V]],V*2)}h.setAttribute("position",new wt(s.points,3)),h.setAttribute("normal",new wt(s.normals,3)),h.setAttribute("color",new Zt(u,3)),h.setAttribute("wear",new Zt(f,2)),h.setAttribute("skinIndex",new Ai(s.bones,4)),h.setAttribute("skinWeight",new wt(s.weights,4));let m=s.index.findIndex(V=>V>=s.lampFrom);h.setIndex(s.index);let g=i.material??ml(new Cn({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),x=new Ii(h,g);x.frustumCulled=!1,x.castShadow=x.receiveShadow=!0;let M=l.map(V=>new St().makeTranslation(V.position.clone().negate()));M[P.lamp].identity(),M[P.tool].identity(),o.add(x),x.bind(new Pi(l,M),new St);let _=new ti(new wn({map:gl(),color:ci,blending:Yi,depthWrite:!1,transparent:!0,opacity:0}));_.scale.setScalar(.62),_.visible=!1,l[P.lamp].add(_),_.position.y=-.17;let v=e?new oi(ci,0,9,1.7):void 0;v&&(g.userData.dress&&(g.userData.dress.lampSelf.value=.3),l[P.lamp].add(v),v.position.y=-.17);let y={left:new Ue,right:new Ue,both:new Ue};o.add(y.left,y.right,y.both);let T={},S=!1,C=0,N,A,L,U,k=new w(1/0),$=0,O=$i(n.seed)()*90,B=(V,J)=>V.head?V.head(J):V.userData?.person?V.userData.person.head(J):V.isObject3D?V.getWorldPosition(J):J.copy(V),X={get light(){return C},set light(V){C=V,V>0&&(S=!0)},get visible(){return S},set visible(V){S=V,V||(C=0)},color:g.userData.dress?.lampColor.value??ci.clone(),pointLight:v,position:(V=new w)=>l[P.lamp].localToWorld(V.set(0,-.17,0))},j={who:i.who,group:o,mesh:x,material:g,lantern:X,rig:a,height:n.height,colors:n.colors,speed:void 0,pose(V,J=1,{seconds:at=.55,seat:pt}={}){if(!Ga[V])throw new Error(`No pose is called ${V}`);pt!==void 0&&(a.seat=pt);let At=a.layers.at(-1);return At.name===V?At.goal=J:(V==="walk"&&(a.phase=.86),a.layers.push({name:V,w:0,k:J,goal:J,seconds:at})),j},over(V,J=1,{seconds:at=.5}={}){for(let At of a.above)At.leaves=At.name!==V;if(!V)return j;let pt=a.above.find(At=>At.name===V);return pt?Object.assign(pt,{goal:J,seconds:at}):a.above.push({name:V,w:0,k:J,goal:J,seconds:at}),j},lookAt(V){return A=V??void 0,j},reachFor(V){return L=V??void 0,j},go(V,J,at=1.1*Math.sqrt(r.hip/.86)){return U?.done(!1),new Promise(pt=>{U={x:V,z:J,speed:at,v:0,done:pt},j.pose("walk")})},hold(V,J="right"){let at=T[J];return at&&y[J].remove(at),T[J]=V??void 0,V&&y[J].add(V),at},hand(V,J=new w){return o.localToWorld(a.palm(V==="left"?1:-1,J))},head(V=new w){return l[P.head].localToWorld(V.set(0,r.skull*.75,0))},update(V){if(U){let[Mt,Lt]=[U.x-o.position.x,U.z-o.position.z],Dt=Math.hypot(Mt,Lt);U.v+=It(Math.min(U.speed,.25+Dt*1.6)-U.v,-V*2.4,V*2.4);let Re=Math.min(Dt,U.v*V);if(Dt>.02){let $t=(Math.atan2(Mt,Lt)-o.rotation.y+Math.PI*3)%Xt-Math.PI;o.rotation.y+=$t*(1-Math.exp(-V*6)),o.position.x+=Mt/Dt*Re,o.position.z+=Lt/Dt*Re}else{let{done:me}=U;U=void 0,j.pose("stand",1,{seconds:.45}),me(!0)}}o.updateMatrixWorld();let J=Wt.setFromMatrixPosition(o.matrixWorld);if(V>0&&k.x!==1/0){let Mt=Math.hypot(J.x-k.x,J.z-k.z)/V/o.scale.x;$=Mt<12?Z($,Mt,1-Math.exp(-V*9)):$}k.copy(J),a.pace=j.speed??($>.04?$:1.1*Math.sqrt(r.hip/.86)),a.lampK+=((S?1:0)-a.lampK)*(1-Math.exp(-V*7));for(let[Mt,Lt]of[["holdL",T.left||T.both],["holdR",T.right||T.both],["holdBoth",T.both]])a[Mt]+=((Lt?1:0)-a[Mt])*(1-Math.exp(-V*8));if(a.eye.w+=((A?1:0)-a.eye.w)*(1-Math.exp(-V*5)),A){B(A,Tt),o.worldToLocal(Tt).sub(l[P.head].position),Tt.y-=r.skull;let Mt=1-Math.exp(-V*7);a.eye.yaw+=(Math.atan2(Tt.x,Tt.z)-a.eye.yaw)*Mt,a.eye.pitch+=(-Math.atan2(Tt.y,Math.hypot(Tt.x,Tt.z))-a.eye.pitch)*Mt}let at=[...a.layers,...a.above].find(Mt=>["reach","lift","wave"].includes(Mt.name)&&!Mt.leaves),pt=!at||at.name==="reach"?a.giving:at.name==="lift"?a.raises:a.waves;for(let[Mt,Lt]of[["goalL",1],["goalR",-1]]){let Dt=a[Mt]??={at:new w,w:0};Dt.w+=((L&&at&&Lt===pt?at.w*at.k:0)-Dt.w)*(1-Math.exp(-V*9)),L&&Lt===pt&&(B(L,Tt),o.worldToLocal(Tt),Tt.y+=.05,Dt.w<.05?Dt.at.copy(Tt):Dt.at.lerp(Tt,1-Math.exp(-V*12)))}a.update(V),y.left.position.copy(a.palm(1,Wt)),y.right.position.copy(a.palm(-1,Wt)),y.both.position.copy(y.left.position).add(y.right.position).multiplyScalar(.5),ue(je,0,a.now[H.py]+a.now[H.sy],0);for(let Mt of Object.values(y))Mt.quaternion.copy(je);N!==S&&(N=S,h.setDrawRange(0,S?1/0:m));let At=a.time*1+O,Ct=C*(1+.035*Math.sin(At*11.3)*Math.sin(At*7.1)+.03*Math.sin(At*3.7));g.userData.dress&&(g.userData.dress.lampLight.value=Ct,l[P.lamp].updateWorldMatrix(!1,!1),X.position(g.userData.dress.lampAt.value)),_.visible=Ct>.004,_.material.opacity=Math.min(1,Ct)*.6,v&&(v.intensity=Ct*1.5)},dispose(){h.dispose(),i.material||g.dispose(),_.material.dispose(),o.removeFromParent()}};return o.userData.person=j,j.update(0),j}function Od({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Ue;n.name="plumb";let s=new Ue;n.add(s);let r=i/.34,a=(O,B,X)=>{let j=Qe(O);return new An(Array.from({length:X+1},(V,J)=>{let[at,pt]=j(J/X);return new q(Math.max(0,pt)*r,at*r)}),B)},o=new Cn({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};o.onBeforeCompile=O=>{O.uniforms.uFire=l,O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=ml(new Cn({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new He(a([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),o)),s.add(new He(a([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new He(a([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let h=new He(new Rn(.0125*r,.0032*r,8,20),c);h.position.y=.136*r,s.add(h);for(let O of s.children)O.castShadow=!0;let u=new ti(new wn({map:gl(),color:ci,blending:Yi,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let f=new He(new En(.0011*r,.0017*r,.34*r,5,8,!0),new cn({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:Yi,vertexColors:!0})),p=f.geometry.attributes.position;f.geometry.setAttribute("color",new wt(Array.from({length:p.count},(O,B)=>{let X=It(.5-p.getY(B)/(.34*r))**1.6;return[X,X,X]}).flat(),3)),f.position.y=.318*r,s.add(f);let m=e?new oi(ci,2,8,1.7):void 0;m&&s.add(m);let g=1,[x,M]=["stand",1],_,v,y=t*3.7,T,S=new w(1/0),[C,N,A,L]=_l(4),U=new Ue;s.add(U);let k=1.25,$={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return g},set light(O){g=O},visible:!0,pointLight:m,position:(O=new w)=>s.getWorldPosition(O)},speed:void 0,pose(O,B=1){return x=O,M=B,$},over(O,B=1){return O&&$.pose(O,B),$},lookAt(O){return _=O??void 0,$},reachFor(O){return v=O??void 0,$},go(O,B,X=1.2){return new Promise(j=>{T={x:O,z:B,v:X,done:j}})},hold(O){let B=U.children[0];return U.clear(),O&&U.add(O),B},hand:(O,B=new w)=>s.localToWorld(B.set(0,-.2*r,0)),head:(O=new w)=>s.getWorldPosition(O),update(O){y+=O;let B=y;if(T){let[pt,At]=[T.x-n.position.x,T.z-n.position.z],Ct=Math.hypot(pt,At),Mt=Math.min(Ct,Math.min(T.v,Ct*2+.05)*O);if(Ct>.01)n.position.x+=pt/Ct*Mt,n.position.z+=At/Ct*Mt;else{let{done:Lt}=T;T=void 0,Lt(!0)}}n.updateMatrixWorld(),Wt.setFromMatrixPosition(n.matrixWorld),O>0&&S.x!==1/0&&C.lerp(Tt.subVectors(Wt,S).divideScalar(O).clampLength(0,6),1-Math.exp(-O*6)),S.copy(Wt),A.set(.05*yt(B,.7),k+.05*yt(B,1.3)+.02*yt(B,2.9),.05*yt(B,.9,1));let[X,j,V]=[.05*yt(B,1.1),.05*yt(B,.8,2),1];(x==="sleep"||x==="sit")&&(A.y=Z(k,x==="sleep"?.3:.75,M)+.02*yt(B,.8),V=x==="sleep"?.35+.08*yt(B,.9):1),x==="bow"&&(X=.75*M),x==="wave"&&(j=.45*M*yt(B,7)),x==="look"&&(X=-.35*M),x==="lift"&&(A.y+=.5*M),x==="reach"&&(A.z+=.35*M),x==="sing"&&(A.y+=.08*yt(B,1.57),V=1+.25*yt(B,1.57)),x==="write"&&(A.x+=M*(.16*yt(B,.8)+.02*yt(B,9)),A.z+=.2+.03*yt(B,7.3),A.y-=.12,j=.12*yt(B,9)),v&&A.lerp(n.worldToLocal(fl(v,L)).setY(L.y+.2*r),M),_&&(n.worldToLocal(fl(_,L)).sub(A).normalize(),X+=.22*L.z,j-=.22*L.x),Tt.copy(C).applyQuaternion(n.getWorldQuaternion(je).invert()),X+=It(Tt.z*.2,-.6,.6),j-=It(Tt.x*.2,-.6,.6);let J=O>0?1-Math.exp(-O*5):1;s.position.lerp(A,J),N.x+=(X-N.x)*(O>0?1-Math.exp(-O*7):1),N.z+=(j-N.z)*(O>0?1-Math.exp(-O*7):1),s.rotation.set(N.x,B*.25,N.z);let at=g*V*(1+.03*yt(B,9));l.value=at,u.material.opacity=It(at)*.55,f.material.opacity=.7*It(at),m&&(m.intensity=2.2*at)},dispose(){s.traverse(O=>{O.geometry?.dispose(),O.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=$,$.update(0),$}var fl=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Ha=4;var T_=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Ha-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Ha*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Ha.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${P.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var Ki=new w;function Ae(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ki.copy(t),Ki[n]=0,Ki.normalize();let c=.5*a/(a+o),h=1-Ki.angleTo(i)/l;return Math.sign(Ki[e])===1?h*c:o/(a+o)+c+c*(1-h)}var pr=class i extends Li{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new w,c=new w,h=new w(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new w,x=.5/a;for(let M=0,_=0;M<u.length;M+=3,_+=2)switch(l.fromArray(u,M),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[M+0]=h.x*Math.sign(l.x)+c.x*r,u[M+1]=h.y*Math.sign(l.y)+c.y*r,u[M+2]=h.z*Math.sign(l.z)+c.z*r,f[M+0]=c.x,f[M+1]=c.y,f[M+2]=c.z,Math.floor(M/m)){case 0:g.set(1,0,0),p[_+0]=Ae(g,c,"z","y",r,n),p[_+1]=1-Ae(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[_+0]=1-Ae(g,c,"z","y",r,n),p[_+1]=1-Ae(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[_+0]=1-Ae(g,c,"x","z",r,t),p[_+1]=Ae(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),p[_+0]=1-Ae(g,c,"x","z",r,t),p[_+1]=1-Ae(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),p[_+0]=1-Ae(g,c,"x","y",r,t),p[_+1]=1-Ae(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[_+0]=Ae(g,c,"x","y",r,t),p[_+1]=1-Ae(g,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var d={plain:[.72,0,0],wood:[.66,0,1],leaf:[.8,0,2],cloth:[.92,0,3],brick:[.88,0,4],paint:[.42,0,7],gloss:[.24,0,7],steel:[.34,1,0],brass:[.26,1,0],iron:[.55,.85,0],glass:[.06,0,5],glow:[.5,0,6],rough:[.95,0,8],fur:[.95,0,9]},mr=new Pt,Bd=new St,Wa=new St,zd=new Te;function gr(i){let[t,e,n,s]=[[],[],[],[]],r=new w;function a(c,h,u,f,p,m,{r:g=[0,0,0],s:x=1,tint:M=0,shade:_=0}={}){let v=c.index?c.toNonIndexed():c,y=Array.isArray(x)?x:[x,x,x];Wa.makeTranslation(f,p,m).multiply(Bd.makeRotationFromEuler(zd.set(...g))).scale(r.set(...y));let T=new gt().getNormalMatrix(Wa),[S,C]=[v.attributes.position,v.attributes.normal];mr.setStyle(h),v.computeBoundingBox();let[N,A]=[v.boundingBox.min.y,v.boundingBox.max.y];for(let L=0;L<S.count;L++){let U=1-_*(1-(S.getY(L)-N)/(A-N||1));r.fromBufferAttribute(S,L).applyMatrix4(Wa),t.push(r.x,r.y,r.z),r.fromBufferAttribute(C,L).applyMatrix3(T).normalize(),e.push(r.x,r.y,r.z),n.push(mr.r*U,mr.g*U,mr.b*U),s.push(...u,M)}c.dispose()}i({add:a,box:(c,h,u,f,p,m=0,g=0,x=0,{round:M=Math.min(u,f,p)*.12,..._}={})=>a(new pr(u,f,p,2,M).translate(0,f/2,0),c,h,m,g,x,_),rod:(c,h,u,f,p,m=0,g=0,x=0,{around:M=20,open:_=!1,...v}={})=>a(new En(f,u,p,M,1,_).translate(0,p/2,0),c,h,m,g,x,v),ball:(c,h,u,f=0,p=0,m=0,{fine:g=16,...x}={})=>a(new Wi(u,g,Math.ceil(g*.7)),c,h,f,p,m,x),lathe:(c,h,u,f=0,p=0,m=0,{around:g=28,...x}={})=>a(new An(u.map(([M,_])=>new q(M,_)),g),c,h,f,p,m,x),ring:(c,h,u,f,p=0,m=0,g=0,{arc:x=Math.PI*2,around:M=28,..._}={})=>a(new Rn(u,f,8,M,x),c,h,p,m,g,_),wire:(c,h,u,f,{steps:p=20,around:m=7,...g}={})=>a(new Xi(new si(u.map(x=>new w(...x))),p,f,m),c,h,0,0,0,g),cut:(c,h,u,f,p=0,m=0,g=0,{edge:x=.02,...M}={})=>a(new Gi(new ri(u.map(([_,v])=>new q(_,v))),{depth:f,bevelEnabled:x>0,bevelSize:x,bevelThickness:x,bevelSegments:1,curveSegments:8}).translate(0,0,-f/2),c,h,p,m,g,M),lump:(c,h,u,f=0,p=0,m=0,{seed:g=1,bumps:x=.25,fine:M=2,flat:_=!1,...v}={})=>{let y=new ki(u,M),T=y.attributes.position;for(let S=0;S<T.count;S++){r.fromBufferAttribute(T,S);let C=1+x*Math.sin(r.x*(3.1/u)+g*5)*Math.sin(r.y*(2.7/u)+g*3)*Math.cos(r.z*(3.3/u)+g);T.setXYZ(S,r.x*C,r.y*C,r.z*C)}if(_)y.computeVertexNormals();else for(let S=0;S<T.count;S++)y.attributes.normal.setXYZ(S,...r.fromBufferAttribute(T,S).normalize().toArray());a(y,c,h,f,p,m,v)}});let l=new fn;return l.setAttribute("position",new wt(t,3)),l.setAttribute("normal",new wt(e,3)),l.setAttribute("tone",new wt(n,3)),l.setAttribute("surf",new wt(s,4)),l}var Hd={helmet:{head:"beanie",hair:"none"},cap:{head:"cap",hair:"short"},straw:{head:"hat",hair:"bob"},wool:{head:"beanie",hair:"bob",scarf:!0},chef:{head:"toque",hair:"none",apron:!0},captain:{head:"cap",hair:"bob",buttons:!0,piping:!0},long:{head:"none",hair:"long"},bun:{head:"none",hair:"bun",apron:!0},"-":{head:"none",hair:"short",glasses:!0,apron:!0}},Vd={helmet:"#e8a41c",cap:"#4a4238",straw:"#dcb768",wool:"#b8432e",chef:"#f6efe0",captain:"#23374f",long:"#c9a05a",bun:"#c9a05a","-":"#c9a05a"},Gd={strike:[{pose:"stand",over:"lift",k:.62,lean:-.5},{pose:"bow",k0:.32,over:"reach",k:.75,lean:1.75}],stir:[{pose:"stand",over:"write",k:1,lean:.3},{pose:"stand",over:"write",k:1,lean:.55,later:.45}],look:[{pose:"look",lean:0},{pose:"stand",lean:.05}],wave:[{pose:"sing",over:"wave",k:1,lean:0},{pose:"sing",over:"wave",k:1,lean:0,later:.22}],walk:[{pose:"walk",lean:0,later:1},{pose:"walk",lean:0,later:1.52}],idle:[{pose:"stand",over:"reach",k:.45,lean:.1},{pose:"stand",over:"reach",k:.55,lean:.18,later:1}]},[Ln,gn,_r,vl]=["#b98a50","#b9bcc0","#2d2b2c","#b8432e"],yl={hammer:i=>(i.rod(Ln,d.wood,.018,.018,.42,0,-.1,0,{around:8}),i.box("#55585d",d.iron,.07,.08,.2,0,.28,0)),axe:i=>(i.rod(Ln,d.wood,.02,.02,.72,0,-.2,0,{around:8}),i.cut(gn,d.steel,[[0,0],[.2,-.05],[.23,.13],[0,.09]],.03,0,.38,0,{r:[0,-Math.PI/2,0],edge:.01})),pick:i=>(i.rod(Ln,d.wood,.02,.02,.76,0,-.2,0,{around:8}),i.wire("#55585d",d.iron,[[0,.44,-.3],[0,.54,0],[0,.44,.3]],.026)),spade:i=>(i.rod(Ln,d.wood,.018,.018,.95,0,-.42,0,{around:8}),i.cut("#767b80",d.iron,[[-.1,0],[.1,0],[.09,.24],[0,.3],[-.09,.24]],.015,0,.5,0,{edge:.006})),stick:i=>i.rod(Ln,d.wood,.018,.022,1.35,0,-.72,0,{around:8}),wrench:i=>(i.box(gn,d.steel,.045,.34,.02,0,-.06,0),i.ring(gn,d.steel,.05,.02,0,.32,0,{arc:4.6,r:[0,0,.6]})),basket:i=>(i.lathe("#b98a50",d.cloth,[[0,0],[.13,0],[.18,.17],[.16,.17],[.12,.03]],0,-.28,.04),i.ring("#8a6236",d.wood,.15,.012,0,-.11,.04,{arc:Math.PI}),[0,1,2,3,4,5,6].forEach(t=>i.ball(["#b8432e","#e8a41c"][t%2],d.gloss,.045,Math.cos(t*2.4)*.08,-.12,.04+Math.sin(t*2.4)*.08,{fine:8}))),cup:i=>(i.lathe("#f6efe0",d.gloss,[[0,0],[.04,0],[.055,.1],[.048,.1],[.035,.015]],0,-.02,.03),i.rod("#3a1f10",d.gloss,.046,.046,.006,0,.055,.03)),ladle:i=>(i.rod(gn,d.steel,.01,.01,.4,0,-.32,0,{around:7}),i.ball(gn,d.steel,.06,0,-.34,.04,{fine:10})),lantern:i=>(i.ring(_r,d.iron,.05,.008,0,-.02,0),i.rod(_r,d.iron,.05,.06,.03,0,-.09,0),i.rod("#ffd98c",d.glow,.045,.045,.11,0,-.2,0,{around:10}),i.rod(_r,d.iron,.06,.06,.025,0,-.22,0)),book:i=>(i.box(vl,d.cloth,.2,.015,.26,0,0,.08),i.box("#f6efe0",d.plain,.185,.03,.245,0,.015,.08,{round:.003})),brush:i=>(i.rod(Ln,d.wood,.01,.014,.24,0,-.04,0,{around:7}),i.rod(gn,d.steel,.02,.022,.05,0,.2,0),i.lump("#e8a41c",d.gloss,.03,0,.28,0,{s:[1,1.6,.6],fine:1})),sack:i=>i.lump("#c9ab78",d.cloth,.2,.12,.18,-.12,{s:[1.5,.8,.9],r:[0,.5,0],bumps:.12}),case:i=>(i.box("#7a4a2c",d.gloss,.1,.24,.34,0,-.3,0),i.ring("#7a4a2c",d.gloss,.05,.01,0,-.06,0,{r:[0,Math.PI/2,0],arc:Math.PI})),jar:i=>(i.rod("#e0a83a",d.glass,.06,.06,.12,0,-.04,.05),i.rod("#f6efe0",d.cloth,.066,.066,.025,0,.08,.05)),pencil:i=>(i.rod("#e8a41c",d.gloss,.014,.014,.3,0,-.08,0,{around:6}),i.rod("#e2b98a",d.wood,0,.014,.05,0,-.13,0,{around:6}),i.rod(vl,d.plain,.014,.014,.03,0,.22,0)),knife:i=>(i.rod(_r,d.wood,.016,.016,.12,0,-.05,0,{around:8}),i.cut(gn,d.steel,[[-.018,0],[.018,0],[.018,.18],[-.018,.24]],.006,0,.07,0,{edge:.002})),trowel:i=>(i.rod(Ln,d.wood,.016,.016,.12,0,-.05,0,{around:8}),i.cut(gn,d.steel,[[-.08,0],[.08,0],[0,.22]],.008,0,.1,0,{edge:.002}))},kd={},Wd=i=>yl[i]&&(kd[i]??=gr(t=>{yl[i](t)})),Xd=new cn,Ml=new w,bl=new w,Xa=new St,qd=new St;function Sl({id:i,hat:t,tool:e,act:n,hue:s},r){let a=[...i].reduce((L,U)=>L*31+U.charCodeAt(0),7)%9973,o=xl({seed:a,detail:r,material:Xd,look:{satchel:!1,stick:!1,cup:!1,roll:!1,shawl:!1,hunch:.08,garment:n==="strike"?"jacket":a%3?"coat":"dress",hem:n==="strike"?.74:.5,...Hd[t]},colors:{coat:s,accent:Vd[t],trim:"#d9a441"}}),{mesh:l,group:c}=o,h=l.geometry,u=h.attributes.position.count,f=Wd(e),p=f?.attributes.position.count??0,m=u+p,[g,x,M,_,v]=[new Float32Array(m*3),new Float32Array(m*3),new Float32Array(m*3),new Float32Array(m*3),new Float32Array(m*4)],[y,T,S,C]=[h.attributes.position,h.attributes.normal,h.attributes.skinIndex,h.attributes.skinWeight];Gd[n].forEach((L,U)=>{let k=U?x:g;o.pose(L.pose,L.k0??1,{seconds:.01}),o.over(L.over??null,L.k??1,{seconds:.01}),o.speed=1.2;for(let X=0;X<1.2+(L.later??0);X+=1/20)o.update(1/20);c.updateMatrixWorld(!0);let{bones:$,boneInverses:O}=l.skeleton,B=$.map((X,j)=>qd.multiplyMatrices(X.matrixWorld,O[j]).toArray());for(let X=0;X<u;X++){let[j,V,J]=[y.getX(X),y.getY(X),y.getZ(X)],[at,pt,At]=[T.getX(X),T.getY(X),T.getZ(X)];for(let Ct=0;Ct<4;Ct++){let Mt=C.getComponent(X,Ct);if(Mt<.004)continue;let Lt=B[S.getComponent(X,Ct)];for(let Dt=0;Dt<3;Dt++)k[X*3+Dt]+=Mt*(Lt[Dt]*j+Lt[4+Dt]*V+Lt[8+Dt]*J+Lt[12+Dt]),U||(M[X*3+Dt]+=Mt*(Lt[Dt]*at+Lt[4+Dt]*pt+Lt[8+Dt]*At))}}if(p){o.hand("right",bl),Xa.makeRotationX(L.lean).setPosition(bl);for(let X=0;X<p;X++)Ml.fromBufferAttribute(f.attributes.position,X).applyMatrix4(Xa).toArray(k,(u+X)*3),U||Ml.fromBufferAttribute(f.attributes.normal,X).transformDirection(Xa).toArray(M,(u+X)*3)}});for(let L=0;L<u;L++)_.set([h.attributes.color.getX(L),h.attributes.color.getY(L),h.attributes.color.getZ(L)],L*3),v.set([.82,0,10,0],L*4);p&&(_.set(f.attributes.tone.array,u*3),v.set(f.attributes.surf.array,u*4));let N=Array.from(h.index.array).slice(0,h.drawRange.count===1/0?void 0:h.drawRange.count);for(let L=0;L<p;L++)N.push(u+L);let A=new fn;return A.setIndex(N),A.setAttribute("position",new Zt(g,3)),A.setAttribute("position2",new Zt(x,3)),A.setAttribute("normal",new Zt(M,3)),A.setAttribute("tone",new Zt(_,3)),A.setAttribute("surf",new Zt(v,4)),o.dispose(),A}var it={tint:1},lt=Math.PI,[Yd,Bt,Jt,pe,Et,ae,Za,Nt,qt,F_,O_]=["#a8683c","#c08a50","#5b3a24","#efe3c8","#2d2b2c","#b8432e","#2f6a68","#b9bcc0","#d9a95a","#a39a8c","#e8a41c"],F=(i,t)=>{for(let e=0;e<i;e++)t(e,i>1?e/(i-1):0,e/i*lt*2)},xr=(i,t,e,n,s,r=.16)=>{i.rod("#2a2828",d.rough,t,t,r,e,n,s-r/2,{r:[lt/2,0,0]}),i.rod("#d8cfbd",d.paint,t*.55,t*.5,r+.05,e,n,s-r/2-.025,{r:[lt/2,0,0]})},qa=(i,t,e,n,s,r,a,o,l=d.brick)=>i.cut(t,l,[[-e/2,0],[e/2,0],[0,n]],s,r,a,o,{edge:.03}),Qi=(i,t,e,n,s,r,a,o,l=[.2,.28])=>F(t,c=>F(e,h=>{i.box(pe,d.paint,l[0]+.08,l[1]+.08,.05,n+c*a,s+h*o-.04,r),i.box("#51707c",d.glass,l[0],l[1],.05,n+c*a,s+h*o,r+.015,{round:.01})})),Ya=(i,t,e,n,s=Za)=>(i.box(pe,d.paint,.46,.78,.06,t,e,n),i.box(s,d.paint,.36,.72,.06,t,e,n+.02),i.ball(qt,d.brass,.03,t+.12,e+.36,n+.07,{fine:8})),Zd={cedar(i){i.rod("#7c4a30",d.wood,.26,.1,4.6,0,0,0,{around:10}),F(11,(t,e)=>{let n=1.42*(1-e)**.8+.12;F(Math.round(13-e*7),(s,r,a)=>{let o=a+t*1.7,l=n*(.82+.3*Math.sin(s*5.3+t*2.1));i.lump(["#3f6b46","#355f40","#4d7a4c","#5a8450"][(t+s)%4],d.leaf,.27+n*.13,Math.cos(o)*l*.62,.95+e*3.75-l*.12,Math.sin(o)*l*.62,{s:[1.5,.42,.85],r:[0,-o,-.28],seed:t+s,fine:1,bumps:.4,shade:.45})})}),i.lump("#6a9258",d.leaf,.2,0,4.85,0,{s:[.55,1.7,.55],fine:1}),i.lump("#77805a",d.rough,.7,0,0,0,{s:[1.25,.12,1.1],seed:3})},tree(i){i.wire("#80604a",d.wood,[[0,0,0],[.08,.8,0],[-.04,1.6,.05],[.05,2.4,0]],.15,{around:9}),i.wire("#80604a",d.wood,[[0,1.3,0],[.4,1.9,.1],[.7,2.4,.1]],.07),i.wire("#80604a",d.wood,[[0,1.5,0],[-.4,2,-.1],[-.7,2.5,0]],.06),F(26,t=>{let e=t*2.4,n=1-(2*t+1)/26,s=Math.sqrt(1-n*n);i.lump(["#7a9a4e","#688a45","#8fa957","#5d7f43"][t%4],d.leaf,.44,Math.cos(e)*s*.98,2.85+n*.82,Math.sin(e)*s*.98,{seed:t,fine:1,bumps:.5,shade:.4})})},bush(i){F(15,t=>{let e=t*2.4,n=Math.sqrt(t/15)*.85;i.lump(["#4c7a4a","#3f6d43","#5b8a4f"][t%3],d.leaf,.42,Math.cos(e)*n,.62+(.72-n)*.95,Math.sin(e)*n,{seed:t,fine:1,bumps:.45,shade:.4})}),F(34,t=>{let e=t*2.4,n=.85-t/34,s=Math.sqrt(1-Math.min(1,n*n));i.ball("#ffffff",d.gloss,.085,Math.cos(e)*s*1.16,.82+n*.78,Math.sin(e)*s*1.16,{fine:8,...it})})},plant(i){i.lathe("#b8643f",d.rough,[[0,0],[.42,0],[.56,.72],[.62,.72],[.62,.86],[.52,.86],[.5,.7],[0,.7]]),i.rod("#55744a",d.plain,.05,.03,1.3,0,.7,0),F(8,(t,e,n)=>i.lump("#ffffff",d.leaf,.42,Math.cos(n*2.6)*.42,1.1+e*.95,Math.sin(n*2.6)*.42,{s:[1.15,.12,.62],r:[0,-n*2.6,.35],bumps:.12,...it}))},wheat(i){F(38,t=>{let e=t*2.4,n=Math.sqrt(t/38)*.26,[s,r]=[Math.cos(e)*n,Math.sin(e)*n],a=1.7+t%5*.07;i.wire("#c79c47",d.plain,[[s*1.6,0,r*1.6],[s*.6,.8,r*.6],[s*2.3,a,r*2.3]],.022,{steps:6,around:4}),i.lump("#ffffff",d.rough,.085,s*2.5,a+.12,r*2.5,{s:[1,2.7,1],r:[r*1.4,0,-s*1.4],fine:1,bumps:.5,...it})}),i.ring(ae,d.cloth,.2,.05,0,.82,0,{r:[lt/2,0,0]})},veg(i){i.rod(Bt,d.wood,.72,.86,.5,0,0,0,{open:!0,around:24}),i.ring(Jt,d.wood,.86,.05,0,.5,0,{r:[lt/2,0,0]}),i.ring(Jt,d.wood,.75,.04,0,.12,0,{r:[lt/2,0,0]}),F(15,t=>{let e=t*2.4,n=Math.sqrt(t/15)*.68;i.lump("#ffffff",d.plain,.23,Math.cos(e)*n,.52+(.7-n)*.42,Math.sin(e)*n,{seed:t,s:[1,.88,1.12],bumps:.14,...it})})},saw(i){let t=[];F(30,e=>t.push([-1.5+e*.1,.22],[-1.45+e*.1,.1])),i.cut(Nt,d.steel,[...t,[1.5,.22],[1.5,.95],[-1.5,.55]],.03,.1,.12,0,{edge:.004}),i.cut(Yd,d.wood,[[1.35,.1],[1.75,0],[2.15,.12],[2.2,.5],[2.1,.95],[1.7,1.12],[1.4,1.02]],.16,.1,.12,0,{edge:.05}),F(3,e=>i.ball(qt,d.brass,.05,1.6,.36+e*.25,.12,{fine:8})),i.lump("#d9b384",d.rough,.5,-.9,.02,.2,{s:[1.6,.14,.8],seed:4})},axe(i){i.wire(Bt,d.wood,[[-.9,.1,.3],[-.2,.75,.1],[.55,1.5,0]],.075),i.cut(Nt,d.steel,[[0,0],[.32,.2],[.1,.62],[-.5,.75],[-.72,.15],[-.35,.16]],.12,.55,1.18,0,{edge:.03}),i.lathe("#b98a5a",d.wood,[[0,0],[.75,0],[.7,.45],[.68,.5],[0,.5]],.75,0,-.45),i.lathe("#e2bd8b",d.wood,[[.62,.505],[0,.51]],.75,0,-.45)},hammer(i){i.wire(Bt,d.wood,[[-.9,.12,.2],[0,.6,0],[.8,1.06,0]],.09),i.box("#6b6e73",d.iron,.3,.92,.32,.72,.56,0,{r:[0,0,-1.03+lt/2]}),i.rod(Nt,d.steel,.2,.2,.16,.42,1.4,0,{r:[0,0,.54]})},spade(i){i.rod(Bt,d.wood,.06,.06,2.1,0,.5,0,{r:[0,0,-.12]}),i.box(Jt,d.wood,.5,.11,.12,.26,2.56,0,{r:[0,0,-.12]}),i.cut("#767b80",d.iron,[[-.34,.75],[.34,.75],[.3,.12],[0,-.12],[-.3,.12]],.05,.03,.05,0),i.lump("#6e5038",d.rough,.6,.1,0,.1,{s:[1.5,.35,1],seed:2})},knife(i){i.box(Bt,d.wood,2.1,.14,1.2),i.cut(Nt,d.steel,[[-.9,0],[.4,0],[.4,.34],[-.4,.34]],.03,.1,.17,.2,{r:[-lt/2,0,.2],edge:.006}),i.box(Et,d.gloss,.7,.12,.2,.82,.14,0,{r:[0,.2,0]})},brush(i){i.rod("#ffffff",d.gloss,.05,.09,1.4,-.55,.16,0,{r:[0,0,1.35],...it}),i.rod(Nt,d.steel,.12,.1,.3,-.5,.16,0,{r:[0,0,-1.6]}),i.lump("#6e4b30",d.fur,.19,.02,.17,0,{s:[1.9,.75,1.05]}),i.lump("#ffffff",d.gloss,.16,.3,.14,0,{s:[1.3,.6,1],...it}),i.lump("#ffffff",d.gloss,.5,.75,0,.1,{s:[1.3,.07,.75],...it})},tin(i){i.lathe(Nt,d.steel,[[0,0],[.62,0],[.64,.03],[.62,.06],[.62,1.1],[.65,1.14],[.62,1.18],[.5,1.18],[.5,1.02]],0,0,0),i.rod("#ffffff",d.paint,.627,.627,.72,0,.2,0,{open:!0,around:32,...it}),i.rod("#ffffff",d.gloss,.52,.52,.02,0,1.03,0,{...it}),i.ring(Nt,d.steel,.66,.02,0,1,0,{arc:lt,r:[.5,0,0]}),F(3,t=>i.lump("#ffffff",d.gloss,.09,.62*Math.sin(t*.4+.2),.95-t*.12,.62*Math.cos(t*.4+.2),{s:[.8,2.6-t*.5,.5],...it}))},lorry(i){i.box("#4a4643",d.iron,3.9,.16,.9,.1,.42,0),i.box("#ffffff",d.paint,.98,1.12,1.3,-1.42,.5,0,{round:.14,...it}),i.box("#ffffff",d.paint,.5,.56,1.24,-2,.44,0,{round:.12,...it}),i.box("#5d7a86",d.glass,.06,.46,1.06,-1.92,1.02,0,{r:[0,0,-.08]}),F(2,t=>i.box("#5d7a86",d.glass,.5,.4,.04,-1.45,1.08,t?.65:-.65,{round:.015})),F(2,t=>(i.ball("#ffe9b0",d.glow,.09,-2.25,.72,t?.42:-.42,{s:[.5,1,1],fine:10}),i.box(pe,d.paint,.3,.1,.05,-2.1,.44,t?.62:-.62))),i.box(Nt,d.steel,.07,.14,1.3,-2.28,.42,0),F(5,t=>i.box(Nt,d.steel,.03,.26,.03,-2.26,.62,-.24+t*.12,{round:.005})),i.box(Bt,d.wood,2.5,.09,1.34,.72,.6,0),F(6,t=>i.box(Jt,d.iron,.07,.95,.07,-.38+t%3*1.08,.64,t<3?.62:-.62)),F(9,t=>{let[e,n]=t<4?[0,t]:t<7?[1,t-4]:[2,t-7],[s,r]=[.86+e*.27,(n-(3-e)/2)*.32];i.rod("#8b5a3b",d.wood,.155,.155,2.5,1.97,s,r,{r:[0,0,lt/2],around:12}),i.rod("#e6bf8d",d.wood,.125,.125,.02,1.985,s,r,{r:[0,0,lt/2],around:12})}),F(3,t=>F(2,e=>xr(i,.36,[-1.55,.7,1.52][t],.36,e?.58:-.58,.22)))},ship(i){let t=(n,s,r,a,o,l,c)=>{let h=(u,f,p)=>[[-f,-u],[f*.62,-u],[f*.86,-u*.62],[p,0],[f*.86,u*.62],[f*.62,u],[-f,u]];i.cut(n,s,h(r,2.5,3),o,0,l+o/2,0,{r:[lt/2,0,0],edge:.05,...c})};t("#9b3a2b",d.paint,.66,.6,.26,.05),t("#ffffff",d.paint,.74,.7,.5,.36,it),t(pe,d.paint,.76,.7,.05,.9),i.box(pe,d.paint,.95,.9,1.1,-1.85,.95,0),i.box(pe,d.paint,.7,.4,1.36,-1.8,1.8,0),Qi(i,1,1,-1.38,1.6,.56,0,0,[.5,.18]),F(4,n=>i.box("#51707c",d.glass,.04,.2,.24,-1.44,1.9,-.45+n*.3,{round:.01})),i.rod("#ffffff",d.paint,.2,.18,.8,-2.15,2.1,0,it),i.rod(Et,d.paint,.19,.18,.16,-2.15,2.86,0);let e=[ae,Za,"#d7a23c","#7a8c9a","#c9beaa","#8d5a3c"];F(20,n=>{let s=-.98+n%5*.62,r=Math.floor(n/5)%2?.29:-.29;i.box(e[(n*5+(n>>2))%6],d.paint,.57,.33,.52,s,.96+(n>=10?.35:0),r,{round:.02})}),i.rod(pe,d.paint,.04,.03,1.1,2.4,.9,0),i.wire(Et,d.iron,[[2.4,1.98,0],[.5,2.2,0],[-1.6,2.5,0]],.012,{around:4}),i.lump("#dfe9e6",d.gloss,1,0,0,0,{s:[3.4,.05,1.35],bumps:.12,fine:3})},train(i){i.box("#4a4643",d.iron,3.1,.18,.85,0,.36,0),i.rod("#ffffff",d.gloss,.46,.46,1.9,1.2,1.08,0,{r:[0,0,lt/2],around:28,...it}),F(4,t=>i.ring(qt,d.brass,.465,.025,1.1-t*.56,1.08,0,{r:[0,lt/2,0]})),i.rod(Et,d.iron,.44,.44,.06,1.25,1.08,0,{r:[0,0,lt/2]}),i.rod(Et,d.paint,.12,.17,.6,.95,1.45,0),i.lathe(qt,d.brass,[[.16,0],[.16,.14],[.08,.26],[0,.28]],.2,1.5,0),i.box("#ffffff",d.gloss,.95,1.3,1.1,-1.1,.54,0,it),i.box(Et,d.paint,1.2,.09,1.3,-1.1,1.84,0),F(2,t=>i.box("#51707c",d.glass,.45,.42,.04,-1.1,1.22,t?.55:-.55,{round:.02})),F(4,t=>F(2,e=>{xr(i,.34,-1.2+t*.72,.36,e?.42:-.42,.12)})),F(2,t=>i.box(Nt,d.steel,2.2,.07,.04,-.1,.34,t?.54:-.54)),i.ball("#ffe9b0",d.glow,.12,1.3,1.5,0,{fine:10}),F(2,t=>i.box("#8d8a86",d.steel,4.4,.06,.07,0,0,t?.4:-.4)),F(9,t=>i.box(Jt,d.wood,.16,.05,1.3,-2+t*.5,-.02,0))},tractor(i){i.box("#ffffff",d.gloss,1.3,.55,.62,.55,.72,0,{round:.1,...it}),i.box(Et,d.iron,.05,.42,.5,1.21,.76,0),i.box("#4a4643",d.iron,2,.2,.4,.2,.52,0),i.box(Jt,d.cloth,.42,.12,.5,-.55,1.05,0),i.box(Jt,d.cloth,.1,.4,.5,-.76,1.1,0),i.rod(Et,d.iron,.05,.05,.8,.75,1.2,.16),i.ring(Et,d.paint,.19,.03,-.12,1.35,0,{r:[0,1.1,0]}),i.rod(Et,d.iron,.03,.03,.4,.02,1.05,0,{r:[0,0,.4]}),F(2,t=>{xr(i,.66,-.6,.66,t?.58:-.58,.32),xr(i,.36,.95,.36,t?.46:-.46,.2),i.cut("#ffffff",d.gloss,[[-.7,0],[-.5,.4],[0,.6],[.5,.4],[.62,.3],[.5,.3],[0,.5],[-.5,.3]],.3,-.6,.86,t?.58:-.58,it)})},bike(i){F(2,e=>{let n=e?.85:-.85;i.ring(Et,d.rough,.55,.045,n,.6,0,{around:40}),i.ring(Nt,d.steel,.49,.02,n,.6,0,{around:40}),F(9,(s,r,a)=>i.rod(Nt,d.steel,.007,.007,.98,n-Math.sin(a/2)*-.49,.6-Math.cos(a/2)*.49,0,{r:[0,0,a/2],around:4}))});let t=(e,n)=>i.wire("#ffffff",d.gloss,[e,[(e[0]+n[0])/2,(e[1]+n[1])/2,0],n],.04,{steps:2,...it});t([-.85,.6,0],[-.1,.55,0]),t([-.1,.55,0],[-.32,1.3,0]),t([-.32,1.2,0],[.62,1.25,0]),t([-.1,.55,0],[.64,1.15,0]),t([-.85,.6,0],[-.3,1.2,0]),t([.85,.6,0],[.58,1.45,0]),i.lump(Jt,d.plain,.17,-.36,1.38,0,{s:[1.5,.4,.8]}),i.wire(Nt,d.steel,[[.45,1.5,-.32],[.6,1.48,-.1],[.6,1.48,.1],[.45,1.5,.32]],.03),i.ring(Nt,d.steel,.15,.02,-.1,.55,.06)},crane(i){F(4,t=>i.box("#ffffff",d.paint,.13,2.6,.13,t%2?.55:-.55,0,t<2?.45:-.45,it)),F(3,t=>(i.box("#ffffff",d.paint,1.2,.09,.09,0,.7+t*.85,.45,it),i.box("#ffffff",d.paint,1.2,.09,.09,0,.7+t*.85,-.45,it))),i.box(pe,d.paint,.9,.7,.9,-.1,2.6,0),i.box("#51707c",d.glass,.04,.36,.7,.36,2.8,0),i.box("#ffffff",d.paint,3.6,.15,.16,1.05,3.35,0,{r:[0,0,.18],...it}),i.wire(Et,d.iron,[[-.3,3.95,0],[1,3.9,0],[2.8,3.72,0]],.018,{around:4}),i.rod("#ffffff",d.paint,.05,.05,.9,-.3,3.1,0,it),i.rod(Et,d.iron,.014,.014,1.9,2.5,1.75,0,{around:5}),i.box(ae,d.paint,.95,.5,.5,2.5,1.25,0,{round:.03})},house(i){i.box("#ffffff",d.plain,1.9,1.45,1.5,0,0,0,{round:.03,shade:.12,...it}),qa(i,"#a2513a",2.3,.95,1.8,0,1.42,0),i.box("#9a6a55",d.brick,.28,.75,.28,.5,1.85,-.3),Ya(i,0,0,.75),Qi(i,2,1,-.6,.62,.75,1.2,0),i.box("#ffd98c",d.glow,.2,.28,.02,.6,.62,.79,{round:.005}),F(2,t=>i.lump("#5d8450",d.leaf,.24,t?.75:-.75,.15,.98,{fine:1,seed:t}))},mill(i){i.box("#b98a58",d.wood,2.6,1.15,1.5,0,0,0,{round:.03}),i.cut("#74665a",d.wood,[[-1.55,0],[1.55,0],[1.4,.55],[-1.4,.8]],1.8,0,1.12,0),i.ring(Nt,d.steel,.5,.05,.75,.72,.86,{around:32}),i.rod(Nt,d.steel,.52,.52,.03,.75,.72,.84,{r:[lt/2,0,0],around:32}),F(20,(t,e,n)=>i.box(Nt,d.steel,.07,.09,.03,.75+Math.cos(n)*.52,.68+Math.sin(n)*.52,.86,{round:.004})),F(5,t=>i.box("#dcb582",d.wood,1.1,.07,.42,-.72,.02+t*.09,1.02,{round:.01})),i.lump("#dcb582",d.rough,.5,.85,0,1.1,{s:[1.2,.42,.7]})},factory(i){i.box("#ffffff",d.brick,2.7,1.15,1.5,0,0,0,{round:.02,...it}),F(3,t=>{i.cut("#6d6761",d.paint,[[0,0],[.88,0],[.88,.62]],1.5,-1.34+t*.89,1.14,0,{edge:.02})}),F(2,t=>{let e=.55+t*.5;i.rod("#b06a50",d.brick,.19,.13,2.5+t*.4,e,.2,-.95),i.ring(pe,d.paint,.14,.04,e,2.6+t*.4,-.95,{r:[lt/2,0,0]})}),Qi(i,5,1,-1.05,.5,.75,.52,0,[.3,.36]),F(3,t=>i.lump("#f1eadc",d.rough,.2+t*.09,1.1+t*.22,3.3+t*.28,-.95-t*.05,{seed:t,fine:2}))},light(i){i.lump("#8a857b",d.rough,1,0,.1,0,{s:[1.2,.36,1.05],flat:!0,fine:2,seed:5}),F(5,t=>i.rod(t%2?"#f3ead6":ae,d.paint,.52-t*.05,.47-t*.05,.6,0,.35+t*.6,0,{around:32})),i.rod(Et,d.iron,.44,.44,.07,0,3.35,0),F(12,(t,e,n)=>i.rod(Et,d.iron,.012,.012,.26,Math.cos(n)*.41,3.4,Math.sin(n)*.41,{around:5})),i.ring(Et,d.iron,.41,.015,0,3.66,0,{r:[lt/2,0,0]}),i.rod("#ffe3a0",d.glow,.2,.2,.46,0,3.4,0),F(8,(t,e,n)=>i.rod(Et,d.iron,.014,.014,.48,Math.cos(n)*.24,3.4,Math.sin(n)*.24,{around:5})),i.lathe(ae,d.paint,[[.33,0],[.2,.22],[.04,.32],[.03,.46],[0,.48]],0,3.86,0),Ya(i,0,.36,.5),F(2,t=>i.box("#51707c",d.glass,.13,.2,.05,0,1.5+t*.95,.46-t*.08))},school(i){i.box("#ffffff",d.plain,2.7,1.35,1.3,0,0,0,{round:.03,...it}),qa(i,"#6d5a4c",1.65,.7,2.95,0,1.33,0),i.box("#ffffff",d.plain,.78,2,.6,0,0,.55,{round:.03,...it}),i.lathe("#6d5a4c",d.brick,[[.62,0],[0,.62]],0,2,.55,{around:4,r:[0,lt/4,0]}),i.rod(pe,d.paint,.23,.23,.04,0,1.55,.84,{r:[lt/2,0,0]}),F(2,t=>i.box(Et,d.paint,.03,t?.17:.12,.02,0,1.55,.89,{r:[0,0,t?.4:-1.9],round:.004})),Ya(i,0,0,.85,ae),Qi(i,2,1,-1.05,.5,.65,.42,0,[.26,.42]),Qi(i,2,1,.63,.5,.65,.42,0,[.26,.42])},mine(i){F(4,t=>i.wire("#5d5148",d.iron,[[t%2?.75:-.75,0,t<2?.6:-.6],[t%2?.45:-.45,1.5,t<2?.36:-.36],[t%2?.2:-.2,2.9,t<2?.15:-.15]],.06,{steps:6})),F(4,t=>{let[e,n]=[.62-t*.12,.5+t*.66];F(2,s=>i.box("#6b5d52",d.iron,e*2,.06,.06,0,n,(s?1:-1)*e*.8))}),F(2,t=>(i.ring("#44403c",d.iron,.4,.045,0,3.05,t?.12:-.12,{around:32}),F(4,(e,n,s)=>i.rod("#44403c",d.iron,.02,.02,.76,Math.sin(s/2)*-.38,3.05-Math.cos(s/2)*.38,t?.12:-.12,{r:[0,0,-s/2],around:5})))),i.box("#a77a55",d.wood,1.2,.85,.95,-1.35,0,-.1),qa(i,"#6d5a4c",1.45,.42,1.15,-1.35,.84,-.1),i.wire(Et,d.iron,[[.3,3.35,0],[-.5,2.2,0],[-1.2,1.1,0]],.014,{around:4}),i.lump("#ffffff",d.rough,.7,1.25,.02,.25,{s:[1.05,.75,1],flat:!0,seed:7,...it}),F(6,t=>i.lump("#ffffff",d.rough,.13,.85+t%3*.4,.08,.95+t%2*.2,{flat:!0,fine:0,seed:t,...it}))},pylon(i){F(4,t=>i.wire("#8d9296",d.steel,[[t%2?.55:-.55,0,t<2?.55:-.55],[t%2?.2:-.2,2,t<2?.2:-.2],[t%2?.08:-.08,3.9,t<2?.08:-.08]],.035,{steps:8,around:5})),F(5,t=>{let e=.5-t*.09;F(4,n=>i.box("#8d9296",d.steel,e*2.1,.035,.035,n<2?0:n%2?e:-e,.3+t*.6,n<2?n%2?e:-e:0,{r:[0,n<2?0:lt/2,n%2?.4:-.4],round:.008}))}),F(3,t=>{let[e,n]=[[1.9,2.3,1.6][t],2.7+t*.5];i.box("#8d9296",d.steel,e,.06,.08,0,n,0),F(2,s=>i.lathe("#7b4a34",d.gloss,[[.02,0],[.07,.04],[.03,.08],[.07,.13],[.03,.17],[.02,.24]],(s?1:-1)*(e/2-.06),n-.24,0,{around:10}))})},turbine(i){i.rod("#f3efe6",d.paint,.14,.07,3.6,0,0,0,{around:24}),i.box("#f3efe6",d.paint,.24,.24,.6,0,3.5,.05),i.ball("#f3efe6",d.paint,.14,0,3.62,.38,{fine:12}),F(3,(t,e,n)=>i.cut("#f7f3ea",d.paint,[[-.05,0],[.09,.2],[.11,.5],[.03,1.85],[-.02,1.85],[-.05,.3]],.03,0,3.62,.42,{r:[0,0,n+.4],edge:.01})),i.lump("#7d9a5a",d.rough,.9,0,0,0,{s:[1.2,.12,1],seed:6})},furnace(i){i.lathe("#7d5646",d.brick,[[1,0],[1.05,.5],[.95,1.4],[.6,2.2],[.42,2.6],[.42,3.1],[.32,3.1],[.3,2.6]],0,0,0),F(3,t=>i.ring("#4a4643",d.iron,1.05-t*.05-(t===2?.12:0),.04,0,.35+t*.6,0,{r:[lt/2,0,0],around:36})),i.box("#3b2a22",d.rough,.7,.66,.2,0,.12,.95),i.box("#ff8a2a",d.glow,.5,.46,.1,0,.16,1.03,{round:.12}),i.cut("#8f887e",d.brick,[[-.35,0],[.35,0],[.5,.12],[-.5,.12]],1,0,0,1.6),i.box("#ff9d3a",d.glow,.16,.03,1,0,.13,1.62,{round:.01})},press(i){i.box("#ffffff",d.paint,1.7,.4,1.1,0,0,0,it),F(2,t=>i.rod(Nt,d.steel,.1,.1,1.8,t?.62:-.62,.38,0)),i.box("#ffffff",d.paint,1.7,.45,.9,0,2,0,it),i.rod(Nt,d.steel,.17,.17,.8,0,1.3,0),i.box("#5d6166",d.iron,.9,.3,.7,0,1.08,0),i.box("#5d6166",d.iron,1,.16,.8,0,.4,0),i.rod(qt,d.brass,.22,.22,.26,0,.56,.05),i.ring(ae,d.gloss,.26,.04,1,1.6,.2,{r:[0,lt/2,0]}),i.rod(Et,d.iron,.04,.04,.2,.85,1.6,.2,{r:[0,0,-lt/2]})},sack(i){i.lathe("#d6bf92",d.cloth,[[0,0],[.55,0],[.72,.2],[.75,.62],[.62,1.08],[.3,1.3],[.2,1.38],[.36,1.6],[.3,1.58],[.14,1.4],[0,1.4]],-.2,0,0,{s:[1,1,.82]}),i.ring("#8a5b34",d.cloth,.22,.045,-.2,1.36,0,{r:[lt/2,0,0],s:[1,.85,1]}),i.lump("#ffffff",d.rough,.5,.7,0,.42,{s:[1.1,.5,.9],...it}),F(16,t=>i.ball("#ffffff",d.plain,.075,.7+Math.cos(t*2.4)*(.2+t*.032),.24-t*.012,.42+Math.sin(t*2.4)*(.18+t*.028),{fine:7,s:[1.25,.8,1],r:[0,t,0],...it}))},crate(i){i.box("#b98a58",d.wood,1.35,1,1.05,0,.02,0,{round:.02}),F(2,t=>{F(4,e=>i.box("#d2a46d",d.wood,1.42,.2,.05,0,.04+e*.25,t?.54:-.54,{round:.015})),F(2,e=>i.box("#c1935e",d.wood,.15,1.05,.05,e?.62:-.62,0,t?.58:-.58,{round:.015}))}),i.box("#d2a46d",d.wood,1.42,.06,1.14,0,1.02,0,{round:.015}),i.cut("#ffffff",d.plain,[[-.2,-.16],[.2,-.16],[.2,.16],[-.2,.16]],.004,0,.55,.575,{edge:0,...it})},barrel(i){i.lathe("#ffffff",d.paint,[[0,0],[.52,0],[.56,.04],[.56,.42],[.59,.46],[.56,.5],[.56,.92],[.59,.96],[.56,1],[.56,1.4],[.52,1.44],[.48,1.4],[0,1.4]],0,0,0,{around:36,...it}),i.rod(Nt,d.steel,.07,.07,.06,.25,1.4,.1)},bottle(i){i.lathe("#ffffff",d.glass,[[0,0],[.36,0],[.4,.05],[.4,.95],[.3,1.2],[.14,1.35],[.13,1.72],[.17,1.75],[.17,1.84],[.1,1.86]],0,0,0,{around:32,...it}),i.rod("#c69a68",d.wood,.11,.13,.2,0,1.78,0),i.rod(pe,d.plain,.405,.405,.45,0,.3,0,{open:!0,around:32}),i.rod(Et,d.plain,.408,.408,.03,0,.62,0,{open:!0,around:32})},jar(i){i.lathe("#ffffff",d.glass,[[0,0],[.5,0],[.56,.08],[.56,.8],[.44,.95],[.44,1.02]],0,0,0,it),i.lathe("#d9c9a6",d.cloth,[[.5,0],[.52,.12],[.44,.2],[0,.22]],0,.98,0),i.lathe("#d9c9a6",d.cloth,[[.48,.05],[.66,-.1],[.67,-.09],[.48,.08]],0,.98,0),i.ring(ae,d.cloth,.5,.025,0,1.03,0,{r:[lt/2,0,0]})},cup(i){i.lathe("#f4ecda",d.gloss,[[0,.06],[.4,.06],[.42,.12],[.62,.2],[.95,.24],[.95,.19],[.6,.12],[.4,0],[0,0]],0,0,0,{around:40}),i.lathe("#ffffff",d.gloss,[[0,.2],[.3,.2],[.44,.34],[.56,.66],[.58,1.06],[.55,1.08],[.52,1.04],[.5,.66],[.38,.36]],0,0,0,{around:40,...it}),i.rod("#3a1f10",d.plain,.51,.51,.02,0,.93,0,{around:36}),i.ring("#7b4a28",d.gloss,.49,.018,0,.955,0,{r:[lt/2,0,0],around:36}),i.ring("#ffffff",d.gloss,.22,.055,.62,.7,0,it),F(2,t=>i.wire("#fbf7ee",d.rough,[[-.1+t*.2,1.15,0],[.02+t*.2,1.42,.05],[-.14+t*.2,1.7,0],[0+t*.2,2,0]],.022,{around:5}))},bowl(i){i.lathe("#ffffff",d.gloss,[[0,0],[.35,0],[.38,.1],[.75,.32],[.95,.68],[.9,.7],[.7,.38],[.3,.16]],0,0,0,{around:40,...it}),i.rod("#d58a3a",d.gloss,.8,.84,.05,0,.5,0,{around:36}),F(9,t=>i.lump(["#d8542f","#7f9c4c","#e8c26a"][t%3],d.plain,.1,Math.cos(t*2.4)*.18*Math.sqrt(t),.56,Math.sin(t*2.4)*.18*Math.sqrt(t),{seed:t,fine:1})),i.wire(Nt,d.steel,[[.35,.56,.1],[.75,.85,-.1],[1.25,1.1,-.32]],.035),F(2,t=>i.wire("#fbf7ee",d.rough,[[-.2+t*.35,.8,0],[-.05+t*.35,1.1,.05],[-.22+t*.35,1.4,0],[-.1+t*.35,1.7,0]],.022,{around:5}))},bread(i){i.box(Bt,d.wood,2.1,.12,1.15),i.lump("#c07c3a",d.rough,.62,-.12,.42,0,{s:[1.35,.68,.85],bumps:.06,fine:3,shade:.35}),F(4,t=>i.lump("#eccb93",d.rough,.2,-.62+t*.32,.8-Math.abs(t-1.5)*.05,0,{s:[.35,.22,1.5],r:[0,.5,0]})),F(2,t=>i.lump("#e6c48e",d.rough,.42,.78+t*.12,.17+t*.07,.12,{s:[1,.12,.85],r:[0,0,-.12],bumps:.05}))},book(i){F(2,t=>{i.box("#ffffff",d.cloth,1.35,.06,.98,t*.08,0+t*.36,t*.05,{r:[0,t*.18,0],tint:t?1:0}),i.box("#f1e7d0",d.plain,1.28,.22,.9,t*.08+.02,.06+t*.36,t*.05,{r:[0,t*.18,0],round:.01}),i.box("#ffffff",d.cloth,1.35,.06,.98,t*.08,.28+t*.36,t*.05,{r:[0,t*.18,0],tint:t}),i.box("#ffffff",d.cloth,.06,.34,.98,t*.08-.66*Math.cos(t*.18),0+t*.36,t*.05+.66*Math.sin(t*.18),{r:[0,t*.18,0],tint:t})}),i.wire(ae,d.cloth,[[.4,.66,.5],[.45,.4,.6],[.4,.2,.75]],.025,{around:4})},boots(i){F(2,t=>{let e=t?.42:-.42,n=t?.12:-.05;i.lathe("#7a4a2c",d.gloss,[[.26,.1],[.27,.5],[.24,.75],[.31,1.35],[.34,1.38],[.31,1.4],[.27,1.36],[.22,.8]],e,0,n,{}),i.lump("#7a4a2c",d.gloss,.32,e,.27,n+.36,{s:[.88,.72,1.35],bumps:.05,fine:3}),i.box("#33251c",d.rough,.56,.12,1.2,e,0,n+.22,{round:.055}),F(4,s=>i.wire("#e0c896",d.cloth,[[e-.13,.52+s*.13,n+.3-s*.03],[e,.56+s*.13,n+.34-s*.03],[e+.13,.52+s*.13,n+.3-s*.03]],.02,{steps:4,around:4}))})},glove(i){F(2,t=>{let e=t?.5:-.35,n=t?.2:.12,s=t?.4:-.25;i.box("#ffffff",d.cloth,.6,.24,.62,e,n,0,{round:.11,r:[0,s,0],...it}),F(4,r=>i.wire("#ffffff",d.cloth,[[e-.22+r*.15,n+.12,.25],[e-.24+r*.16,n+.12,.55],[e-.27+r*.18,n+.1,.78+(r===1||r===2?.08:0)]],.085,{steps:6,...it})),i.wire("#ffffff",d.cloth,[[e+(t?-.25:.25),n+.12,0],[e+(t?-.45:.45),n+.12,.25]],.09,{steps:5,...it}),i.rod(pe,d.cloth,.3,.27,.3,e,n+.12,-.56,{r:[lt/2,0,0],s:[1,1,.45]})})},helmet(i){i.lathe("#ffffff",d.gloss,[[.82,0],[.8,.05],[.72,.1],[.68,.35],[.5,.66],[.25,.8],[0,.84]],0,.1,0,{around:40,s:[1,1,1.15],...it}),i.box("#ffffff",d.gloss,.16,.08,1.15,0,.86,0,{round:.035,...it}),i.cut("#ffffff",d.gloss,[[-.6,0],[.6,0],[.45,.4],[0,.55],[-.45,.4]],.04,0,.1,.62,{r:[lt/2-.1,0,0],...it}),i.rod("#ffe9b0",d.glow,.13,.15,.14,0,.58,.74,{r:[lt/2-.3,0,0]})},lamp(i){i.lathe(qt,d.brass,[[0,0],[.5,0],[.52,.06],[.42,.14],[.42,.36],[.2,.44],[.2,.52]],0,0,0),i.lathe("#fff0c8",d.glass,[[.22,.5],[.4,.75],[.4,.95],[.2,1.3],[.18,1.5]],0,0,0,{}),i.lump("#ffb347",d.glow,.12,0,.82,0,{s:[.8,1.9,.8],bumps:.05}),i.lathe(qt,d.brass,[[.26,1.48],[.3,1.52],[.16,1.68],[0,1.7]],0,0,0),F(2,t=>i.wire(qt,d.brass,[[t?.42:-.42,.3,0],[t?.56:-.56,.9,0],[t?.25:-.25,1.55,0]],.025)),i.ring(qt,d.brass,.25,.025,0,1.85,0)},letter(i){F(4,t=>{i.box(["#f5ecd8","#e9dcc0","#f7f1e3","#dfe4e2"][t],d.plain,1.4,.05,.92,(t-1.5)*.07,t*.055,t%2*.06,{r:[0,(t-1.5)*.16,0],round:.012})}),i.box(ae,d.plain,.2,.012,.24,.45,.218,-.12,{r:[0,.24,0],round:.004}),F(3,t=>i.box(Et,d.plain,.5-t*.1,.008,.025,-.05,.219,.06+t*.1,{r:[0,.24,0],round:.003}))},rope(i){F(4,t=>{let e=[];F(40,(n,s,r)=>e.push([Math.cos(r)*(.72-t*.03),.12+t*.19,Math.sin(r)*(.72-t*.03)])),i.wire("#c9a46a",d.cloth,e,.11,{steps:60})}),i.wire("#c9a46a",d.cloth,[[.6,.7,.3],[1,.6,.7],[1.05,.12,1],[1.5,.1,.9]],.1,{steps:20})},tyre(i){i.ring("#2b2928",d.rough,.62,.27,0,.27,0,{r:[lt/2,0,0],around:48}),F(30,(t,e,n)=>i.box("#232120",d.rough,.1,.36,.12,Math.cos(n)*.86,.09,Math.sin(n)*.86,{r:[0,-n,0],round:.02})),i.ring("#2b2928",d.rough,.62,.27,.42,.82,-.15,{r:[lt/2-.28,.25,0],around:48})},engine(i){i.box("#ffffff",d.paint,1.5,.7,.8,0,.18,0,{round:.06,...it}),F(4,t=>{i.rod("#9a9da1",d.steel,.15,.15,.36,-.54+t*.36,.86,0),F(3,e=>i.rod("#777a7e",d.iron,.19,.19,.03,-.54+t*.36,.9+e*.1,0)),i.wire(qt,d.brass,[[-.54+t*.36,1.2,0],[-.5+t*.33,1.42,.2],[-.2+t*.1,1.2,.46]],.024)}),i.ring("#4a4643",d.iron,.34,.07,-.86,.52,0,{r:[0,lt/2,0]}),i.rod(Nt,d.steel,.1,.1,.4,-.95,.52,0,{r:[0,0,-lt/2]}),i.box("#4a4643",d.iron,1.7,.18,.9,0,0,0),i.wire("#7c5a48",d.iron,[[.5,.75,.42],[.8,.72,.6],[1.05,.4,.55],[1.3,.35,.5]],.07)},bolt(i){let t=[];F(6,(n,s,r)=>t.push([Math.cos(r),Math.sin(r)]));let e=(n,s,r,a,o)=>i.cut("#a9adb1",d.steel,t.map(([l,c])=>[l*a,c*a]),a*.8,n,s,r,o);e(-.45,.16,.3,.36,{r:[lt/2,0,0]}),e(.75,.16,-.35,.36,{r:[lt/2,0,.3]}),e(.35,.42,.35,.36,{r:[.35,1.25,0]}),i.rod("#a9adb1",d.steel,.17,.17,1.1,.3,.42,.35,{r:[0,0,1.45]}),F(9,n=>i.ring("#8d9195",d.steel,.165,.025,.1-n*.1,.44+n*.012,.35,{r:[0,lt/2,0],around:16})),e(-.5,.42,-.35,.3,{r:[lt/2-.3,0,0]})},ingot(i){F(6,t=>{let[e,n]=t<3?[0,t]:t<5?[1,t-3]:[2,0];i.cut("#ffffff",d.brass,[[-.24,0],[.24,0],[.17,.26],[-.17,.26]],1.25,(n-(2-e)/2)*.54,e*.3,0,{edge:.025,...it})})},pile(i){i.lump("#ffffff",d.rough,.85,0,.05,0,{s:[1.15,.72,1],flat:!0,seed:3,fine:3,bumps:.35,...it}),F(16,t=>{let e=t*2.4,n=.75+t%4*.14;i.lump("#ffffff",d.rough,.12+t%3*.06,Math.cos(e)*n,.08,Math.sin(e)*n*.9,{flat:!0,fine:1,seed:t,bumps:.5,...it})})},bricks(i){F(4,t=>F(4,e=>e+t<6&&i.box(["#b5573d","#a94e37","#c0654a"][(e+t)%3],d.brick,.62,.24,.6,-.98+e*.65+t%2*.3,t*.26,0,{round:.025}))),i.box("#b5573d",d.brick,.62,.24,.6,1.25,0,.55,{r:[0,.7,0],round:.025}),i.cut(Nt,d.steel,[[0,0],[.24,.12],[.6,0],[.24,-.12]],.02,-.7,1.09,.2,{r:[-lt/2,0,.4],edge:.005}),i.rod(Bt,d.wood,.05,.05,.36,-.72,1.16,.2,{r:[0,0,1.3]})},clock(i){i.rod("#ffffff",d.gloss,.75,.75,.36,0,.95,-.18,{r:[lt/2,0,0],around:44,...it}),i.rod("#f7f0df",d.plain,.64,.64,.03,0,.95,.17,{r:[lt/2,0,0],around:44}),i.ring(qt,d.brass,.68,.05,0,.95,.18,{around:44}),F(12,(t,e,n)=>i.box(Et,d.plain,.03,.11,.015,Math.sin(n)*.53,.95+Math.cos(n)*.53-.055,.21,{round:.004})),i.box(Et,d.paint,.05,.36,.02,0,.95,.22,{r:[0,0,.95],round:.008}),i.box(Et,d.paint,.035,.5,.02,0,.95,.235,{r:[0,0,-.35],round:.008}),F(2,t=>{i.rod(qt,d.brass,.05,.04,.35,t?.42:-.42,.02,0,{r:[0,0,t?.35:-.35]}),i.lathe(qt,d.brass,[[.26,0],[.24,.12],[.12,.22],[0,.24]],t?.42:-.42,1.62,0,{r:[0,0,t?-.5:.5]})})},radio(i){i.box("#ffffff",d.gloss,1.8,1.1,.7,0,.06,0,{round:.16,...it}),i.rod("#c9b68e",d.cloth,.4,.4,.04,-.42,.62,.34,{r:[lt/2,0,0],around:32}),i.box("#ffe7b2",d.glow,.66,.22,.04,.4,.82,.34),F(3,t=>i.rod(pe,d.gloss,.08,.08,.1,.18+t*.24,.42,.33,{r:[lt/2,0,0]})),i.rod(Nt,d.steel,.02,.012,1.4,.75,1.1,-.1,{r:[0,0,-.35]}),F(2,t=>i.rod(Et,d.rough,.08,.08,.08,t?.6:-.6,0,0))},map(i){F(4,t=>i.box(t%2?"#e9dfc3":"#f2e9d2",d.plain,.55,.02,1.4,-.8+t*.53,.05,0,{r:[0,0,t%2?.17:-.17],round:.006})),i.wire(Za,d.plain,[[-.95,.12,-.3],[-.4,.13,.1],[.1,.13,-.15],[.7,.13,.35]],.016,{around:4}),F(3,t=>i.ball(ae,d.gloss,.07,-.6+t*.6,.18,.25-t%2*.5,{fine:8})),i.lathe(qt,d.brass,[[0,0],[.3,0],[.33,.04],[.33,.14],[.28,.14]],.75,.12,-.3),i.cut(ae,d.paint,[[-.04,0],[0,.24],[.04,0]],.01,.75,.25,-.3,{r:[-lt/2,0,.5],edge:0})},coat(i){i.lathe("#ffffff",d.cloth,[[.66,.35],[.6,.9],[.5,1.4],[.46,1.75],[.3,1.95],[.16,2.02],[.12,1.98]],0,0,0,{s:[1,1,.5],...it}),F(2,t=>i.wire("#ffffff",d.cloth,[[t?.38:-.38,1.8,0],[t?.68:-.68,1.35,.05],[t?.8:-.8,.85,.1]],.14,it)),i.wire("#ffffff",d.plain,[[0,1.95,.16],[0,1.2,.26],[0,.4,.34]],.012,{around:4,shade:.5}),F(4,t=>i.ball(qt,d.brass,.045,.08,.75+t*.3,.33-t*.045,{fine:8})),i.wire(Bt,d.wood,[[-.5,1.78,-.02],[0,2.06,-.02],[.5,1.78,-.02]],.04),i.wire(Nt,d.steel,[[0,2.04,0],[0,2.22,0],[.12,2.32,0],[0,2.42,0],[-.1,2.34,0]],.02),i.rod(Jt,d.wood,.05,.05,2.4,0,0,-.32),i.rod(Jt,d.wood,.45,.4,.08,0,0,-.32),i.box(Jt,d.wood,.05,.06,.4,0,2.36,-.18)},fish(i){i.lump("#8fa7ad",d.gloss,.42,-.1,.36,0,{s:[1.9,.62,.42],bumps:.02,fine:3}),i.cut("#7c959c",d.gloss,[[0,0],[.45,.36],[.36,0],[.45,-.36]],.05,.62,.36,0),i.cut("#7c959c",d.gloss,[[-.3,0],[.2,0],[.1,.22],[-.1,.2]],.03,-.05,.58,0),i.ball(Et,d.gloss,.05,-.68,.42,.13,{fine:8}),i.lump("#a9bcc0",d.gloss,.4,.15,.18,.5,{s:[1.9,.42,.62],bumps:.02,r:[0,.3,0],fine:3}),i.cut("#7c959c",d.gloss,[[0,0],[.4,.3],[.3,0],[.4,-.3]],.05,.82,.18,.3,{r:[lt/2,0,.3]}),i.box("#e8e2d2",d.plain,2.3,.05,1.5,.05,0,.2,{r:[0,.15,0],round:.015})},cow(i){i.lump("#f3ead9",d.fur,.6,0,1.12,0,{s:[1.45,.82,.72],bumps:.05,fine:3,shade:.2}),[[.35,1.32,.26,.3],[-.45,1.05,.33,.26],[-.1,1.45,-.18,.28],[.3,1.05,-.33,.25]].forEach(([t,e,n,s],r)=>i.lump("#6a4128",d.fur,s,t,e,n,{s:[1.1,.8,.6],seed:r})),F(4,t=>{let[e,n]=[t%2?.55:-.55,t<2?.24:-.24];i.rod("#f3ead9",d.fur,.09,.13,.85,e,.05,n,{around:10}),i.rod(Jt,d.plain,.1,.1,.12,e,0,n,{around:10})}),i.lump("#6a4128",d.fur,.27,.98,1.5,0,{s:[1.05,.95,.85],bumps:.05}),i.lump("#e6b8a0",d.plain,.18,1.2,1.4,0,{s:[.9,.8,1.1],bumps:.03}),i.lump("#f3ead9",d.fur,.25,.78,1.36,0,{s:[1.1,1,.8]}),F(2,t=>{i.lump("#6a4128",d.fur,.12,.88,1.62,t?.3:-.3,{s:[.6,.5,1.4]}),i.wire("#e9ddc4",d.gloss,[[.94,1.7,t?.14:-.14],[.96,1.85,t?.24:-.24],[1.02,1.95,t?.22:-.22]],.03),i.ball(Et,d.gloss,.035,1.14,1.56,t?.17:-.17,{fine:7})}),i.wire("#6a4128",d.fur,[[-.85,1.35,0],[-1.02,.95,0],[-.98,.6,.03]],.03),i.lump("#e6b8a0",d.plain,.18,-.35,.72,0,{})},sheep(i){F(34,t=>{let e=t*2.4,n=1-(2*t+1)/34,s=Math.sqrt(1-n*n);i.lump("#f0e8d8",d.fur,.23,Math.cos(e)*s*.62,.86+n*.36,Math.sin(e)*s*.4,{fine:1,seed:t,bumps:.3,shade:.15})}),i.lump("#4a3a30",d.fur,.2,.78,1.06,0,{s:[1.15,1,.75],bumps:.05}),F(4,t=>i.rod("#4a3a30",d.plain,.06,.07,.5,t%2?.35:-.35,0,t<2?.2:-.2,{around:8})),F(2,t=>i.lump("#4a3a30",d.fur,.09,.68,1.12,t?.2:-.2,{s:[.7,.5,1.4]}))},dog(i){i.lump("#8a5a34",d.fur,.4,0,.78,0,{s:[1.45,.72,.68],bumps:.05,fine:3,shade:.2}),i.lump("#f0e4cf",d.fur,.27,.42,.78,0,{s:[.8,1,.9]}),i.lump("#8a5a34",d.fur,.25,.68,1.22,0,{bumps:.04}),i.lump("#f0e4cf",d.fur,.13,.9,1.14,0,{s:[1.3,.8,.9]}),i.ball(Et,d.gloss,.05,1.05,1.18,0,{fine:8}),F(2,t=>{i.lump("#5a3620",d.fur,.14,.62,1.26,t?.22:-.22,{s:[.7,1.25,.4]}),i.ball(Et,d.gloss,.03,.87,1.29,t?.11:-.11,{fine:7})}),F(4,t=>i.rod(t<2?"#8a5a34":"#f0e4cf",d.fur,.07,.09,.62,t%2?.4:-.42,0,t<2?.15:-.15,{around:9})),i.wire("#8a5a34",d.fur,[[-.52,.9,0],[-.8,1.1,0],[-.86,1.45,0]],.06),i.ring(ae,d.cloth,.2,.03,.56,1.02,0,{r:[lt/2,-.5,0]})},pig(i){i.lump("#e2a48c",d.fur,.55,0,.78,0,{s:[1.4,.85,.82],bumps:.04,fine:3,shade:.2}),i.lump("#e2a48c",d.fur,.34,.75,.88,0,{bumps:.03}),i.rod("#d58c76",d.plain,.15,.13,.16,1.02,.84,0,{r:[0,0,-lt/2]}),F(2,t=>{i.ball("#7a4236",d.plain,.03,1.18,.84,t?.06:-.06,{fine:6}),i.ball(Et,d.gloss,.035,.98,1,t?.17:-.17,{fine:7}),i.cut("#d58c76",d.fur,[[-.11,0],[.11,0],[.04,.24]],.03,.7,1.14,t?.2:-.2,{r:[0,0,-.5]})}),F(4,t=>i.rod("#d58c76",d.fur,.09,.12,.42,t%2?.45:-.45,0,t<2?.24:-.24,{around:9})),i.wire("#d58c76",d.fur,[[-.74,.9,0],[-.88,1,.07],[-.86,.88,.02],[-.98,.95,-.03]],.028),F(22,t=>i.rod("#f3dccb",d.fur,.006,.012,.1,-.6+t*.052,1.17+.07*Math.sin(t/22*lt),0,{r:[.1*Math.sin(t*9),0,.5],around:4}))},hen(i){i.lump("#b5643a",d.fur,.46,0,.72,0,{s:[1.2,.95,.8],bumps:.08,fine:3}),i.lump("#b5643a",d.fur,.23,.42,1.12,0,{s:[.85,1.4,.85],bumps:.05}),i.cut("#5d3422",d.fur,[[0,0],[-.5,.5],[-.62,.3],[-.5,0]],.18,-.35,.72,0,{edge:.05}),F(3,t=>i.ball(ae,d.plain,.075,.36+t*.08,1.45-t*.03,0,{fine:8})),i.rod("#e3a43c",d.plain,.06,.005,.18,.6,1.18,0,{r:[0,0,-lt/2],around:8}),F(2,t=>(i.ball(Et,d.gloss,.03,.54,1.25,t?.13:-.13,{fine:7}),i.rod("#e3a43c",d.plain,.03,.03,.36,.04,0,t?.14:-.14,{around:6}))),F(3,t=>i.lump("#f2e4cb",d.plain,.17,.75+t%2*.3,.15,.4+t*.22-.2,{s:[1,1.15,1],bumps:.01,r:[.5,0,.6*t]}))},hive(i){F(7,t=>{let e=.72*Math.sqrt(1-(t/7.6)**2);i.ring("#d6a64e",d.cloth,e,.13,0,.32+t*.2,0,{r:[lt/2,0,0],around:32})}),i.ball("#d6a64e",d.cloth,.3,0,1.52,0,{}),i.box(Bt,d.wood,1.9,.12,1.6,0,.08,0),F(4,t=>i.box(Jt,d.wood,.12,.12,.12,t%2?.8:-.8,0,t<2?.65:-.65)),i.rod("#3b2a1c",d.rough,.15,.15,.1,0,.44,.78,{r:[lt/2,0,0]}),F(6,t=>i.lump("#3b2a1c",d.plain,.05,Math.cos(t*2.1)*(.7+t*.09),1+Math.sin(t*1.7)*.5,.85+t%3*.12,{s:[1.5,1,1],fine:1}))},drop(i){i.lump("#8cc0cf",d.gloss,.9,0,0,0,{s:[1.5,.08,1.15],bumps:.12,fine:3}),i.lathe("#9ccbd6",d.glass,[[0,0],[.3,.06],[.46,.28],[.46,.52],[.32,.82],[.14,1.15],[0,1.42]],0,.45,0,{around:32}),F(2,t=>i.ring("#d6ecee",d.gloss,.5+t*.32,.018,0,.09,0,{r:[lt/2,0,0],around:40}))},pane(i){i.box("#b9d4d2",d.glass,1.6,1.7,.07,0,.12,0,{round:.02,r:[-.12,0,0]}),i.box("#b9d4d2",d.glass,1.6,1.7,.07,.15,.12,-.2,{round:.02,r:[-.12,0,0]}),F(2,t=>i.box(Bt,d.wood,.16,.14,.9,t?.6:-.5,0,-.1)),i.lump("#e0c79a",d.rough,.5,1.15,0,.45,{s:[1.1,.5,.9]})},paper(i){F(9,t=>i.box(t%3?"#f6efdf":"#eee4cd",d.plain,1.25,.075,1.6,Math.sin(t*7)*.03,t*.08,Math.cos(t*5)*.03,{r:[0,Math.sin(t*3)*.05,0],round:.01})),i.box("#f9f3e6",d.plain,1.25,.012,1.6,.25,.73,.1,{r:[0,.35,.02],round:.004})},coil(i){i.rod(Bt,d.wood,.78,.78,.1,0,0,0,{around:32}),i.rod(Bt,d.wood,.78,.78,.1,0,1.12,0,{around:32}),i.rod(Jt,d.wood,.3,.3,1.1,0,.05,0),F(11,t=>i.ring("#ffffff",d.brass,.52,.055,0,.17+t*.09,0,{r:[lt/2,0,0],around:32,...it})),i.wire("#ffffff",d.brass,[[.5,.6,.2],[.95,.5,.5],[1.2,.07,.7],[1.6,.05,.6]],.045,it)},gear(i){let t=(e,n)=>{let s=[];return F(e,(r,a,o)=>{let l=lt/e;[[n,-.55],[n*1.16,-.32],[n*1.16,.32],[n,.55]].forEach(([c,h])=>s.push([Math.cos(o+h*l)*c,Math.sin(o+h*l)*c]))}),s};i.cut(qt,d.brass,t(16,.72),.2,-.3,.9,0),i.rod("#6b6e73",d.iron,.2,.2,.36,-.3,.9,-.18,{r:[lt/2,0,0]}),i.cut(Nt,d.steel,t(9,.4),.2,.86,.62,0,{r:[0,0,.2]}),i.rod(Jt,d.iron,.12,.12,.36,.86,.62,-.18,{r:[lt/2,0,0]}),i.box("#6b5d52",d.iron,2.2,.12,.6,.15,0,0),F(2,e=>i.box("#6b5d52",d.iron,.14,e?.62:.9,.12,e?.86:-.3,0,-.22))},bed(i){i.box("#ffffff",d.cloth,1.2,.34,2,0,.38,0,{round:.12,...it}),i.box("#f7f1e2",d.cloth,.95,.2,.45,0,.7,-.68,{round:.09}),i.box("#f7f1e2",d.cloth,1.24,.08,.25,0,.68,-.25,{round:.035}),i.box(Bt,d.wood,1.34,1.15,.1,0,0,-1.05),i.box(Bt,d.wood,1.34,.7,.1,0,0,1.05),i.box(Bt,d.wood,1.3,.12,2,0,.26,0)},net(i){F(9,t=>{i.wire("#c5b08a",d.cloth,[[-1+t*.25,.05,-.8],[-1+t*.25,.32+Math.sin(t)*.12,0],[-1+t*.25,.05,.8]],.018,{steps:8,around:4}),t<8&&i.wire("#c5b08a",d.cloth,[[-1.05,.05,-.8+t*.22],[0,.34-Math.abs(t-3.5)*.06,-.8+t*.22],[1.05,.05,-.8+t*.22]],.018,{steps:8,around:4})}),F(5,t=>i.ball(t%2?ae:"#e8a41c",d.gloss,.14,-1+t*.5,.15,.85,{fine:12}))},pump(i){i.rod("#ffffff",d.paint,.22,.2,1.4,0,.1,0,it),i.rod("#ffffff",d.paint,.42,.36,.14,0,0,0,it),i.lathe("#ffffff",d.paint,[[.24,0],[.26,.08],[.12,.2],[0,.24]],0,1.5,0,it),i.wire("#ffffff",d.paint,[[.1,1.15,0],[.55,1.18,0],[.68,.95,0]],.08,it),i.wire("#ffffff",d.paint,[[0,1.6,0],[-.4,1.7,0],[-.95,1.2,0],[-1.05,.9,0]],.05,it),i.lathe("#c69a68",d.wood,[[0,0],[.32,0],[.4,.5],[.36,.5],[.3,.1]],.75,0,0),i.rod("#8cc0cf",d.gloss,.36,.36,.02,.75,.4,0),i.rod("#b5dbe0",d.glass,.03,.045,.55,.69,.4,0,{around:8})},board(i){i.box("#2f4a41",d.plain,2.2,1.3,.06,0,.75,0,{round:.02}),F(2,t=>i.box(Bt,d.wood,2.36,.1,.12,0,t?2.03:.67,0)),F(2,t=>(i.box(Bt,d.wood,.1,1.46,.12,t?1.13:-1.13,.67,0),i.box(Bt,d.wood,.1,2.3,.1,t?.85:-.85,0,-.25,{r:[.12,0,0]}))),i.wire("#f3ecdc",d.rough,[[-.8,1.2,.045],[-.5,1.7,.045],[-.2,1.2,.045]],.018,{around:4}),i.wire("#f3ecdc",d.rough,[[-.65,1.42,.045],[-.5,1.42,.045],[-.35,1.42,.045]],.016,{around:4}),i.ring("#f3ecdc",d.rough,.2,.018,.35,1.45,.045),F(2,t=>i.box("#f3ecdc",d.rough,.3,.03,.01,.78,1.4+t*.14,.045,{round:.003}))},glasses(i){F(2,t=>{let e=t?.55:-.55;i.ring(qt,d.brass,.4,.035,e,.5,.3,{around:36,r:[-.2,0,0]}),i.rod("#d4e6e6",d.glass,.39,.39,.025,e,.49,.29,{r:[lt/2-.2,0,0],around:36}),i.wire(qt,d.brass,[[t?.95:-.95,.52,.28],[t?.92:-.92,.5,-.6],[t?.9:-.9,.12,-1]],.026)}),i.wire(qt,d.brass,[[-.17,.58,.29],[0,.66,.3],[.17,.58,.29]],.03)},spool(i){i.rod(Bt,d.wood,.5,.42,.18,0,0,0),i.rod(Bt,d.wood,.42,.5,.18,0,1.16,0),F(13,t=>i.ring("#ffffff",d.cloth,.36,.05,0,.23+t*.075,0,{r:[lt/2+.05,0,0],...it})),i.wire("#ffffff",d.cloth,[[.38,.8,.1],[.8,.75,.5],[.9,.06,.7],[1.3,.05,.4],[.9,.5,.2]],.026,{steps:40,around:5,...it}),i.rod(Nt,d.steel,.005,.03,1.5,.5,.05,.2,{r:[.2,0,-.75],around:8})},broom(i){i.rod(Bt,d.wood,.05,.05,2.1,0,.7,0,{r:[0,0,-.14]}),F(26,t=>{let e=t*2.4,n=Math.sqrt(t/26)*.16;i.wire("#c79c47",d.plain,[[Math.cos(e)*n,.85,Math.sin(e)*n],[Math.cos(e)*n*1.8-.05,.4,Math.sin(e)*n*1.4],[Math.cos(e)*n*3-.08,0,Math.sin(e)*n*2]],.03,{steps:5,around:4})}),i.ring(ae,d.cloth,.17,.04,.01,.76,0,{r:[lt/2,0,0]})},bell(i){i.lathe(qt,d.brass,[[.78,0],[.76,.08],[.6,.3],[.5,.75],[.42,1.05],[.22,1.2],[0,1.22]],0,.16,0,{around:40}),i.ball("#6b4d28",d.iron,.16,0,.16,0,{}),i.ring(qt,d.brass,.14,.05,0,1.5,0)},fiddle(i){let t=[[0,.02],[.3,.04],[.46,.22],[.44,.46],[.27,.62],[.26,.78],[.36,.94],[.34,1.14],[.18,1.24],[0,1.25]],e=new Array(...t,...t.slice(1,-1).reverse().map(([n,s])=>[-n,s]));i.cut("#9a4a22",d.gloss,e,.2,-.3,.3,.1,{r:[-.35,0,.35],edge:.05}),i.cut("#c2702f",d.gloss,e.map(([n,s])=>[n*.97,s*.97+.02]),.02,-.3,.34,.24,{r:[-.35,0,.35],edge:.02}),i.box(Et,d.gloss,.12,1.4,.05,-.52,.88,.2,{r:[-.35,0,.35]}),i.lathe("#9a4a22",d.gloss,[[.05,0],[.09,.1],[0,.2]],-.98,2.1,-.25,{}),F(4,n=>i.wire("#e9dfc8",d.steel,[[-.38+n*.03,.62+n*.01,.3],[-.9+n*.025,2+n*.01,-.13]],.006,{steps:2,around:3})),i.wire(Jt,d.wood,[[.9,.05,.6],[.5,1,.3],[.2,1.9,0]],.025),i.box("#8f7a62",d.wood,.9,.35,.6,-.1,0,0,{})},cheese(i){i.cut("#e3b045",d.plain,[[0,0],[1.4,.45],[1.5,0],[1.4,-.45]],.62,-.6,.35,0,{r:[lt/2,0,0],edge:.04}),F(6,t=>i.ball("#c68f2d",d.plain,.09,-.1+t*.17,.2+t%3*.16,.2+t*.05,{fine:9})),i.box(Bt,d.wood,2.1,.08,1.4,.1,-.02,0)},chair(i){i.lathe("#2a2726",d.gloss,[[0,0],[.12,0],[.09,.25],[.07,.95],[0,.95]],0,.2,0),F(5,(t,e,n)=>{i.wire("#2a2726",d.iron,[[0,.32,0],[Math.cos(n)*.35,.26,Math.sin(n)*.35],[Math.cos(n)*.72,.16,Math.sin(n)*.72]],.055,{steps:6}),i.ball("#1f1d1c",d.gloss,.085,Math.cos(n)*.72,.085,Math.sin(n)*.72,{fine:12})}),i.box("#5a2f22",d.gloss,1.2,.2,1.1,0,1.12,.05,{round:.09}),i.box(Jt,d.wood,1.1,.08,1,0,1.06,.05),i.box("#5a2f22",d.gloss,1.15,1.5,.2,0,1.42,-.52,{round:.09,r:[-.13,0,0]}),F(9,t=>i.ball("#3a1c14",d.gloss,.03,-.36+t%3*.36,1.8+Math.floor(t/3)*.34,-.45-Math.floor(t/3)*.045,{fine:7})),F(2,t=>{let e=t?.68:-.68;i.wire(Jt,d.wood,[[e,1.2,.4],[e,1.62,.44],[e,1.68,0],[e,1.66,-.45]],.06)})},ladder(i){F(2,t=>i.box(Bt,d.wood,.1,2.9,.12,t?.4:-.4,0,0,{r:[-.16,0,0]})),F(7,t=>i.rod(Bt,d.wood,.04,.04,.8,.4,.35+t*.38,-.05-t*.06,{r:[0,0,lt/2],around:8}))},anchor(i){i.rod("#4a4e54",d.iron,.09,.07,1.7,0,.25,0),i.wire("#4a4e54",d.iron,[[-.85,.75,0],[-.6,.35,0],[0,.12,0],[.6,.35,0],[.85,.75,0]],.09),i.ring("#4a4e54",d.iron,.18,.05,0,2.08,0),i.rod("#4a4e54",d.iron,.06,.06,1,.5,1.65,0,{r:[0,0,lt/2]}),F(2,t=>i.cut("#4a4e54",d.iron,[[-.16,0],[.16,0],[0,.3]],.08,t?.85:-.85,.66,0,{r:[0,0,t?-.5:.5]})),F(6,t=>i.ring("#6a6e74",d.iron,.12,.035,.15+t*.2,2.05-t*t*.055,.02,{r:[t%2?lt/2:0,0,-.5],s:[1.4,1,1],around:14}))},pot(i){i.lathe("#ffffff",d.gloss,[[0,0],[.6,0],[.7,.1],[.72,.8],[.76,.84],[.7,.86],[.66,.8],[.64,.12]],0,0,0,{around:36,...it}),i.lathe("#ffffff",d.gloss,[[.74,0],[.5,.14],[.1,.2],[0,.2]],.05,.88,0,{r:[0,0,.06],...it}),i.ball(Jt,d.wood,.1,.04,1.14,0,{}),F(2,t=>i.ring("#ffffff",d.gloss,.14,.045,t?.82:-.82,.62,0,{r:[lt/2,0,0],...it})),F(2,t=>i.wire("#fbf7ee",d.rough,[[.3+t*.2,1.1,.1],[.45+t*.2,1.4,.1],[.3+t*.2,1.7,.1]],.024,{around:5}))},rain(i){[[0,0,0,.62],[.62,-.1,.05,.44],[-.62,-.08,0,.48],[.25,.3,-.1,.45],[-.3,.24,.1,.42]].forEach(([t,e,n,s],r)=>i.lump("#f1ece1",d.rough,s,t,2.3+e,n,{seed:r,bumps:.1,fine:3,s:[1,.82,.9],shade:.3})),F(16,t=>i.lump("#86b7c6",d.gloss,.055,-.85+t*.618%1*1.75,.2+t*.37%1*1.45,-.25+t*.77%1*.6,{s:[.7,2.2,.7],fine:1,bumps:0})),i.lump("#8cc0cf",d.gloss,.8,0,0,0,{s:[1.4,.05,.9],bumps:.15,fine:3})},sunny(i){i.ball("#ffc94a",d.glow,.62,0,1.5,0,{fine:28}),F(12,(t,e,n)=>i.lump("#f2b23a",d.paint,.1,Math.cos(n)*.98,1.5+Math.sin(n)*.98,0,{s:[2,.6,.6],r:[0,0,n],bumps:0})),i.rod(Nt,d.steel,.02,.02,.85,0,0,0,{around:8}),i.rod(Jt,d.wood,.35,.3,.1,0,0,0)},stove(i){i.box("#38393b",d.iron,1.4,1.2,1,0,.2,0,{round:.06}),i.box("#ff9a3a",d.glow,.6,.4,.05,0,.52,.5,{round:.02}),F(4,t=>i.box("#262728",d.iron,.04,.44,.06,-.22+t*.15,.5,.52,{round:.01})),i.rod("#38393b",d.iron,.14,.14,1.6,.4,1.35,-.25),i.box("#4a4b4d",d.iron,1.55,.08,1.12,0,1.4,0),F(4,t=>i.rod("#262728",d.iron,.05,.07,.22,t%2?.58:-.58,0,t<2?.38:-.38)),F(3,t=>i.rod("#a5764c",d.wood,.11,.11,.9,1+(t===2?.13:t*.26),t===2?.32:.11,.4,{r:[lt/2,0,0]}))},phone(i){i.box("#ffffff",d.gloss,1.2,.5,.95,0,0,0,{round:.18,...it}),i.rod(pe,d.gloss,.34,.34,.06,0,.46,.16,{r:[.35,0,0],around:30}),F(10,(t,e,n)=>i.ball(Et,d.plain,.045,Math.cos(n)*.24,.545-Math.sin(n)*.09,.18+Math.sin(n)*.23,{fine:7})),i.wire("#ffffff",d.gloss,[[-.72,.78,-.22],[-.4,.86,-.22],[.4,.86,-.22],[.72,.78,-.22]],.1,it),F(2,t=>i.ball("#ffffff",d.gloss,.2,t?.72:-.72,.7,-.22,{s:[1,.8,1],...it})),i.wire(Et,d.rough,[[.6,.2,0],[1,.1,.3],[1.2,.08,-.2],[1.6,.06,.1]],.03)}},Jd={},wl=i=>Jd[i]??=gr(Zd[i]??(()=>{throw new Error(`Nobody made a ${i}`)}));var $d=i=>Object.fromEntries(Object.entries(i.attributes).map(([t,{array:e,itemSize:n}])=>[t,[e,n]]));function El({key:i,one:t,detail:e}){let n=t?Sl(t,e):wl(i),s={index:n.index?.array,attributes:$d(n)};return{key:i,near:s,far:Kd(s)}}function Kd({index:i,attributes:t},e=.13){let[n]=t.position,s=n.length/3,r=i??Uint32Array.from({length:s},(g,x)=>x),{tone:[a],surf:[o],normal:[l]}=t,c=new Map,h=new Uint32Array(s),u=[];for(let g=0;g<s;g++){let x=[0,1,2].map(v=>Math.round(n[g*3+v]/e)),M=[0,1,2].map(v=>Math.round(l[g*3+v]*.8)),_=`${x} ${M} ${Math.round(a[g*3]*9)} ${Math.round(a[g*3+1]*9)} ${Math.round(a[g*3+2]*9)} ${o[g*4+2]}`;c.has(_)||c.set(_,u.push(g)-1),h[g]=c.get(_)}let f=g=>[0,1,2].map(x=>Math.round(n[u[g]*3+x]/e)).join(),p=u.map((g,x)=>f(x)),m=[];for(let g=0;g<r.length;g+=3){let[x,M,_]=[h[r[g]],h[r[g+1]],h[r[g+2]]];p[x]!==p[M]&&p[M]!==p[_]&&p[x]!==p[_]&&m.push(x,M,_)}return{index:Uint16Array.from(m),attributes:Object.fromEntries(Object.entries(t).map(([g,[x,M]])=>{let _=new x.constructor(u.length*M);return u.forEach((v,y)=>_.set(x.subarray(v*M,v*M+M),y*M)),[g,[_,M]]}))}}var Qd=()=>({addColorStop(){}});globalThis.document??={createElement:()=>({width:1,height:1,getContext:()=>new Proxy({},{get:()=>Qd,set:()=>!0})})};onmessage=({data:i})=>{let t=i.crowd?{...Ja(i.crowd),key:"crowd"}:El(i),e=[t.ends,t.line,t.people,...[t.near,t.far].flatMap(n=>n?[n.index,...Object.values(n.attributes).map(([s])=>s)]:[])];postMessage(t,[...new Set(e.filter(Boolean).map(n=>n.buffer))])};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
