await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Bp=Object.defineProperty;var Gu=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Wu=(i,e)=>{for(var t in e)Bp(i,t,{get:e[t],enumerable:!0})};function p_(){Kh>=3||(location.replace(`#gently-${Kh+1}`),location.reload())}function Gf({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Kh),a=[],o=!1,c,l=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(g,_=()=>{}){return new Promise(y=>a.push({t:0,seconds:g,fn:_,done:y}))},wait:g=>d.during(g),until(g,_=1/0){return new Promise(y=>a.push({t:0,seconds:_,test:g,done:y}))},async run(g,_=1/30){for(let y=0;y<g;y+=_){m(_);for(let b=0;b<4;b++)await null}e(_)},sharpen(g=2){o=!0,r=g,f()},start(){f(),addEventListener("resize",f),addEventListener("webglcontextlost",p_,{capture:!0});for(let g of["pointerdown","pointermove","keydown","wheel"])addEventListener(g,_=>(g!=="pointermove"||_.buttons||_.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});requestAnimationFrame(p)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,t({W:d.W,H:d.H,ratio:r})}function m(g){d.time+=g,d.idle+=g;let _=a;a=[];for(let y of _){if(y.t+=g,y.test){let b=!!y.test();b||y.t>=y.seconds?y.done(b):a.push(y);continue}y.fn(y.seconds>0?yt(y.t/y.seconds):1,y.t),y.t>=y.seconds?y.done():a.push(y)}i(g,d.time)}function v(g){if(o||g>.4||(h+=g,l.push(g)<30&&(l.length<9||h<.8)))return;let _=l.sort((y,b)=>y-b)[l.length>>1];l=[],h=0,u&&_>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,o=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):_>.026&&r>s?(u={ratio:r,usual:_},r=Math.max(s,r*yt(Math.sqrt(.018/_),.5,.85)),f()):u=void 0}function p(g){let _=c===void 0?0:(g-c)/1e3;c=g,_>0&&v(_),m(Math.min(.05,_)),e(Math.min(.05,_)),requestAnimationFrame(p)}return d}var vt,yt,$e,Nt,ti,Qh,Vf,At,Kh,pi=Gu(()=>{vt=matchMedia("(prefers-reduced-motion: reduce)").matches,yt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$e=(i,e,t)=>i+(e-i)*t,Nt=i=>(i=yt(i))*i*(3-2*i),ti=i=>(i=yt(i))*i*i*(i*(i*6-15)+10),Qh=i=>1-(1-yt(i))**3,Vf=(i,e=1.5)=>1+(e+1)*(yt(i)-1)**3+e*(yt(i)-1)**2,At=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Kh=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0)});var $f={};Wu($f,{closing:()=>nu,home:()=>xi,opening:()=>tu,place:()=>Vi,skip:()=>S_});function Yf(){let i=eu;eu=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}function Vi(i){ss={...ss,...i},cc.style.transform=`translate(${ss.x}px, ${ss.y}px) rotate(${ss.turn}rad) scale(${Math.max(1e-4,ss.size/86)})`,cc.style.opacity=ss.light,cc.style.visibility=ss.light>.003?"visible":"hidden",eu&&ss.light>.97&&Yf()}async function tu(i,{to:e=xi,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){let a=()=>typeof e=="function"?e():e;await i.during(.5,o=>Vi({...xi(),light:o,turn:0,size:xi().size*$e(.86,1,ti(o))})),await i.during(t,o=>Vi({...xi(),light:1,size:xi().size*(1+Math.sin(o*Math.PI)*(vt?0:.05))})),await i.during(vt?.9:n,o=>{let c=ti(o);Vi({...Zf(xi(),a(),vt?o<.5?0:1:c,s),light:vt?Math.abs(o*2-1):1,turn:vt?0:c*Math.PI*.5}),Dr.style.opacity=1-ti(yt((o-.25)/.75))}),Dr.style.opacity=0,r||await i.during(.5,o=>Vi({...a(),light:1-o}))}async function nu(i,{from:e=xi,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>Vi({...s,light:ti(r),turn:0})),await i.during(vt?1:t,r=>{let a=ti(r);Vi({...Zf(s,xi(),vt?r<.5?0:1:a,n),light:vt?Math.abs(r*2-1):1,turn:vt?0:a*Math.PI*.5}),Dr.style.opacity=ti(yt(r/.8))}),Vi({...xi(),light:1,turn:0}),Dr.style.opacity=1}function S_(){Yf(),Dr.style.opacity=0,Vi({light:0})}var Dr,cc,xi,eu,ss,Zf,hc=Gu(()=>{pi();Dr=Object.assign(document.createElement("div"),{id:"together-night"}),cc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Dr,cc);xi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),eu=document.querySelector("#together-wait");ss={...xi(),light:0,turn:0};Vi({});Zf=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:$e(i.x,e.x,t)+s*(e.y-i.y)*.35,y:$e(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}}});var Ed=0,lh=1,Td=2;var xa=1,Ad=2,Tr=3,Fi=0,Cn=1,wt=2,Hs=0,Ar=1,es=2,ch=3,hh=4,ts=5;var Vs=100,Rd=101,Cd=102,Id=103,Pd=104,Ld=200,Oi=201,Dd=202,Nd=203,uh=204,xs=205,Ud=206,Fd=207,Od=208,Bd=209,zd=210,kd=211,Hd=212,Vd=213,Gd=214,Do=0,No=1,Uo=2,_r=3,Fo=4,Oo=5,Bo=6,zo=7,dh=0,Wd=1,Xd=2,Bi=0,fh=1,ph=2,mh=3,gh=4,xh=5,vh=6,_h=7;var yh=300,ns=301,vs=302,va=303,_a=304,Ki=1e3,Ai=1001,ko=1002,Dt=1003,pl=1004;var Mh=1005;var sn=1006,qd=1007;var di=1008;var Gn=1009,Sh=1010,bh=1011,Rr=1012,ml=1013,Dn=1014,In=1015,rn=1016,gl=1017,xl=1018,Gs=1020,wh=35902,Eh=35899,Th=1021,Ah=1022,Wn=1023,Ci=1026,zi=1027,vl=1028,_l=1029,_s=1030,yl=1031;var Ml=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,Sl=35840,bl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Il=37489,wa=37490,Pl=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,$l=36283,Jl=36284,Ea=36285,Kl=36286;var ea=2300,Ho=2301,Po=2302,th=2303,nh=2400,ih=2401,sh=2402;var Yd=3200;var Rh=0,Zd=1,is="",kn="srgb",Fs="srgb-linear",ta="linear",Mt="srgb";var Lo=7680;var $d=519,Jd=512,Kd=513,Qd=514,Ch=515,jd=516,ef=517,Ih=518,Ph=519,tf=35044;var Lh="300 es",Qn=2e3,na=2001;function zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);function Hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=ia("canvas");return i.style.display="block",i}var Xu={},yr=null;function Dh(...i){let e="THREE."+i.shift();yr?yr("log",e,...i):console.log(e,...i)}function sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=sf(i);let e="THREE."+i.shift();if(yr)yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=sf(i);let e="THREE."+i.shift();if(yr)yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in Xu||(Xu[e]=!0,ze(...i))}function rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var af={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[_r]:Oo,[No]:No,[Bo]:Uo,[zo]:zo,[Oo]:_r},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Vo=180/Math.PI;function Ta(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Vp(i,e){return(i%e+e)%e}function Cc(i,e,t){return(1-t)*i+t*e}function Ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new F,qu=new Sn,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],y=s[4],b=s[7],T=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+c*T,r[3]=a*p+o*y+c*S,r[6]=a*g+o*b+c*x,r[1]=l*v+h*_+u*T,r[4]=l*p+h*y+u*S,r[7]=l*g+h*b+u*x,r[2]=d*v+f*_+m*T,r[5]=d*p+f*y+m*S,r[8]=d*g+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new Xe,Yu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var ct=Xp();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=ia("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qp=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lc(s[a].image)):r.push(Lc(s[a]))}else r=Lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Yp=0,Dc=new F,Ln=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=sn,a=di,o=Wn,c=Gn,l=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Ta(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=yh;Ln.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,T=(g+1)/2,S=(h+d)/4,x=(u+v)/4,M=(m+p)/4;return y>b&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zp,e,$p)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),hs.crossVectors(n,Bn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),hs.crossVectors(n,Bn)),hs.normalize(),eo.crossVectors(Bn,hs),s[0]=hs.x,s[4]=eo.x,s[8]=Bn.x,s[1]=hs.y,s[5]=eo.y,s[9]=Bn.y,s[2]=hs.z,s[6]=eo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],y=n[7],b=n[11],T=n[15],S=s[0],x=s[4],M=s[8],D=s[12],A=s[1],L=s[5],N=s[9],B=s[13],C=s[2],P=s[6],U=s[10],R=s[14],V=s[3],k=s[7],X=s[11],Q=s[15];return r[0]=a*S+o*A+c*C+l*V,r[4]=a*x+o*L+c*P+l*k,r[8]=a*M+o*N+c*U+l*X,r[12]=a*D+o*B+c*R+l*Q,r[1]=h*S+u*A+d*C+f*V,r[5]=h*x+u*L+d*P+f*k,r[9]=h*M+u*N+d*U+f*X,r[13]=h*D+u*B+d*R+f*Q,r[2]=m*S+v*A+p*C+g*V,r[6]=m*x+v*L+p*P+g*k,r[10]=m*M+v*N+p*U+g*X,r[14]=m*D+v*B+p*R+g*Q,r[3]=_*S+y*A+b*C+T*V,r[7]=_*x+y*L+b*P+T*k,r[11]=_*M+y*N+b*U+T*X,r[15]=_*D+y*B+b*R+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],_=c*f-l*d,y=o*f-l*u,b=o*d-c*u,T=a*f-l*h,S=a*d-c*h,x=a*u-o*h;return t*(v*_-p*y+g*b)-n*(m*_-p*T+g*S)+s*(m*y-v*T+g*x)-r*(m*b-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=t*o-n*a,y=t*c-s*a,b=t*l-r*a,T=n*c-s*o,S=n*l-r*o,x=s*l-r*c,M=h*v-u*m,D=h*p-d*m,A=h*g-f*m,L=u*p-d*v,N=u*g-f*v,B=d*g-f*p,C=_*B-y*N+b*L+T*A-S*D+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(o*B-c*N+l*L)*P,e[1]=(s*N-n*B-r*L)*P,e[2]=(v*x-p*S+g*T)*P,e[3]=(d*S-u*x-f*T)*P,e[4]=(c*A-a*B-l*D)*P,e[5]=(t*B-s*A+r*D)*P,e[6]=(p*b-m*x-g*y)*P,e[7]=(h*x-d*b+f*y)*P,e[8]=(a*N-o*A+l*M)*P,e[9]=(n*A-t*N-r*M)*P,e[10]=(m*S-v*b+g*_)*P,e[11]=(u*b-h*S-f*_)*P,e[12]=(o*D-a*L-c*M)*P,e[13]=(t*L-n*D+s*M)*P,e[14]=(v*y-m*T-p*_)*P,e[15]=(h*T-u*y+d*_)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,_=c*l,y=c*h,b=c*u,T=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+b)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+g))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(m+y)*x,s[9]=(p-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),c=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let l=1/a,h=1/o,u=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===na)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Qn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===na)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new F,ai=new Be,Zp=new F(0,0,0),$p=new F(1,1,1),hs=new F,eo=new F,Bn=new F,$u=new Be,Ju=new Sn,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jp=0,Ku=new F,ar=new Sn,Xi=new Be,to=new F,Yr=new F,Kp=new F,Qp=new Sn,Qu=new F(1,0,0),ju=new F(0,1,0),ed=new F(0,0,1),td={type:"added"},jp={type:"removed"},or={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,jn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Pi,n=new Sn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Yr,to,this.up):Xi.lookAt(to,Yr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Xi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),or.child=e,this.dispatchEvent(or),or.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};jn.DEFAULT_UP=new F(0,1,0);var un=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Vp(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return ct.workingToColorSpace(Mn.copy(this),e),Math.round(at(Mn.r*255,0,255))*65536+Math.round(at(Mn.g*255,0,255))*256+Math.round(at(Mn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=kn){ct.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Ps),oi.s===0&&(oi.h=Ps.h),Ps.s===0&&(Ps.h=oi.h);let n=Cc(oi.h,Ps.h,t),s=Cc(oi.s,Ps.s,t),r=Cc(oi.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ze;Ze.NAMES=of;var Os=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new F,qi=new F,Bc=new F,Yi=new F,lr=new F,cr=new F,nd=new F,zc=new F,kc=new F,Hc=new F,Vc=new bt,Gc=new bt,Wc=new bt,aa=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),qi.subVectors(n,t),Bc.subVectors(e,t);let a=li.dot(li),o=li.dot(qi),c=li.dot(Bc),l=qi.dot(qi),h=qi.dot(Bc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),qi.subVectors(e,t),li.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),li.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),zc.subVectors(e,n);let c=lr.dot(zc),l=cr.dot(zc);if(c<=0&&l<=0)return t.copy(n);kc.subVectors(e,s);let h=lr.dot(kc),u=cr.dot(kc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(lr,a);Hc.subVectors(e,r);let f=lr.dot(Hc),m=cr.dot(Hc);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(cr,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return nd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(nd,o);let g=1/(p+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),io.subVectors(this.max,Zr),hr.subVectors(e.a,Zr),ur.subVectors(e.b,Zr),dr.subVectors(e.c,Zr),!Xc(tm,hr,ur,dr,io)))return!1;us.subVectors(ur,hr),ds.subVectors(dr,ur),Ls.subVectors(hr,dr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Ls.z,Ls.y,us.z,0,-us.x,ds.z,0,-ds.x,Ls.z,0,-Ls.x,-us.y,us.x,0,-ds.y,ds.x,0,-Ls.y,Ls.x,0];return Xc(t,hr,ur,dr,io)?(so.crossVectors(us,ds),t=[so.x,so.y,so.z],Xc(t,hr,ur,dr,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new F,new F,new F,new F,new F,new F,new F,new F],ci=new F,no=new Li,hr=new F,ur=new F,dr=new F,us=new F,ds=new F,Ls=new F,Zr=new F,io=new F,so=new F,Ds=new F,tm=[1,0,0,0,1,0,0,0,1];function Xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=e.dot(Ds),l=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qt=new F,ro=new Ue,nm=0,Ye=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wp(e,this.array)}};var oa=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}},im=new Li,$r=new F,qc=new F,Di=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(qc)),this.expandByPoint($r.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sm=0,Kn=new Be,Yc=new jn,fr=new F,zn=new Li,Jr=new Li,Ei=new F,ao=new F,oo=new F,dt=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,zn.min),oo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(zn.min,Jr.min),oo.addVectors(zn.max,Jr.max),zn.expandByPoint(ao),zn.expandByPoint(oo)):(zn.expandByPoint(Jr.min),zn.expandByPoint(Jr.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ei.fromBufferAttribute(o,l),c&&(fr.fromBufferAttribute(e,l),Ei.add(fr)),s=Math.max(s,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,c[D]=new F;let h=new F,u=new F,d=new F,f=new Ue,m=new Ue,v=new Ue,p=new F,g=new F;function _(D,A,L){l[D]=l[A]=l[L]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(N),o[D].add(p),o[A].add(p),o[L].add(p),c[D].add(g),c[A].add(g),c[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,A=y.length;D<A;++D){let L=y[D],N=L.start,B=L.count;for(let C=N,P=Math.min(e.count,N+B);C<P;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new F,T=new F,S=new F,x=new F;function M(D){S.fromBufferAttribute(s,D),x.copy(S);let A=o[D];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),T.crossVectors(x,A);let N=T.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,N)}for(let D=0,A=n.count;D<A;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new Ye(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new F,rm=new F,am=new Xe,hi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||am.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},om=0,Qi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=Ar,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=xs,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new F,$c=new F,lo=new F,co=new F,br=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$c.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),c=-co.dot(lo),l=co.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(lo,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,b=Math.abs(c),T=Math.abs(l),S=Math.abs(h),x,M,D,A,L,N,B,C,P,U,R,V;if(b>=T&&b>=S?(D=c,N=u,P=m,V=g,c>=0?(x=l,M=h,A=d,L=f,B=v,C=p,U=_,R=y):(x=h,M=l,A=f,L=d,B=p,C=v,U=y,R=_)):T>=S?(D=l,N=d,P=v,V=_,l>=0?(x=h,M=c,A=f,L=u,B=p,C=m,U=y,R=g):(x=c,M=h,A=u,L=f,B=m,C=p,U=g,R=y)):(D=h,N=f,P=p,V=y,h>=0?(x=c,M=l,A=u,L=d,B=m,C=v,U=g,R=_):(x=l,M=c,A=d,L=u,B=v,C=m,U=_,R=g)),D===0)return null;let k=x/D,X=M/D,Q=1/D,re=A-k*N,Se=L-X*N,Y=B-k*P,ee=C-X*P,ce=U-k*V,be=R-X*V,oe=ce*ee-be*Y,Oe=re*be-Se*ce,St=Y*Se-ee*re;if(s){if(oe<0||Oe<0||St<0)return null}else if((oe<0||Oe<0||St<0)&&(oe>0||Oe>0||St>0))return null;let De=oe+Oe+St;if(De===0)return null;let st=Q*(oe*N+Oe*P+St*V);return(De>0?st<0:st>0)?null:this.at(st/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wr=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new Be,Ns=new br,ho=new Di,sd=new F,uo=new F,fo=new F,po=new F,rd=new F,ad=new F,od=new F,mo=new Ue,go=new Ue,xo=new Ue,Jc=new bt,vo=new bt,ld=new F,_o=new F,Je=class extends jn{constructor(e=new dt,t=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){vo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Jc.fromBufferAttribute(a[l],t),o?vo.addScaledVector(Jc,u):vo.addScaledVector(Jc.sub(n),u))}n.add(vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(ho.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(ho,sd)===null||Ns.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(id),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,T=y;b<T;b+=3){let S=o.getX(b),x=o.getX(b+1),M=o.getX(b+2);s=yo(this,g,e,n,l,h,u,S,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),b=o.getX(p+2);s=yo(this,a,e,n,l,h,u,_,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,T=y;b<T;b+=3){let S=b,x=b+1,M=b+2;s=yo(this,g,e,n,l,h,u,S,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let _=p,y=p+1,b=p+2;s=yo(this,a,e,n,l,h,u,_,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function lm(i,e,t,n,s,r,a,o){let c;if(e.side===Cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Fi,o),c===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",c,fo),i.getVertexAttribute("position",l,po);let h=lm(i,e,t,n,uo,fo,po,ld);if(h){let u=new F;aa.getBarycoord(ld,uo,fo,po,u),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",c,go),i.getVertexAttribute("uv",l,xo),h.uv=new Ue().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",c,go),i.getVertexAttribute("uv1",l,xo),h.uv1=new Ue().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),a&&(i.getVertexAttribute("normal",o,rd),i.getVertexAttribute("normal",c,ad),i.getVertexAttribute("normal",l,od),h.normal=new F().addScaledVector(rd,u.x).addScaledVector(ad,u.y).addScaledVector(od,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};aa.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var ji=class extends Ln{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Dt,h=Dt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends Ye{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Be,cd=new Be,Mo=[],hd=new Li,cm=new Be,Kr=new Je,Qr=new Di,Bs=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),hd.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),cd.multiplyMatrices(n,pr),Kr.matrixWorld=cd,Kr.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let c=Mo[a];c.instanceId=r,c.object=this,t.push(c)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,vl,In));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new Di,hm=new Ue(.5,.5),So=new F,zs=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],y=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,g-m,T-_).normalize(),s[1].setComponents(l+a,f+h,g+m,T+_).normalize(),s[2].setComponents(l+o,f+u,g+v,T+y).normalize(),s[3].setComponents(l-o,f-u,g-v,T-y).normalize(),n)s[4].setComponents(c,d,p,b).normalize(),s[5].setComponents(l-c,f-d,g-p,T-b).normalize();else if(s[4].setComponents(l-c,f-d,g-p,T-b).normalize(),t===Qn)s[5].setComponents(l+c,f+d,g+p,T+b).normalize();else if(t===na)s[5].setComponents(c,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=hm.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new Be,qo=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yo=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new F,$o=new F,dd=new Be,jr=new br,bo=new Di,Kc=new F,fd=new F,Jo=class extends jn{constructor(e=new dt,t=new Yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Zo.fromBufferAttribute(t,s-1),$o.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Zo.distanceTo($o);e.setAttribute("lineDistance",new Vt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;dd.copy(s).invert(),jr.copy(e.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){let g=h.getX(v),_=h.getX(v+1),y=wo(this,e,jr,c,g,_,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(f),g=wo(this,e,jr,c,v,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){let g=wo(this,e,jr,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=wo(this,e,jr,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),t.distanceSqToSegment(Zo,$o,Kc,fd)>n)return;Kc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kc);if(!(l<e.near||l>e.far))return{distance:l,point:fd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pd=new F,md=new F,ca=class extends Jo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pd.fromBufferAttribute(t,s),md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);e.setAttribute("lineDistance",new Vt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ko=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new Be,rh=new br,Eo=new Di,To=new F,Ni=class extends jn{constructor(e=new dt,t=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;gd.copy(s).invert(),rh.copy(e.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let p=l.getX(m);To.fromBufferAttribute(u,p),xd(To,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)To.fromBufferAttribute(u,m),xd(To,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(i,e,t,n,s,r,a){let o=rh.distanceSqToPoint(i);if(o<t){let c=new F;rh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Ln{constructor(e=[],t=ns,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ei=class extends Ln{constructor(e,t,n=Dn,s,r,a,o=Dt,c=Dt,l,h=Ci,u=1){if(h!==Ci&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends ei{constructor(e,t=Dn,n=ns,s,r,a=Dt,o=Dt,c,l=Ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(v,p,g,_,y,b,T,S,x,M,D){let A=b/x,L=T/M,N=b/2,B=T/2,C=S/2,P=x+1,U=M+1,R=0,V=0,k=new F;for(let X=0;X<U;X++){let Q=X*L-B;for(let re=0;re<P;re++){let Se=re*A-N;k[v]=Se*_,k[p]=Q*y,k[g]=C,l.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[g]=S>0?1:-1,h.push(k.x,k.y,k.z),u.push(re/x),u.push(1-X/M),R+=1}}for(let X=0;X<M;X++)for(let Q=0;Q<x;Q++){let re=d+Q+P*X,Se=d+Q+P*(X+1),Y=d+(Q+1)+P*(X+1),ee=d+(Q+1)+P*X;c.push(re,Se,ee),c.push(Se,Y,ee),V+=6}o.addGroup(f,V,D),f+=V,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dn=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=n/2,g=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let b=new F,T=new F,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let D=[],A=M/r,L=A*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,C=B*c+o,P=Math.sin(C),U=Math.cos(C);T.x=L*P,T.y=-A*n+p,T.z=L*U,u.push(T.x,T.y,T.z),b.set(P,x,U).normalize(),d.push(b.x,b.y,b.z),f.push(B,1-A),D.push(m++)}v.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let A=v[D][M],L=v[D+1][M],N=v[D+1][M+1],B=v[D][M+1];(e>0||D!==0)&&(h.push(A,L,B),S+=3),(t>0||D!==r-1)&&(h.push(L,N,B),S+=3)}l.addGroup(g,S,0),g+=S}function y(b){let T=m,S=new Ue,x=new F,M=0,D=b===!0?e:t,A=b===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let C=N/s*c+o,P=Math.cos(C),U=Math.sin(C);x.x=D*U,x.y=p*A,x.z=D*P,u.push(x.x,x.y,x.z),d.push(0,A,0),S.x=P*.5+.5,S.y=U*.5*A+.5,f.push(S.x,S.y),m++}for(let N=0;N<s;N++){let B=T+N,C=L+N;b===!0?h.push(C,C+1,B):h.push(C+1,C,B),M+=3}l.addGroup(g,M,b===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qo=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new F,b=new F,T=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],b),f(t[S+2],T),c(y,b,T,_)}function c(_,y,b,T){let S=T+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let D=_.clone().lerp(b,M/S),A=y.clone().lerp(b,M/S),L=S-M;for(let N=0;N<=L;N++)N===0&&M===S?x[M][N]=D:x[M][N]=D.clone().lerp(A,N/L)}for(let M=0;M<S;M++)for(let D=0;D<2*(S-M)-1;D++){let A=Math.floor(D/2);D%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function l(_){let y=new F;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let _=new F;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let b=p(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(b,1-T)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],b=a[_+2],T=a[_+4],S=Math.max(y,b,T),x=Math.min(y,b,T);S>.9&&x<.1&&(y<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function m(){let _=new F,y=new F,b=new F,T=new F,S=new Ue,x=new Ue,M=new Ue;for(let D=0,A=0;D<r.length;D+=9,A+=6){_.set(r[D+0],r[D+1],r[D+2]),y.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),S.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),T.copy(_).add(y).add(b).divideScalar(3);let L=p(T);v(S,A+0,_,L),v(x,A+2,y,L),v(M,A+4,b,L)}}function v(_,y,b,T){T<0&&_.x===1&&(a[y]=_.x-1),b.x===0&&b.z===0&&(a[y]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ue:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new Be;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Uh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vd=new F,_d=new F,Qc=new Uh,jc=new Uh,eh=new Uh,fa=class extends jo{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),l=_d);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Qc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,p),jc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,p),eh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),jc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Qc.calc(c),jc.calc(c),eh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var pa=class i extends Qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var bn=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let y=0;y<l;y++){let b=y*u-r;m.push(b,-_,0),v.push(0,0,1),p.push(y/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let y=_+l*g,b=_+l*(g+1),T=_+1+l*(g+1),S=_+1+l*g;f.push(y,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yd(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function um(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Aa={clone:Ws,merge:wn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tl=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=e,o=2*t-n;break;case sh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,c=2*n-t;break;case sh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-f)*p+(1.5+f)*v+.5*m,b=f*p-f*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[l+T]+y*a[c+T]+b*a[u+T];return r}},sl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},rl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends ps{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[l+m],p=a[c+m],g=f*d+m*2,_=u[g],y=u[g+1],b=e*d+m*2,T=h[b],S=h[b+1],x=mm(n,t,_,T,s);r[m]=lf(x,v,y,S,p)}return r}};function lf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=lf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=pm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ge("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Ho;var ms=class extends Vn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ea;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="color";var ll=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ma=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Vn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ea;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new ul,dl=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=new F,Co=new Sn,Ti=new F,ga=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Co,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new F,bd=new Ue,wd=new Ue,Rn=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,bd,wd),t.subVectors(wd,bd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ui=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ks=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var gr=-90,xr=1,Er=class extends jn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(gr,xr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(gr,xr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(gr,xr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(gr,xr,e,t);o.layers=this.layers,this.add(o);let c=new Rn(gr,xr,e,t);c.layers=this.layers,this.add(c);let l=new Rn(gr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fl=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",gm=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",xm="[^"+Oh.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),_m=/(WCOD+)?/.source.replace("WCOD",xm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Sm=new RegExp("^"+vm+_m+ym+Mm+"$"),bm=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],ah=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(t.objectIndex)||Io.includes(s)||Io.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ah;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zh(i,e,t,n){let s=wm(n);switch(t){case Th:return i*e;case vl:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case Ah:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Ml:return i*e*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case wa:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wm(i){switch(i){case Gn:case Sh:return{byteLength:1,components:1};case Rr:case bh:case rn:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Dn:case ml:case In:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ANISOTROPY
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,E0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,J0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,jg=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:$m,common:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Qm,displacementmap_vertex:jm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:v0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:_0,lights_toon_pars_fragment:y0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:b0,lights_physical_pars_fragment:w0,lights_fragment_begin:E0,lights_fragment_maps:T0,lights_fragment_end:A0,lightprobes_pars_fragment:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:H0,morphtarget_pars_vertex:V0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:J0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:j0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:vg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:Mg,uv_pars_fragment:Sg,uv_pars_vertex:bg,uv_vertex:wg,worldpos_vertex:Eg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Ig,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:$g,meshphysical_vert:Jg,meshphysical_frag:Kg,meshtoon_vert:Qg,meshtoon_frag:jg,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Ia=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Hs});r.uniforms.tEquirect.value=t;let a=new Je(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=sn),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Je(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ns||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new Ia(i,{minFilter:di,generateMipmaps:e,type:rn,colorSpace:Fs,depthBuffer:t})}function Ir(i,e,t){return new xt({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Cn,blending:Hs,depthTest:!1,depthWrite:!1})}function hf(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ax=256,df=256,ox=512,Vh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ql(6/r),16),ax),o=Math.min(2*a,df),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nc(a,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ns||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ql(s),df),ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lx(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Hi={basic:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:wn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:wn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:wn([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:wn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:wn([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:wn([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:wn([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:wn([_e.lights,_e.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Hi.physical={uniforms:wn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var jl={r:0,b:0,g:0},cx=new Be,Lf=new Xe;Lf.set(-1,0,0,0,1,0,0,0,1);function hx(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ns||x===vs||x===va||x===_a)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let M=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Vh(i)),x.renderTarget=m.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(T){let S=!1,x=v(T);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new Je(new Ui(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ws(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lf),l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Je(new bn(2,2),new xt({name:"BackgroundMaterial",uniforms:Ws(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,S){T.getRGB(jl,Fh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:_,dispose:b}}function ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,N,B,C,P){let U=!1,R=u(L,C,B,N);r!==R&&(r=R,l(r.object)),U=f(L,C,B,P),U&&m(L,C,B,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(L,N,B,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,B,C){let P=C.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let R=L.isInstancedMesh===!0?L.id:0,V=U[R];V===void 0&&(V={},U[R]=V);let k=V[B.id];k===void 0&&(k={},V[B.id]=k);let X=k[P];return X===void 0&&(X=d(c()),k[P]=X),X}function d(L){let N=[],B=[],C=[];for(let P=0;P<t;P++)N[P]=0,B[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,N,B,C){let P=r.attributes,U=N.attributes,R=0,V=B.getAttributes();for(let k in V)if(V[k].location>=0){let Q=P[k],re=U[k];if(re===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),Q===void 0||Q.attribute!==re||re&&Q.data!==re.data)return!0;R++}return r.attributesNum!==R||r.index!==C}function m(L,N,B,C){let P={},U=N.attributes,R=0,V=B.getAttributes();for(let k in V)if(V[k].location>=0){let Q=U[k];Q===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let re={};re.attribute=Q,Q&&Q.data&&(re.data=Q.data),P[k]=re,R++}r.attributes=P,r.attributesNum=R,r.index=C}function v(){let L=r.newAttributes;for(let N=0,B=L.length;N<B;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){let B=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;B[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),P[L]!==N&&(i.vertexAttribDivisor(L,N),P[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let B=0,C=N.length;B<C;B++)N[B]!==L[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function y(L,N,B,C,P,U,R){R===!0?i.vertexAttribIPointer(L,N,B,P,U):i.vertexAttribPointer(L,N,B,C,P,U)}function b(L,N,B,C){v();let P=C.attributes,U=B.getAttributes(),R=N.defaultAttributeValues;for(let V in U){let k=U[V];if(k.location>=0){let X=P[V];if(X===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let Q=X.normalized,re=X.itemSize,Se=e.get(X);if(Se===void 0)continue;let Y=Se.buffer,ee=Se.type,ce=Se.bytesPerElement,be=ee===i.INT||ee===i.UNSIGNED_INT||X.gpuType===ml;if(X.isInterleavedBufferAttribute){let oe=X.data,Oe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,St=X.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let De=0;De<k.locationSize;De++)g(k.location+De,oe.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<k.locationSize;De++)p(k.location+De);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let De=0;De<k.locationSize;De++)y(k.location+De,re/k.locationSize,ee,Q,Oe*ce,(St+re/k.locationSize*De)*ce,be)}else{if(X.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)g(k.location+oe,X.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let oe=0;oe<k.locationSize;oe++)y(k.location+oe,re/k.locationSize,ee,Q,re*ce,re/k.locationSize*oe*ce,be)}}else if(R!==void 0){let Q=R[V];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(k.location,Q);break;case 3:i.vertexAttrib3fv(k.location,Q);break;case 4:i.vertexAttrib4fv(k.location,Q);break;default:i.vertexAttrib1fv(k.location,Q)}}}}_()}function T(){D();for(let L in n){let N=n[L];for(let B in N){let C=N[B];for(let P in C){let U=C[P];for(let R in U)h(U[R].object),delete U[R];delete C[P]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let B in N){let C=N[B];for(let P in C){let U=C[P];for(let R in U)h(U[R].object),delete U[R];delete C[P]}}delete n[L.id]}function x(L){for(let N in n){let B=n[N];for(let C in B){let P=B[C];if(P[L.id]===void 0)continue;let U=P[L.id];for(let R in U)h(U[R].object),delete U[R];delete P[L.id]}}}function M(L){for(let N in n){let B=n[N],C=L.isInstancedMesh===!0?L.id:0,P=B[C];if(P!==void 0){for(let U in P){let R=P[U];for(let V in R)h(R[V].object),delete R[V];delete P[U]}delete B[C],Object.keys(B).length===0&&delete n[N]}}}function D(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function dx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==In&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:S}}function px(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,y=_*4,b=g.clippingState||null;c.value=b,b=h(m,d,y,f);for(let T=0;T!==y;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,b=f;y!==v;++y,b+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ff=256,mx=3,gx=20,Df=256,Nf=16,xx=3,vx=new F,_x=new Ze,ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(_x));let p=new Er(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ff,Ql(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===vs?this._setSize(e.image.length===0?ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-mx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=Mx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function yx(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Mx(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function Sx(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gx}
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
	`)}function bx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===va||f===_a)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Ia(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===va||f===_a,v=f===ns||f===vs;if(m||v){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ic(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new ic(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===va?d.mapping=ns:f===_a&&(d.mapping=vs),d}function c(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function wx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,y=p.count>=65535?la:oa,b=new y(Math.ceil(_/3)*6,1),T=b.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,D=0;M<_;M+=3){let A=x[M+0],L=x[M+1],N=x[M+2];T[D++]=A,T[D++]=L,T[D++]=L,T[D++]=N,T[D++]=N,T[D++]=A}}else{g=p.version;for(let x=0,M=0;x<_;x+=3){let D=x+0,A=x+1,L=x+2;T[M++]=D,T[M++]=A,T[M++]=A,T[M++]=L,T[M++]=L,T[M++]=D}}b.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,b)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Tx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rx(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let b=o.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*T*4*u),x=new sa(S,b,T,u);x.type=In,x.needsUpdate=!0;let M=y*4;for(let A=0;A<u;A++){let L=p[A],N=g[A],B=_[A],C=b*T*4*A;for(let P=0;P<L.count;P++){let U=P*M;f===!0&&(s.fromBufferAttribute(L,P),S[C+U+0]=s.x,S[C+U+1]=s.y,S[C+U+2]=s.z,S[C+U+3]=0),m===!0&&(s.fromBufferAttribute(N,P),S[C+U+4]=s.x,S[C+U+5]=s.y,S[C+U+6]=s.z,S[C+U+7]=0),v===!0&&(s.fromBufferAttribute(B,P),S[C+U+8]=s.x,S[C+U+9]=s.y,S[C+U+10]=s.z,S[C+U+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ue(b,T)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cx(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ix={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,s,r){let a=new Yt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new dt;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,u),f=new ui(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,y=[],b=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let M=0;M<y.length;M++){let D=y[M];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let x=a.width,M=a.height;y.length>0&&o===null&&(o=new Yt(x,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(x,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new ei(x,M),r===!0&&(l.format=zi,l.type=Gs)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<y.length;A++){let L=y[A];L.setSize&&L.setSize(x,M),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,x){if(p||S.toneMapping===Bi&&y.length===0)return!1;if(_=x,x!==null){let M=x.width,D=x.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),M=(x-T)/1e3;T=x;let D=a,A=o;for(let L=0;L<y.length;L++){let N=y[L];N.enabled!==!1&&(N.render(S,A,D,M),N.needsSwap!==!1&&(D=A,A=A===o?c:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,u.defines={},ct.getTransfer(m)===Mt&&(u.defines.SRGB_TRANSFER="");let L=Ix[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(_),S.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Uf=new Ln,Ff=new ei(1,1),Of=new ua(1),Bf=new sa,zf=new Xo,kf=new ha,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),on(t,n)}}function Ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),on(t,n)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),on(t,n)}}function zx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function ac(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ac(Ff):r=Uf,t.setTexture2D(e||r,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zf,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ac(Of):r=kf,t.setTextureCube(e||r,s)}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function Kx(i){switch(i){case 5126:return Lx;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Jx}}function Qx(i,e){i.uniform1fv(this.addr,e)}function jx(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rv(i,e){i.uniform1iv(this.addr,e)}function av(i,e){i.uniform2iv(this.addr,e)}function ov(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function hv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ac(Ff):a=Uf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function mv(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ac(Of):a=kf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gv(i,e,t){let n=this.cache,s=e.length,r=rc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function xv(i){switch(i){case 5126:return Qx;case 35664:return jx;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},Xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function _f(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_f(t,l===void 0?new Gh(o,i,e):new Wh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Xh(o),_f(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);vv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _v=37297,yv=0;function Mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mf=new Xe;function Sv(i){ct._getMatrix(Mf,ct.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(e),o)}else return r}function bv(i,e){let t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};function Ev(i,e){let t=wv[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new F;function Tv(){ct.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Rv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ca(i){return i!==""}function bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(Iv,Pv)}function Pv(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qh(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(Lv,Dv)}function Dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Nv={[xa]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[vs]:"ENVMAP_MODE_REFRACTION"};function Ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Uv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ov(t),u=zv(t),d=Av(t),f=Rv(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),p.length>0&&(p+=`
`)):(v=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),p=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?et.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),Tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=qh(a),a=bf(a,t),a=wf(a,t),o=qh(o),o=bf(o,t),o=wf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,y=g+p+o,b=yf(s,s.VERTEX_SHADER,_),T=yf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,b),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(T)||"",C=L.trim(),P=N.trim(),U=B.trim(),R=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{let k=Sf(s,b,"vertex"),X=Sf(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+k+`
`+X)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(P===""||U==="")&&(V=!1);V&&(A.diagnostics={runnable:R,programLog:C,vertexShader:{log:P,prefix:v},fragmentShader:{log:U,prefix:p}})}s.deleteShader(b),s.deleteShader(T),x=new Cr(s,m),M=Cv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,_v)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var Hv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Vv(i){return i===_s||i===wa||i===Ea}function Gv(i,e,t,n,s,r){let a=new ra,o=new Yh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,D,A,L,N){let B=A.fog,C=L.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,R=e.get(x.envMap||P,U),V=d[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=X!==void 0?X.length:0,re=0;C.morphAttributes.position!==void 0&&(re=1),C.morphAttributes.normal!==void 0&&(re=2),C.morphAttributes.color!==void 0&&(re=3);let Se,Y,ee,ce;if(V){let ve=Hi[V];Se=ve.vertexShader,Y=ve.fragmentShader}else{Se=x.vertexShader,Y=x.fragmentShader;let ve=o.getVertexShaderStage(x),je=o.getFragmentShaderStage(x);o.update(x,ve,je),ee=ve.id,ce=je.id}let be=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,De=!!x.map,st=!!x.matcap,Ct=!!R,nt=Ct&&R.isPMREMTexture===!0,$t=!!x.aoMap,Ut=!!x.lightMap,Yn=!!x.bumpMap&&x.wireframe===!1,Ft=!!x.normalMap,ii=!!x.displacementMap,fn=!!x.emissiveMap,On=!!x.metalnessMap,Zn=!!x.roughnessMap,$n=x.anisotropy>0,H=x.clearcoat>0,Jn=x.diffuseRoughness>0,Ot=x.dispersion>0,Bt=x.retroreflectivity>0,de=x.iridescence>0,tn=x.sheen>0,He=x.transmission>0,qe=$n&&!!x.anisotropyMap,I=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,G=H&&!!x.clearcoatRoughnessMap,ne=Jn&&!!x.diffuseRoughnessMap,j=de&&!!x.iridescenceMap,he=de&&!!x.iridescenceThicknessMap,fe=tn&&!!x.sheenColorMap,J=tn&&!!x.sheenRoughnessMap,K=!!x.specularMap,ue=!!x.specularColorMap,we=!!x.specularIntensityMap,O=He&&!!x.transmissionMap,$=He&&!!x.thicknessMap,ie=!!x.gradientMap,le=!!x.alphaMap,ge=x.alphaTest>0,xe=!!x.alphaHash,Ve=!!x.extensions,se=Bi;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ke=nt?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Pe={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:Y,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:st,envMap:Ct,envMapMode:Ct&&R.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ke.length-1:null,envMapSize:nt?Ke[0].width:null,aoMap:$t,lightMap:Ut,bumpMap:Yn,normalMap:Ft,displacementMap:ii,emissiveMap:fn,normalMapObjectSpace:Ft&&x.normalMapType===Zd,normalMapTangentSpace:Ft&&x.normalMapType===Rh,packedNormalMap:Ft&&x.normalMapType===Rh&&Vv(x.normalMap.format),metalnessMap:On,roughnessMap:Zn,anisotropy:$n,anisotropyMap:qe,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Jn,diffuseRoughnessMap:ne,dispersion:Ot,retroreflection:Bt,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:he,sheen:tn,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:K,specularColorMap:ue,specularIntensityMap:we,transmission:He,transmissionMap:O,thicknessMap:$,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Ar&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:xe,combine:x.combine,mapUv:De&&f(x.map.channel),aoMapUv:$t&&f(x.aoMap.channel),lightMapUv:Ut&&f(x.lightMap.channel),bumpMapUv:Yn&&f(x.bumpMap.channel),normalMapUv:Ft&&f(x.normalMap.channel),displacementMapUv:ii&&f(x.displacementMap.channel),emissiveMapUv:fn&&f(x.emissiveMap.channel),metalnessMapUv:On&&f(x.metalnessMap.channel),roughnessMapUv:Zn&&f(x.roughnessMap.channel),anisotropyMapUv:qe&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ue&&f(x.specularColorMap.channel),specularIntensityMapUv:we&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ft||$n),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(De||le),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:fn&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],D;if(M){let A=Hi[M];D=Aa.clone(A.uniforms)}else D=x.uniforms;return D}function y(x,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new kv(i,M,x,s),l.push(D),h.set(M,D)),D}function b(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:S}}function Wv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function c(d,f,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(d,f,m,v,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,v,p,g){let _=o(d,f,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Xv),n.length>1&&n.sort(f||Af),s.length>1&&s.sort(f||Af)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function qv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ze};break;case"SpotLight":t={position:new F,direction:new F,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $v=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kv(i){let e=new Yv,t=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Be,a=new Be;function o(l){let h=0,u=0,d=0,f=0,m=0,v=0,p=0,g=0,_=0,y=0,b=0,T=0,S=0,x=0,M=0,D=0;l.sort(Jv);for(let L=0,N=l.length;L<N;L++){let B=l[L],C=B.color,P=B.intensity,U=B.distance,R=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===_s?R=B.shadow.map.texture:R=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=C.r*P,u+=C.g*P,d+=C.b*P;else if(B.isSunLight){let V=e.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,X=t.get(B);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=R;let Q=k.getViewportCount();for(let re=0;re<Q;re++)n.sunShadowMatrix[v+re]=k.getMatrix(re),n.sunShadowCascade[v+re]=k._cascadeData[re];v+=Q,m++}n.sun[f]=V,f++}else if(B.isDirectionalLight){let V=e.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,X=t.get(B);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=R,n.directionalShadowMatrix[p]=B.shadow.matrix,T++}n.directional[p]=V,p++}else if(B.isSpotLight){let V=e.get(B);V.position.setFromMatrixPosition(B.matrixWorld),V.color.copy(C).multiplyScalar(P),V.distance=U,V.coneCos=Math.cos(B.angle),V.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),V.decay=B.decay,n.spot[_]=V;let k=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,k.updateMatrices(B),B.castShadow&&D++),n.spotLightMatrix[_]=k.matrix,B.castShadow){let X=t.get(B);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=R,x++}_++}else if(B.isRectAreaLight){let V=e.get(B);V.color.copy(C).multiplyScalar(P),V.halfWidth.set(B.width*.5,0,0),V.halfHeight.set(0,B.height*.5,0),n.rectArea[y]=V,y++}else if(B.isPointLight){let V=e.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),V.distance=B.distance,V.decay=B.decay,B.castShadow){let k=B.shadow,X=t.get(B);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=B.shadow.matrix,S++}n.point[g]=V,g++}else if(B.isHemisphereLight){let V=e.get(B);V.skyColor.copy(B.color).multiplyScalar(P),V.groundColor.copy(B.groundColor).multiplyScalar(P),n.hemi[b]=V,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,n.version=$v++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let b=l[_];if(b.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Cf(i){let e=new Kv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Qv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cf(i),e.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,t_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],n_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],If=new Be,Ra=new F,Hh=new F;function i_(i,e,t){let n=new zs,s=new Ue,r=new Ue,a=new bt,o=new tl,c=new nl,l={},h=t.maxTextureSize,u={[Fi]:Cn,[Cn]:Fi,[wt]:wt},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:jv,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let g=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Ad&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=g!==this.type;B&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=S.length;C<P;C++){let U=S[C],R=U.shadow;if(R===void 0){ze("WebGLShadowMap:",U,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let V=R.getFrameExtents();s.multiply(V),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,R.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=k,R.map===null||B===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Tr){if(U.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Yt(s.x,s.y,{format:_s,type:rn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),R.map.texture.name=U.name+".shadowMap",R.map.depthTexture=new ei(s.x,s.y,In),R.map.depthTexture.name=U.name+".shadowMapDepth",R.map.depthTexture.format=Ci,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Dt,R.map.depthTexture.magFilter=Dt}else U.isPointLight?(R.map=new Ia(s.x),R.map.depthTexture=new ua(s.x,Dn)):(R.map=new Yt(s.x,s.y),R.map.depthTexture=new ei(s.x,s.y,Dn)),R.map.depthTexture.name=U.name+".shadowMap",R.map.depthTexture.format=Ci,this.type===xa?(R.map.depthTexture.compareFunction=k?Ih:Ch,R.map.depthTexture.minFilter=sn,R.map.depthTexture.magFilter=sn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Dt,R.map.depthTexture.magFilter=Dt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let X=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();U.isPointLight!==!0&&R.updateMatrices(U,M);let Q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:M.layers;for(let re=0;re<X;re++){let Se=R.getCamera(re);if(U.isPointLight){let Y=R.camera,ee=R.matrix,ce=U.distance||Y.far;ce!==Y.far&&(Y.far=ce,Y.updateProjectionMatrix()),Ra.setFromMatrixPosition(U.matrixWorld),Y.position.copy(Ra),Hh.copy(Y.position),Hh.add(t_[re]),Y.up.copy(n_[re]),Y.lookAt(Hh),Y.updateMatrixWorld(),ee.makeTranslation(-Ra.x,-Ra.y,-Ra.z),If.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),R._frustum.setFromProjectionMatrix(If,Y.coordinateSystem,Y.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,re),i.clear();else{re===0&&(i.setRenderTarget(R.map),i.clear());let Y=R.getViewport(re);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=R.getFrustum(re),b(x,M,Se,U,Q,this.type)}R.isPointLightShadow!==!0&&this.type===Tr&&_(R,M),R.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(D,A,L)};function _(S,x){let M=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Yt(s.x,s.y,{format:_s,type:rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,v,null)}function y(S,x,M,D){let A=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,B=x.uuid,C=l[N];C===void 0&&(C={},l[N]=C);let P=C[B];P===void 0&&(P=A.clone(),C[B]=P,x.addEventListener("dispose",T)),A=P}if(A.visible=x.visible,A.wireframe=x.wireframe,D===Tr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=M}return A}function b(S,x,M,D,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Tr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=e.update(S),P=S.material;if(Array.isArray(P)){let U=C.groups;for(let R=0,V=U.length;R<V;R++){let k=U[R],X=P[k.materialIndex];if(X&&X.visible){let Q=y(S,X,D,L);S.onBeforeShadow(i,S,x,M,C,Q,k),i.renderBufferDirect(M,null,C,Q,S,k),S.onAfterShadow(i,S,x,M,C,Q,k)}}}else if(P.visible){let U=y(S,P,D,L);S.onBeforeShadow(i,S,x,M,C,U,null),i.renderBufferDirect(M,null,C,U,S,null),S.onAfterShadow(i,S,x,M,C,U,null)}}let B=S.children;for(let C=0,P=B.length;C<P;C++)b(B[C],x,M,D,A,L)}function T(S){S.target.removeEventListener("dispose",T);for(let M in l){let D=l[M],A=S.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function s_(i,e){function t(){let O=!1,$=new bt,ie=null,le=new bt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!O&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){O=ge},setClear:function(ge,xe,Ve,se,Ke){Ke===!0&&(ge*=se,xe*=se,Ve*=se),$.set(ge,xe,Ve,se),le.equals($)===!1&&(i.clearColor(ge,xe,Ve,se),le.copy($))},reset:function(){O=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let O=!1,$=!1,ie=null,le=null,ge=null;return{setReversed:function(xe){if($!==xe){let Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),$=xe;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return $},setTest:function(xe){xe?oe(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!O&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if($&&(xe=af[xe]),le!==xe){switch(xe){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=xe}},setLocked:function(xe){O=xe},setClear:function(xe){ge!==xe&&(ge=xe,$&&(xe=1-xe),i.clearDepth(xe))},reset:function(){O=!1,ie=null,le=null,ge=null,$=!1}}}function s(){let O=!1,$=null,ie=null,le=null,ge=null,xe=null,Ve=null,se=null,Ke=null;return{setTest:function(Pe){O||(Pe?oe(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!O&&(i.stencilMask(Pe),$=Pe)},setFunc:function(Pe,ve,je){(ie!==Pe||le!==ve||ge!==je)&&(i.stencilFunc(Pe,ve,je),ie=Pe,le=ve,ge=je)},setOp:function(Pe,ve,je){(xe!==Pe||Ve!==ve||se!==je)&&(i.stencilOp(Pe,ve,je),xe=Pe,Ve=ve,se=je)},setLocked:function(Pe){O=Pe},setClear:function(Pe){Ke!==Pe&&(i.clearStencil(Pe),Ke=Pe)},reset:function(){O=!1,$=null,ie=null,le=null,ge=null,xe=null,Ve=null,se=null,Ke=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,y=null,b=null,T=null,S=null,x=null,M=new Ze(0,0,0),D=0,A=!1,L=null,N=null,B=null,C=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,V=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),R=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),R=V>=2);let X=null,Q={},re=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Y=new bt().fromArray(re),ee=new bt().fromArray(Se);function ce(O,$,ie,le){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(O,xe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ie;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D($+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let be={};be[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(_r),Ft(!1),ii(lh),oe(i.CULL_FACE),Ut(Hs);function oe(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Oe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function St(O,$){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[O]===$?!1:(i.bindFramebuffer(O,$),d[O]=$,!0)}function De(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function st(O,$){let ie=m,le=!1;if(O){ie=f.get($),ie===void 0&&(ie=[],f.set($,ie));let ge=O.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ve=ge.length;xe<Ve;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=ge.length,le=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,le=!0);le&&i.drawBuffers(ie)}function Ct(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let nt={[Vs]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};nt[Id]=i.MIN,nt[Pd]=i.MAX;let $t={[Ld]:i.ZERO,[Oi]:i.ONE,[Dd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[xs]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(O,$,ie,le,ge,xe,Ve,se,Ke,Pe){if(O===Hs){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(oe(i.BLEND),p=!0),O!==ts){if(O!==g||Pe!==A){if((_!==Vs||T!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,T=Vs),Pe)switch(O){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",O);break}else switch(O){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",O);break}y=null,b=null,S=null,x=null,M.set(0,0,0),D=0,g=O,A=Pe}return}ge=ge||$,xe=xe||ie,Ve=Ve||le,($!==_||ge!==T)&&(i.blendEquationSeparate(nt[$],nt[ge]),_=$,T=ge),(ie!==y||le!==b||xe!==S||Ve!==x)&&(i.blendFuncSeparate($t[ie],$t[le],$t[xe],$t[Ve]),y=ie,b=le,S=xe,x=Ve),(se.equals(M)===!1||Ke!==D)&&(i.blendColor(se.r,se.g,se.b,Ke),M.copy(se),D=Ke),g=O,A=!1}function Yn(O,$){O.side===wt?Oe(i.CULL_FACE):oe(i.CULL_FACE);let ie=O.side===Cn;$&&(ie=!ie),Ft(ie),O.blending===Ar&&O.transparent===!1?Ut(Hs):Ut(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let le=O.stencilWrite;o.setTest(le),le&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),On(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function ii(O){O!==Ed?(oe(i.CULL_FACE),O!==N&&(O===lh?i.cullFace(i.BACK):O===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),N=O}function fn(O){O!==B&&(R&&i.lineWidth(O),B=O)}function On(O,$,ie){O?(oe(i.POLYGON_OFFSET_FILL),(C!==$||P!==ie)&&(C=$,P=ie,a.getReversed()&&($=-$,ie=-ie),i.polygonOffset($,ie))):Oe(i.POLYGON_OFFSET_FILL)}function Zn(O){O?oe(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function $n(O){O===void 0&&(O=i.TEXTURE0+U-1),X!==O&&(i.activeTexture(O),X=O)}function H(O,$,ie){ie===void 0&&(X===null?ie=i.TEXTURE0+U-1:ie=X);let le=Q[ie];le===void 0&&(le={type:void 0,texture:void 0},Q[ie]=le),(le.type!==O||le.texture!==$)&&(X!==ie&&(i.activeTexture(ie),X=ie),i.bindTexture(O,$||be[O]),le.type=O,le.texture=$)}function Jn(){let O=Q[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function de(){try{i.texSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function tn(){try{i.texSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function G(){try{i.texImage2D(...arguments)}catch(O){Ge("WebGLState:",O)}}function ne(){try{i.texImage3D(...arguments)}catch(O){Ge("WebGLState:",O)}}function j(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function he(O,$){u[O]!==$&&(i.pixelStorei(O,$),u[O]=$)}function fe(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function J(O){ee.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ee.copy(O))}function K(O,$){let ie=l.get($);ie===void 0&&(ie=new WeakMap,l.set($,ie));let le=ie.get(O);le===void 0&&(le=i.getUniformBlockIndex($,O.name),i.uniformBlockBinding($,le,le),ie.set(O,le))}function ue(O,$,ie){let ge=l.get($).get(O);c[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),c[ge]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,Q={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,y=null,b=null,T=null,S=null,x=null,M=new Ze(0,0,0),D=0,A=!1,L=null,N=null,B=null,C=null,P=null,Y.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Oe,bindFramebuffer:St,getBoundFramebuffer:De,drawBuffers:st,useProgram:Ct,setBlending:Ut,setMaterial:Yn,setFlipSided:Ft,setCullFace:ii,setLineWidth:fn,setPolygonOffset:On,setScissorTest:Zn,activeTexture:$n,bindTexture:H,unbindTexture:Jn,compressedTexImage2D:Ot,compressedTexImage3D:Bt,texImage2D:G,texImage3D:ne,pixelStorei:he,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:I,texStorage3D:w,texSubImage2D:de,texSubImage3D:tn,compressedTexSubImage2D:He,compressedTexSubImage3D:qe,scissor:fe,viewport:J,reset:we}}function r_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):ia("canvas")}function _(I,w,G){let ne=1,j=qe(I);if((j.width>G||j.height>G)&&(ne=G/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(ne*j.width),fe=Math.floor(ne*j.height);d===void 0&&(d=g(he,fe));let J=w?g(he,fe):d;return J.width=he,J.height=fe,J.getContext("2d").drawImage(I,0,0,he,fe),ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+fe+")."),J}else return"data"in I&&ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function y(I){return I.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,w,G,ne,j,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),G===i.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),w===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),G===i.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),G===i.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let K=he?ta:ct.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===Mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),G===i.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(I,w){let G;return I?w===null||w===Dn||w===Gs?G=i.DEPTH24_STENCIL8:w===In?G=i.DEPTH32F_STENCIL8:w===Rr&&(G=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===Gs?G=i.DEPTH_COMPONENT24:w===In?G=i.DEPTH_COMPONENT32F:w===Rr&&(G=i.DEPTH_COMPONENT16),G}function M(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dt&&I.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function D(I){let w=new WeakRef(I);n.get(I).__ref=w,m.add(w),v.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function L(I){B(I.target)}function N(I){C(I.target)}function B(I){I.removeEventListener("dispose",L),A(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",N),A(I),V(I)}function P(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):B(w))}m.clear(),u.clear()}function U(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,ne=f.get(G);if(ne){let j=ne[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(I),Object.keys(ne).length===0&&f.delete(G)}n.remove(I)}function R(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,ne=f.get(G);delete ne[w.__cacheKey],a.memory.textures--}function V(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&B(G),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let he=0;he<w.__webglFramebuffer[j].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[j][he]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=I.textures;for(let j=0,he=ne.length;j<he;j++){let fe=n.get(ne[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(I)}let k=0;function X(){k=0}function Q(){return k}function re(I){k=I}function Se(){let I=k;return I>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ee(I,w){let G=n.get(I);if(I.isVideoTexture&&tn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ne=I.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function ce(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ut(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function be(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ut(G,I,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function oe(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Yn(G,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Oe={[Ki]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},St={[Dt]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[qd]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},De={[Jd]:i.NEVER,[Ph]:i.ALWAYS,[Kd]:i.LESS,[Ch]:i.LEQUAL,[Qd]:i.EQUAL,[Ih]:i.GEQUAL,[jd]:i.GREATER,[ef]:i.NOTEQUAL};function st(I,w){let G=w.magFilter,ne=w.minFilter;if(w.type===In&&w.format!==Ci&&w.format!==zi&&e.has("OES_texture_float_linear")===!1&&((G!==Dt||ne!==Dt&&ne!==pl)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Dt,ne=ne!==Dt&&ne!==sn&&w.mipmaps.length>0?pl:Dt),i.texParameteri(I,i.TEXTURE_WRAP_S,Oe[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Oe[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Oe[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,St[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,St[ne]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,De[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dt||w.minFilter!==Mh&&w.minFilter!==di||w.type===In&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),D(w));let ne=w.source,j=f.get(ne);j===void 0&&(j={},f.set(ne,j));let he=Y(w);if(he!==I.__cacheKey){j[he]===void 0&&(j[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[he].usedTimes++;let fe=j[I.__cacheKey];fe!==void 0&&(j[I.__cacheKey].usedTimes--,fe.usedTimes===0&&R(w)),I.__cacheKey=he,I.__webglTexture=j[he].texture}return G}function nt(I,w,G){return Math.floor(Math.floor(I/G)/w)}function $t(I,w,G,ne){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ne,w.data);else{he.sort((we,O)=>we.start-O.start);let fe=0;for(let we=1;we<he.length;we++){let O=he[fe],$=he[we],ie=O.start+O.count,le=nt($.start,w.width,4),ge=nt(O.start,w.width,4);$.start<=ie+1&&le===ge&&nt($.start+$.count-1,w.width,4)===le?O.count=Math.max(O.count,$.start+$.count-O.start):(++fe,he[fe]=$)}he.length=fe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let we=0,O=he.length;we<O;we++){let $=he[we],ie=Math.floor($.start/4),le=Math.ceil($.count/4),ge=ie%w.width,xe=Math.floor(ie/w.width),Ve=le,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ge,xe,Ve,se,G,ne,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function Ut(I,w,G){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let j=Ct(I,w),he=w.source;t.bindTexture(ne,I.__webglTexture,i.TEXTURE0+G);let fe=n.get(he);if(he.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let se=ct.getPrimaries(ct.workingColorSpace),Ke=w.colorSpace===is?null:ct.getPrimaries(w.colorSpace),Pe=w.colorSpace===is||se===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=_(w.image,!1,s.maxTextureSize);K=He(w,K);let ue=r.convert(w.format,w.colorSpace),we=r.convert(w.type),O=S(w.internalFormat,ue,we,w.normalized,w.colorSpace,w.isVideoTexture);st(ne,w);let $,ie=w.mipmaps,le=w.isVideoTexture!==!0,ge=fe.__version===void 0||j===!0,xe=he.dataReady,Ve=M(w,K);if(w.isDepthTexture)O=x(w.format===zi,w.type),ge&&(le?t.texStorage2D(i.TEXTURE_2D,1,O,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,O,K.width,K.height,0,ue,we,null));else if(w.isDataTexture)if(ie.length>0){le&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,O,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)$=ie[se],le?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,we,$.data):t.texImage2D(i.TEXTURE_2D,se,O,$.width,$.height,0,ue,we,$.data);w.generateMipmaps=!1}else le?(ge&&t.texStorage2D(i.TEXTURE_2D,Ve,O,K.width,K.height),xe&&$t(w,K,ue,we)):t.texImage2D(i.TEXTURE_2D,0,O,K.width,K.height,0,ue,we,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,O,ie[0].width,ie[0].height,K.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if($=ie[se],w.format!==Wn)if(ue!==null)if(le){if(xe)if(w.layerUpdates.size>0){let Pe=zh($.width,$.height,w.format,w.type);for(let ve of w.layerUpdates){let je=$.data.subarray(ve*Pe/$.data.BYTES_PER_ELEMENT,(ve+1)*Pe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,$.width,$.height,1,ue,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,ue,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,O,$.width,$.height,K.depth,0,$.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,ue,we,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,O,$.width,$.height,K.depth,0,ue,we,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(i.TEXTURE_2D,Ve,O,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)$=ie[se],w.format!==Wn?ue!==null?le?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,$.data):t.compressedTexImage2D(i.TEXTURE_2D,se,O,$.width,$.height,0,$.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,we,$.data):t.texImage2D(i.TEXTURE_2D,se,O,$.width,$.height,0,ue,we,$.data)}else if(w.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,O,K.width,K.height,K.depth),xe)if(w.layerUpdates.size>0){let se=zh(K.width,K.height,w.format,w.type);for(let Ke of w.layerUpdates){let Pe=K.data.subarray(Ke*se/K.data.BYTES_PER_ELEMENT,(Ke+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,K.width,K.height,1,ue,we,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,we,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,K.width,K.height,K.depth,0,ue,we,K.data);else if(w.isData3DTexture)le?(ge&&t.texStorage3D(i.TEXTURE_3D,Ve,O,K.width,K.height,K.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,we,K.data)):t.texImage3D(i.TEXTURE_3D,0,O,K.width,K.height,K.depth,0,ue,we,K.data);else if(w.isFramebufferTexture){if(ge)if(le)t.texStorage2D(i.TEXTURE_2D,Ve,O,K.width,K.height);else{let se=K.width,Ke=K.height;for(let Pe=0;Pe<Ve;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,O,se,Ke,0,ue,we,null),se>>=1,Ke>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),u.add(w),se.onpaint=je=>{let Kt=je.changedElements;for(let si of u)Kt.includes(si.image)&&(si.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(K)}catch(je){if(je.name!=="InvalidStateError")throw je;se.requestPaint();return}let Pe=Math.ceil(Ke.width),ve=Math.ceil(Ke.height);if(Pe===0||ve===0)return;(ge||I.__width!==Pe||I.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Pe,I.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Pe,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&ge){let se=qe(ie[0]);t.texStorage2D(i.TEXTURE_2D,Ve,O,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)$=ie[se],le?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue,we,$):t.texImage2D(i.TEXTURE_2D,se,O,ue,we,$);w.generateMipmaps=!1}else if(le){if(ge){let se=qe(K);t.texStorage2D(i.TEXTURE_2D,Ve,O,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,we,K)}else t.texImage2D(i.TEXTURE_2D,0,O,ue,we,K);y(w)&&w.mipmapsAutoUpdate===!0&&b(ne),fe.__version=he.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Yn(I,w,G){if(w.image.length!==6)return;let ne=Ct(I,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let he=n.get(j);if(j.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);let fe=ct.getPrimaries(ct.workingColorSpace),J=w.colorSpace===is?null:ct.getPrimaries(w.colorSpace),K=w.colorSpace===is||fe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,O=[];for(let ve=0;ve<6;ve++)!ue&&!we?O[ve]=_(w.image[ve],!0,s.maxCubemapSize):O[ve]=we?w.image[ve].image:w.image[ve],O[ve]=He(w,O[ve]);let $=O[0],ie=r.convert(w.format,w.colorSpace),le=r.convert(w.type),ge=S(w.internalFormat,ie,le,w.normalized,w.colorSpace),xe=w.isVideoTexture!==!0,Ve=he.__version===void 0||ne===!0,se=j.dataReady,Ke=M(w,$);st(i.TEXTURE_CUBE_MAP,w);let Pe;if(w.isDepthTexture){if(ge=x(w.format===zi,w.type),Ve)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,$.width,$.height,0,ie,le,null)}else if(ue){xe&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ge,$.width,$.height);for(let ve=0;ve<6;ve++){Pe=O[ve].mipmaps;for(let je=0;je<Pe.length;je++){let Kt=Pe[je];w.format!==Wn?ie!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,0,0,Kt.width,Kt.height,ie,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,ge,Kt.width,Kt.height,0,Kt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,0,0,Kt.width,Kt.height,ie,le,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je,ge,Kt.width,Kt.height,0,ie,le,Kt.data)}}}else{if(Pe=w.mipmaps,xe&&Ve){Pe.length>0&&Ke++;let ve=qe(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,O[ve].width,O[ve].height,ie,le,O[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,O[ve].width,O[ve].height,0,ie,le,O[ve].data);for(let je=0;je<Pe.length;je++){let si=Pe[je].image[ve].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,0,0,si.width,si.height,ie,le,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,ge,si.width,si.height,0,ie,le,si.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,le,O[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ie,le,O[ve]);for(let je=0;je<Pe.length;je++){let Kt=Pe[je];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,0,0,ie,le,Kt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,je+1,ge,ie,le,Kt.image[ve])}}}y(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),he.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ft(I,w,G,ne,j,he){let fe=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,fe,J,G.normalized,G.colorSpace),ue=n.get(w),we=n.get(G);if(we.__renderTarget=w,!ue.__hasExternalTextures){let O=Math.max(1,w.width>>he),$=Math.max(1,w.height>>he);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,he,K,O,$,w.depth,0,fe,J,null):t.texImage2D(j,he,K,O,$,0,fe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,we.__webglTexture,0,Bt(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ii(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ne=w.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,he=x(w.stencilBuffer,j),fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),he,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,I)}else{let ne=w.textures;for(let j=0;j<ne.length;j++){let he=ne[j],fe=r.convert(he.format,he.colorSpace),J=r.convert(he.type),K=S(he.internalFormat,fe,J,he.normalized,he.colorSpace);de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),K,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fn(I,w,G){let ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let he=ne?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||he.width!==w.width||he.height!==w.height)&&(he.width=w.width,he.height=w.height,w.depthTexture.needsUpdate=!0),ne?oe(w.depthTexture,0):ee(w.depthTexture,0);let fe=j.__webglTexture,J=Bt(w),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ue=w.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ci)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,fe,0);else if(w.depthTexture.format===zi)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=ne}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)fn(w.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?fn(w.__webglFramebuffer[0],I,0):fn(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),ii(w.__webglDepthbuffer[ne],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ii(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(I,w,G){let ne=n.get(I);w!==void 0&&Ft(ne.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&On(I)}function $n(I){let w=I.texture,G=n.get(I),ne=n.get(w);I.addEventListener("dispose",N),D(I);let j=I.textures,he=I.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(fe)for(let J=0,K=j.length;J<K;J++){let ue=n.get(j[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ue=r.convert(K.format,K.colorSpace),we=r.convert(K.type),O=S(K.internalFormat,ue,we,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),$=Bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ii(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),st(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Ft(G.__webglFramebuffer[J][K],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Ft(G.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,K=j.length;J<K;J++){let ue=j[J],we=n.get(ue),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,we.__webglTexture),st(O,ue),Ft(G.__webglFramebuffer,I,ue,i.COLOR_ATTACHMENT0+J,O,0),y(ue)&&b(O)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),st(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)Ft(G.__webglFramebuffer[K],I,w,i.COLOR_ATTACHMENT0,J,K);else Ft(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,J,0);y(w)?b(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&On(I)}function H(I){let w=I.textures;for(let G=0,ne=w.length;G<ne;G++){let j=w[G];if(y(j)&&j.mipmapsAutoUpdate===!0){let he=T(I),fe=n.get(j).__webglTexture;t.bindTexture(he,fe),b(he),t.unbindTexture()}}}let Jn=[];function Ot(I){if(I.samples>0){if(de(I)===!1){let w=I.textures,G=I.width,ne=I.height,j=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(I),J=w.length>1;if(J)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let we=n.get(w[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,G,ne,0,0,G,ne,j,i.NEAREST),c===!0&&(Jn.length=0,Jn.push(i.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Jn.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let we=n.get(w[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Bt(I){return Math.min(s.maxSamples,I.samples)}function de(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tn(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function He(I,w){let G=I.colorSpace,ne=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Fs&&G!==is&&(ct.getTransfer(G)===Mt?(ne!==Wn||j!==Gn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",G)),w}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=X,this.getTextureUnits=Q,this.setTextureUnits=re,this.setTexture2D=ee,this.setTexture2DArray=ce,this.setTexture3D=be,this.setTextureCube=oe,this.rebindTextures=Zn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=de,this.dispose=P}function a_(i,e){function t(n,s=is){let r,a=ct.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===wa||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Jl||n===Ea||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new $h,g={},_=t.getContextAttributes(),y=null,b=null,T=[],S=[],x=new Ue,M=null,D=null,A=new Rn;A.viewport=new bt;let L=new Rn;L.viewport=new bt;let N=[A,L],B=new fl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Sr,T[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Sr,T[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Sr,T[Y]=ee),ee.getHandSpace()};function U(Y){let ee=S.indexOf(Y.inputSource);if(ee===-1)return;let ce=T[ee];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,l||a),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function R(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<T.length;Y++){let ee=S[Y];ee!==null&&(S[Y]=null,T[Y].disconnect(ee))}C=null,P=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,b=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",R),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,be=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?zi:Ci,be=_.stencil?Gs:Dn);let Oe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Yt(d.textureWidth,d.textureHeight,{format:Wn,type:Gn,depthTexture:new ei(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Yt(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Y){for(let ee=0;ee<Y.removed.length;ee++){let ce=Y.removed[ee],be=S.indexOf(ce);be>=0&&(S[be]=null,T[be].disconnect(ce))}for(let ee=0;ee<Y.added.length;ee++){let ce=Y.added[ee],be=S.indexOf(ce);if(be===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=S.length){S.push(ce),be=Oe;break}else if(S[Oe]===null){S[Oe]=ce,be=Oe;break}if(be===-1)break}let oe=T[be];oe&&oe.connect(ce)}}function k(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,ce=Y.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),B.near=L.near=A.near=ee,B.far=L.far=A.far=ce,(C!==B.near||P!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,P=B.far),B.layers.mask=Y.layers.mask|6,A.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let be=Y.parent,oe=B.cameras;k(B,be);for(let Oe=0;Oe<oe.length;Oe++)k(oe[Oe],be);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,B,be)};function X(Y,ee,ce){ce===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Y){return g[Y]};let Q=null;function re(Y,ee){if(h=ee.getViewerPose(l||a),m=ee,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let be=!1;ce.length!==B.cameras.length&&(B.cameras.length=0,be=!0);for(let De=0;De<ce.length;De++){let st=ce[De],Ct=null;if(f!==null)Ct=f.getViewport(st);else{let $t=u.getViewSubImage(d,st);Ct=$t.viewport,De===0&&(e.setRenderTargetTextures(b,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(b))}let nt=N[De];nt===void 0&&(nt=new Rn,nt.layers.enable(De),nt.viewport=new bt,N[De]=nt),nt.matrix.fromArray(st.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(st.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),De===0&&(B.matrix.copy(nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),be===!0&&B.cameras.push(nt)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let De=u.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<ce.length;De++){let st=ce[De].camera;if(st){let Ct=g[st];Ct||(Ct=new da,g[st]=Ct);let nt=u.getCameraImage(st);Ct.sourceTexture=nt}}}}for(let ce=0;ce<T.length;ce++){let be=S[ce],oe=T[ce];be!==null&&oe!==void 0&&oe.update(be,ee,l||a)}Q&&Q(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let Se=new Pf;Se.setAnimationLoop(re),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},c_=new Be,Hf=new Xe;Hf.set(-1,0,0,0,1,0,0,0,1);function h_(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Fh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,b=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,e,t,n){let s={},r={};function a(_,y){let b=y.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,y){let b=s[_.id];b===void 0&&(m(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let y=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=b.length;S<x;S++){let M=b[S];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)h(M[D],S,D,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,b,T){if(d(_,y,b,T)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let A=x[D],L=v(A,!0);u(A,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function d(_,y,b,T){let S=_.value,x=y+"_"+b;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let M=T[x],D=!1;for(let A=0;A<S.length;A++)f(S[A],M,A)===!0&&(D=!0);return D}return f(S,T,x)}function f(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{let T=y[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let y=_.uniforms,b=0,T=16;for(let x=0,M=y.length;x<M;x++){let D=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,L=D.length;A<L;A++){let N=D[A],B=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(y[x])||Array.isArray(N.value),P=b;for(let R=0,V=B.length;R<V;R++){let k=B[R],X=v(k,C),Q=b%T,re=Q%X.boundary,Se=Q+re;b+=re,Se!==0&&T-Se<X.storage&&(b+=T-Se),R===0&&(P=b),b+=X.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((b-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}let S=b%T;return S>0&&(b+=T-S),_.__size=b,_.__cache={},this}function v(_,y){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function f_(){return ki===null&&(ki=new ji(d_,16,16,_s,rn),ki.name="DFG_LUT",ki.minFilter=sn,ki.magFilter=sn,ki.wrapS=Ai,ki.wrapT=Ai,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var sc=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([Ml,yl,_l]),g=new Set([Gn,Dn,Rr,Gs,gl,xl]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,B=null,C=null,P=null;this._outputColorSpace=kn;let U=0,R=0,V=null,k=-1,X=null,Q=new bt,re=new bt,Se=null,Y=new Ze(0),ee=0,ce=t.width,be=t.height,oe=1,Oe=null,St=null,De=new bt(0,0,ce,be),st=new bt(0,0,ce,be),Ct=!1,nt=new zs,$t=new qo,Ut=!1,Yn=!1,Ft=new Be,ii=new F,fn=new bt,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function $n(){return V===null?oe:1}let H=n;function Jn(E,z){return t.getContext(E,z)}let Ot,Bt,de,tn,He,qe,I,w,G,ne,j,he,fe,J,K,ue,we,O,$,ie,le,ge,xe;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),H===null){let z="webgl2";if(H=Jn(z,E),H===null)throw Jn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(E){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ge("WebGLRenderer: "+E.message),E}function Ve(){Ot=new wx(H),Ot.init(),le=new a_(H,Ot),Bt=new fx(H,Ot,e,le),de=new s_(H,Ot),Bt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),B=H.createFramebuffer(),C=H.createFramebuffer(),P=H.createFramebuffer(),tn=new Ax(H),He=new Wv,qe=new r_(H,Ot,de,He,Bt,le,tn),I=new bx(A),w=new Tm(H),ge=new ux(H,w),G=new Ex(H,w,tn,ge),ne=new Cx(H,G,w,ge,tn),O=new Rx(H,Bt,qe),K=new px(He),j=new Gv(A,I,Ot,Bt,ge,K),he=new h_(A,He),fe=new qv,J=new Qv(Ot),we=new hx(A,I,de,ne,m,c),ue=new i_(A,ne,Bt),xe=new u_(H,tn,Bt,de),$=new dx(H,Ot,tn),ie=new Tx(H,Ot,tn),tn.programs=j.programs,A.capabilities=Bt,A.extensions=Ot,A.properties=He,A.renderLists=fe,A.shadowMap=ue,A.state=de,A.info=tn}v!==Gn&&(D=new Px(v,t.width,t.height,o,s,r));let se=new Jh(A,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(E){E===void 0||E===oe||(oe=E,this.setSize(ce,be,!1))},this.getSize=function(E){return E.set(ce,be)},this.setSize=function(E,z,Z=!0){if(se.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=E,be=z,t.width=Math.floor(E*oe),t.height=Math.floor(z*oe),Z===!0&&(t.style.width=E+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ce*oe,be*oe).floor()},this.setDrawingBufferSize=function(E,z,Z){ce=E,be=z,oe=Z,t.width=Math.floor(E*Z),t.height=Math.floor(z*Z),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===Gn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,z,Z,W){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,z,Z,W),de.viewport(Q.copy(De).multiplyScalar($n()).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,z,Z,W){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,z,Z,W),de.scissor(re.copy(st).multiplyScalar($n()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(E){de.setScissorTest(Ct=E)},this.setOpaqueSort=function(E){Oe=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Z=!0){let W=0;if(E){let q=!1;if(V!==null){let pe=V.texture.format;q=p.has(pe)}if(q){let pe=V.texture.type,Ee=g.has(pe),me=we.getClearColor(),ye=we.getClearAlpha(),Ne=me.r,We=me.g,lt=me.b;Ee?(_[0]=Ne,_[1]=We,_[2]=lt,_[3]=ye,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=Ne,y[1]=We,y[2]=lt,y[3]=ye,H.clearBufferiv(H.COLOR,0,y))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),D!==null&&D.dispose(),we.dispose(),fe.dispose(),J.dispose(),qe.dispose(),He.dispose(),I.dispose(),ne.dispose(),G.dispose(),ge.dispose(),xe.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Du),se.removeEventListener("sessionend",Nu),Rs.stop()};function Ke(E){E.preventDefault(),Dh("WebGLRenderer: Context Lost."),L=!0}function Pe(){Dh("WebGLRenderer: Context Restored."),L=!1;let E=tn.autoReset,z=ue.enabled,Z=ue.autoUpdate,W=ue.needsUpdate,q=ue.type;Ve(),tn.autoReset=E,ue.enabled=z,ue.autoUpdate=Z,ue.needsUpdate=W,ue.type=q}function ve(E){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let z=E.target;z.removeEventListener("dispose",je),Kt(z)}function Kt(E){si(E),He.remove(E)}function si(E){let z=He.get(E).programs;z!==void 0&&(z.forEach(function(Z){j.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,W,q,pe){z===null&&(z=On);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=Up(E,z,Z,W,q);de.setMaterial(W,Ee);let ye=Z.index,Ne=1;if(W.wireframe===!0){if(ye=G.getWireframeAttribute(Z),ye===void 0)return;Ne=2}let We=Z.drawRange,lt=Z.attributes.position,Ce=We.start*Ne,rt=(We.start+We.count)*Ne;pe!==null&&(Ce=Math.max(Ce,pe.start*Ne),rt=Math.min(rt,(pe.start+pe.count)*Ne)),ye!==null?(Ce=Math.max(Ce,0),rt=Math.min(rt,ye.count)):lt!=null&&(Ce=Math.max(Ce,0),rt=Math.min(rt,lt.count));let qt=rt-Ce;if(qt<0||qt===1/0)return;ge.setup(q,W,me,Z,ye);let It,Tt=$;if(ye!==null&&(It=w.get(ye),Tt=ie,Tt.setIndex(It)),q.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*$n()),Tt.setMode(H.LINES)):Tt.setMode(H.TRIANGLES);else if(q.isLine){let vn=W.linewidth;vn===void 0&&(vn=1),de.setLineWidth(vn*$n()),q.isLineSegments?Tt.setMode(H.LINES):q.isLineLoop?Tt.setMode(H.LINE_LOOP):Tt.setMode(H.LINE_STRIP)}else q.isPoints?Tt.setMode(H.POINTS):q.isSprite&&Tt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Te=q._multiDrawCounts,An=q._multiDrawCount,_t=ye?w.get(ye).bytesPerElement:1,Cs=He.get(W).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)Cs.setValue(H,"_gl_DrawID",_n),Tt.render(vn[_n]/_t,Te[_n])}else if(q.isInstancedMesh)Tt.renderInstances(Ce,qt,q.count);else if(Z.isInstancedBufferGeometry){let vn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,vn);Tt.renderInstances(Ce,qt,Te)}else Tt.render(Ce,qt)};function Lu(E,z,Z,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),Ut===!0&&K.setState(E,Z,!1),E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,qr(E,z,W),E.side=Fi,E.needsUpdate=!0,qr(E,z,W),E.side=wt):qr(E,z,W)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,z,Z),S=J.get(Z),S.init(z),M.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Yn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Yn),Ut===!0&&K.setGlobalState(this.clippingPlanes,z),N!==null&&ue.render(S.state.shadowsArray,Z,z);let W=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let me=pe[Ee];Lu(me,Z,z,q),W.add(me)}else Lu(pe,Z,z,q),W.add(pe)}),S=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,z,Z=null){let W=this.compile(E,z,Z);return new Promise(q=>{function pe(){if(W.forEach(function(Ee){let ye=He.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&W.delete(Ee)}),W.size===0){q(E);return}setTimeout(pe,10)}Ot.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Tc=null;function Dp(E){Tc&&Tc(E)}function Du(){Rs.stop()}function Nu(){Rs.start()}let Rs=new Pf;Rs.setAnimationLoop(Dp),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(E){Tc=E,se.setAnimationLoop(E),E===null?Rs.stop():Rs.start()},se.addEventListener("sessionstart",Du),se.addEventListener("sessionend",Nu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,z);let Z=se.enabled===!0&&se.isPresenting===!0,W=D!==null&&(V===null||Z)&&D.begin(A,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,V),S=J.get(E,M.length),S.init(z),S.state.textureUnits=qe.getTextureUnits(),M.push(S),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?$t.setFromArrayCamera(z):nt.setFromProjectionMatrix(Ft,Qn,z.reversedDepth),Yn=this.localClippingEnabled,Ut=K.init(this.clippingPlanes,Yn),T=fe.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&Ac(Ee,z,-1/0,A.sortObjects)}Ac(E,z,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Oe,St),Zn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Zn&&we.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&K.beginShadows();let q=S.state.shadowsArray;if(ue.render(q,E,z),Ut===!0&&K.endShadows(),(W&&D.hasRenderPass())===!1){let Ee=T.opaque,me=T.transmissive;if(S.setupLights(),z.isArrayCamera){let ye=z.cameras;if(me.length>0)for(let Ne=0,We=ye.length;Ne<We;Ne++){let lt=ye[Ne];Fu(Ee,me,E,lt)}Zn&&we.render(E);for(let Ne=0,We=ye.length;Ne<We;Ne++){let lt=ye[Ne];Uu(T,E,lt,lt.viewport)}}else me.length>0&&Fu(Ee,me,E,z),Zn&&we.render(E),Uu(T,E,z)}V!==null&&R===0&&(qe.updateMultisampleRenderTarget(V),qe.updateRenderTargetMipmap(V)),W&&D.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),ge.resetDefaultState(),k=-1,X=null,M.pop(),M.length>0?(S=M[M.length-1],qe.setTextureUnits(S.state.textureUnits),Ut===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function Ac(E,z,Z,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ee=z.isArrayCamera?$t:nt;if(!E.frustumCulled||E.intersectsFrustum(Ee)){W&&fn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let me=ne.update(E),ye=E.material;ye.visible&&T.push(E,me,ye,Z,fn.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ee=z.isArrayCamera?$t:nt;if(!E.frustumCulled||E.intersectsFrustum(Ee)){let me=ne.update(E),ye=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),fn.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),fn.copy(me.boundingSphere.center)),fn.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(ye)){let Ne=me.groups;for(let We=0,lt=Ne.length;We<lt;We++){let Ce=Ne[We],rt=ye[Ce.materialIndex];rt&&rt.visible&&T.push(E,me,rt,Z,fn.z,Ce,z)}}else ye.visible&&T.push(E,me,ye,Z,fn.z,null,z)}}}let pe=E.children;for(let Ee=0,me=pe.length;Ee<me;Ee++)Ac(pe[Ee],z,Z,W)}function Uu(E,z,Z,W){let{opaque:q,transmissive:pe,transparent:Ee}=E;S.setupLightsView(Z),Ut===!0&&K.setGlobalState(A.clippingPlanes,Z),W&&de.viewport(Q.copy(W)),q.length>0&&Qa(q,z,Z),pe.length>0&&Qa(pe,z,Z),Ee.length>0&&Qa(Ee,z,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Fu(E,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ce=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Yt(1,1,{generateMipmaps:!0,type:Ce?rn:Gn,minFilter:di,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let pe=S.state.transmissionRenderTarget[W.id],Ee=W.viewport||Q;pe.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),ye=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(pe),A.getClearColor(Y),ee=A.getClearAlpha(),ee<1&&A.setClearColor(16777215,.5),A.clear(),Zn&&we.render(Z);let We=A.toneMapping;A.toneMapping=Bi;let lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Ut===!0&&K.setGlobalState(A.clippingPlanes,W),Qa(E,Z,W),qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let rt=0,qt=z.length;rt<qt;rt++){let It=z[rt],{object:Tt,geometry:vn,material:Te,group:An}=It;if(Te.side===wt&&Tt.layers.test(W.layers)){let _t=Te.side;Te.side=Cn,Te.needsUpdate=!0,Ou(Tt,Z,W,vn,Te,An),Te.side=_t,Te.needsUpdate=!0,Ce=!0}}Ce===!0&&(qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe))}A.setRenderTarget(me,ye,Ne),A.setClearColor(Y,ee),lt!==void 0&&(W.viewport=lt),A.toneMapping=We}function Qa(E,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,pe=E.length;q<pe;q++){let Ee=E[q],{object:me,geometry:ye,group:Ne}=Ee,We=Ee.material;We.allowOverride===!0&&W!==null&&(We=W),me.layers.test(Z.layers)&&Ou(me,z,Z,ye,We,Ne)}}function Ou(E,z,Z,W,q,pe){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(A,z,Z,W,q,pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,z,Z,W,E,pe),q.transparent===!0&&q.side===wt&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,A.renderBufferDirect(Z,z,W,q,E,pe),q.side=Fi,q.needsUpdate=!0,A.renderBufferDirect(Z,z,W,q,E,pe),q.side=wt):A.renderBufferDirect(Z,z,W,q,E,pe),E.onAfterRender(A,z,Z,W,q,pe)}function Bu(E){let z=0;for(let Z of E)Z.texture!==null&&z++;return z}function qr(E,z,Z){z.isScene!==!0&&(z=On);let W=He.get(E),q=S.state.lights,pe=S.state.shadowsArray,Ee=q.state.version,me=j.getParameters(E,q.state,pe,z,Z,S.state.lightProbeGridArray),ye=j.getProgramCacheKey(me),Ne=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=I.get(E.envMap||W.environment,We),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",je),Ne=new Map,W.programs=Ne,W.programVariants=new Map);let lt=Ne.get(ye);if(lt!==void 0){if(W.currentProgram===lt&&W.lightsStateVersion===Ee)return ku(E,me),lt}else me.uniforms=j.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,me),E.onBeforeCompile(me,A),lt=j.acquireProgram(me,ye),Ne.set(ye,lt),W.uniforms=me.uniforms;let Ce=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=K.uniform),ku(E,me),W.needsLights=Op(E),W.lightsStateVersion=Ee,W.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Bu(S.state.lightProbeGridArray),W.currentProgram=lt,W.uniformsList=null,lt}function Np(E,z,Z,W,q){let pe=He.get(E),Ee=pe.currentProgram.id+","+W+","+q,me=pe.programVariants.get(Ee);return me===void 0?(me=qr(E,z,Z),pe.programVariants.set(Ee,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=q),me}function zu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ku(E,z){let Z=He.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Up(E,z,Z,W,q){z.isScene!==!0&&(z=On),qe.resetTextureUnits();let pe=z.fog,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,me=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ct.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=I.get(W.envMap||Ee,ye),We=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,lt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,It=Bi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(It=A.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vn=Tt!==void 0?Tt.length:0,Te=He.get(W),An=S.state.lights;if(Ut===!0&&(Yn===!0||E!==X)){let Pt=E===X&&W.id===k;K.setState(W,E,Pt)}let _t=!1,Cs=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==An.state.version||q.isBatchedMesh&&Te.batching===!1||!q.isBatchedMesh&&Te.batching===!0||q.isBatchedMesh&&Te.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Te.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Te.instancing===!1||!q.isInstancedMesh&&Te.instancing===!0||q.isSkinnedMesh&&Te.skinning===!1||!q.isSkinnedMesh&&Te.skinning===!0||q.isInstancedMesh&&Te.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Te.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Te.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Te.instancingMorph===!1&&q.morphTexture!==null||Te.envMap!==Ne||W.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==We||Te.vertexTangents!==lt||Te.morphTargets!==Ce||Te.morphNormals!==rt||Te.morphColors!==qt||Te.morphTargetsCount!==vn||Te.numLightProbeGrids!==Bu(S.state.lightProbeGridArray)?_t=!0:(Te.outputColorSpace!==me||Te.toneMapping!==It)&&(Cs=!0):(_t=!0,Te.__version=W.version);let _n=Te.currentProgram;(_t===!0||Cs===!0)&&(_n=Cs===!0?Np(W,z,q,me,It):qr(W,z,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,_n,Te));let ja=!1,cs=!1,Is=!1,mt=_n.getUniforms(),hn=Te.uniforms;if(de.useProgram(_n.program)&&(ja=!0,cs=!0,Is=!0),W.id!==k&&(k=W.id,cs=!0),ja||X!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",E.projectionMatrix),mt.setValue(H,"viewMatrix",E.matrixWorldInverse);let nn=mt.map.cameraPosition;nn!==void 0&&nn.setValue(H,ii.setFromMatrixPosition(E.matrixWorld)),Bt.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,cs=!0,Is=!0)}if(Te.needsLights&&(An.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",An.state.sunShadowMap,qe),An.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",An.state.directionalShadowMap,qe),An.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",An.state.spotShadowMap,qe),An.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",An.state.pointShadowMap,qe)),q.isSkinnedMesh){mt.setOptional(H,q,"bindMatrix"),mt.setOptional(H,q,"bindMatrixInverse");let Pt=q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),mt.setValue(H,"boneTexture",Pt.boneTexture,qe))}q.isBatchedMesh&&(mt.setOptional(H,q,"batchingTexture"),mt.setValue(H,"batchingTexture",q._matricesTexture,qe),mt.setOptional(H,q,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",q._indirectTexture,qe),mt.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",q._colorsTexture,qe));let ri=Z.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&O.update(q,Z,_n),(cs||Te.receiveShadow!==q.receiveShadow)&&(Te.receiveShadow=q.receiveShadow,mt.setValue(H,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(hn.envMapIntensity.value=z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=f_()),cs){if(mt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&Fp(hn,Is),pe&&W.fog===!0&&he.refreshFogUniforms(hn,pe),he.refreshMaterialUniforms(hn,W,oe,be,S.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Pt=b,nn=0;for(let wi of S.state.lightProbeGridArray)wi.texture!==null&&(Pt.textures[nn]=wi.texture,Pt.min[nn]=wi.boundingBox.min,Pt.max[nn]=wi.boundingBox.max,Pt.resolution[nn]=wi.resolution,Pt.intensity[nn]=wi.intensity,nn++);for(let wi in Pt)Pt[wi].length=nn;hn.probesSH.value=Pt.textures,hn.probesMin.value=Pt.min,hn.probesMax.value=Pt.max,hn.probesResolution.value=Pt.resolution,hn.probesIntensity.value=Pt.intensity}Cr.upload(H,zu(Te),hn,qe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(H,zu(Te),hn,qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(H,"center",q.center),mt.setValue(H,"modelViewMatrix",q.modelViewMatrix),mt.setValue(H,"normalMatrix",q.normalMatrix),mt.setValue(H,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Pt=W.uniformsGroups;for(let nn=0,wi=Pt.length;nn<wi;nn++){let Vu=Pt[nn];xe.update(Vu,_n),xe.bind(Vu,_n)}}return _n}function Fp(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Op(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,z,Z){let W=He.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=z,He.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Z=He.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Z=0){V=E,U=z,R=Z;let W=null,q=!1,pe=!1;if(E){let me=He.get(E);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(H.FRAMEBUFFER,me.__webglFramebuffer),Q.copy(E.viewport),re.copy(E.scissor),Se=E.scissorTest,de.viewport(Q),de.scissor(re),de.setScissorTest(Se),k=-1;return}else if(me.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(me.__hasExternalTextures)qe.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(me.__boundDepthTexture!==We){if(We!==null&&He.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let ye=E.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);let Ne=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?W=Ne[z][Z]:W=Ne[z],q=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?W=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[Z]:W=Ne,Q.copy(E.viewport),re.copy(E.scissor),Se=E.scissorTest}else Q.copy(De).multiplyScalar(oe).round(),re.copy(st).multiplyScalar(oe).round(),Se=Ct;if(Z!==0&&(W=B),de.bindFramebuffer(H.FRAMEBUFFER,W)&&de.drawBuffers(E,W),de.viewport(Q),de.scissor(re),de.setScissorTest(Se),q){let me=He.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,Z)}else if(pe){let me=z;for(let ye=0;ye<E.textures.length;ye++){let Ne=He.get(E.textures[ye]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ye,Ne.__webglTexture,Z,me)}}else if(E!==null&&Z!==0){let me=He.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,me.__webglTexture,Z)}k=-1};function Hu(E){let z=He.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Bt.textureFormatReadable(E.format),z.__typeReadable=Bt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Z,W,q,pe,Ee,me=0){if(!(E&&E.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ne=de.getBoundFramebuffer(H.READ_FRAMEBUFFER);de.bindFramebuffer(H.READ_FRAMEBUFFER,ye);try{let We=E.textures[me],lt=We.format,Ce=We.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let rt=Hu(We);if(rt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&Z>=0&&Z<=E.height-q&&H.readPixels(z,Z,W,q,le.convert(lt),le.convert(Ce),pe)}finally{de.bindFramebuffer(H.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,W,q,pe,Ee,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye)if(z>=0&&z<=E.width-W&&Z>=0&&Z<=E.height-q){let Ne=de.getBoundFramebuffer(H.READ_FRAMEBUFFER);de.bindFramebuffer(H.READ_FRAMEBUFFER,ye);let We=E.textures[me],lt=We.format,Ce=We.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+me);let rt=Hu(We);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.bufferData(H.PIXEL_PACK_BUFFER,pe.byteLength,H.STREAM_READ),H.readPixels(z,Z,W,q,le.convert(lt),le.convert(Ce),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);let It=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await rf(H,It,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,pe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qt),H.deleteSync(It),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(E.image.width*W),pe=Math.floor(E.image.height*W),Ee=z!==null?z.x:0,me=z!==null?z.y:0;qe.setTexture2D(E,0),de.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ee,me,q,pe),de.unbindTexture()},this.copyTextureToTexture=function(E,z,Z=null,W=null,q=0,pe=0){let Ee,me,ye,Ne,We,lt,Ce,rt,qt,It=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(Z!==null)Ee=Z.max.x-Z.min.x,me=Z.max.y-Z.min.y,ye=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,We=Z.min.y,lt=Z.isBox3?Z.min.z:0;else{let mt=Math.pow(2,-q);Ee=Math.floor(E.width*mt),me=Math.floor(E.height*mt),E.isDataArrayTexture?ye=It.depth:E.isData3DTexture?ye=Math.floor(It.depth*mt):ye=1,Ne=0,We=0,lt=0}W!==null?(Ce=W.x,rt=W.y,qt=W.z):(Ce=0,rt=0,qt=0);let Tt=le.convert(z.format),vn=le.convert(z.type),Te;z.isData3DTexture?(qe.setTexture3D(z,0),Te=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),Te=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),Te=H.TEXTURE_2D),de.activeTexture(H.TEXTURE0),de.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let An=de.getParameter(H.UNPACK_ROW_LENGTH),_t=de.getParameter(H.UNPACK_IMAGE_HEIGHT),Cs=de.getParameter(H.UNPACK_SKIP_PIXELS),_n=de.getParameter(H.UNPACK_SKIP_ROWS),ja=de.getParameter(H.UNPACK_SKIP_IMAGES);de.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),de.pixelStorei(H.UNPACK_SKIP_ROWS,We),de.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);let cs=E.isDataArrayTexture||E.isData3DTexture,Is=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let mt=He.get(E),hn=He.get(z),ri=He.get(mt.__renderTarget),Pt=He.get(hn.__renderTarget);de.bindFramebuffer(H.READ_FRAMEBUFFER,ri.__webglFramebuffer),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let nn=0;nn<ye;nn++)cs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(E).__webglTexture,q,lt+nn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(z).__webglTexture,pe,qt+nn)),H.blitFramebuffer(Ne,We,Ne+Ee,We+me,Ce,rt,Ce+Ee,rt+me,H.DEPTH_BUFFER_BIT,H.NEAREST);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||He.has(E)){let mt=He.get(E),hn=He.get(z);de.bindFramebuffer(H.READ_FRAMEBUFFER,C),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let ri=0;ri<ye;ri++)cs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,q,lt+ri):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,q),Is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,hn.__webglTexture,pe,qt+ri):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,hn.__webglTexture,pe),q!==0?H.blitFramebuffer(Ne,We,Ne+Ee,We+me,Ce,rt,Ce+Ee,rt+me,H.COLOR_BUFFER_BIT,H.NEAREST):Is?H.copyTexSubImage3D(Te,pe,Ce,rt,qt+ri,Ne,We,Ee,me):H.copyTexSubImage2D(Te,pe,Ce,rt,Ne,We,Ee,me);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Is?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Te,pe,Ce,rt,qt,Ee,me,ye,Tt,vn,It.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Te,pe,Ce,rt,qt,It.width,It.height,ye,Tt,It.data):H.texSubImage3D(Te,pe,Ce,rt,qt,Ee,me,ye,Tt,vn,It):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,pe,Ce,rt,Ee,me,Tt,vn,It.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,pe,Ce,rt,It.width,It.height,Tt,It.data):H.texSubImage2D(H.TEXTURE_2D,pe,Ce,rt,Ee,me,Tt,vn,It);de.pixelStorei(H.UNPACK_ROW_LENGTH,An),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Cs),de.pixelStorei(H.UNPACK_SKIP_ROWS,_n),de.pixelStorei(H.UNPACK_SKIP_IMAGES,ja),pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Te),de.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){U=0,R=0,V=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};pi();pi();var Wf=[62,69,71,66],m_=[67,69,64,62];var g_={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},mi=i=>440*2**((i-69)/12),Re,oc,Da,Na,Lr,La=!1,qf=[],gi={chord:"alone",loud:0,open:500},jh=new Map,Gt=(i,e)=>{let t=new GainNode(Re,{gain:i});return e&&t.connect(e),t};function x_(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,a=Math.abs(r);return a<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((a-.7)/.27))}),t=new WaveShaperNode(Re,{curve:e});return t.connect(i),Gt(.5,t)}function v_(){Re=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Re,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(x_(Re.destination)),oc=Gt(La?0:.85,i),Da=Gt(1,oc);let e=Math.floor(Re.sampleRate*4.6),t=Re.createBuffer(2,e,Re.sampleRate);Lr=Re.createBuffer(1,Re.sampleRate*3,Re.sampleRate);let n=Lr.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let a=t.getChannelData(r),o=0;for(let c=0;c<e;c++){let l=c/Re.sampleRate;l<.018||(o+=(Math.random()*2-1-o)*(.12+.55*Math.exp(-l*1.5)),a[c]=o*Math.exp(-l*1.35)*(1-c/e))}}let s=new ConvolverNode(Re,{buffer:t});Na=Gt(1,s),s.connect(Gt(.9,oc));for(let r=0;r<7;r++){let a=Gt(0,Da);a.connect(Gt(.6,Na));let o=new BiquadFilterNode(Re,{type:"lowpass",frequency:500,Q:.3});o.connect(a);let c=[-6,5].map((l,h)=>{let u=new OscillatorNode(Re,{type:h?"triangle":"sawtooth",frequency:110,detune:l});return u.connect(Gt(h?.9:.42,o)),u.start(),u});qf.push({loud:a,filter:o,tones:c})}lc(.05)}function lc(i){if(!Re)return;let e=Array.isArray(gi.chord)?gi.chord:g_[gi.chord];qf.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:gi.loud*.055/(1+n*.28),Re.currentTime,i),t.filter.frequency.setTargetAtTime(gi.open,Re.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(mi(s),Re.currentTime,.35)})}function __(i,e){let t=`${i}:${e}`;if(jh.has(t))return jh.get(t);let n=Re.sampleRate,s=Math.round(n/mi(i)),r=Re.createBuffer(1,n*3,n),a=r.getChannelData(0),o=0;for(let c=0;c<s;c++)a[c]=o+=(Math.random()*2-1-o)*(1-e);for(let c=s;c<a.length;c++)a[c]=(a[c-s]*.5+a[c-s+1>=0?c-s+1:0]*.5)*.9965;return jh.set(t,r),r}var Xf={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},y_={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},M_={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Pa(i,e,t,n){let s=Gt(e),r=new StereoPannerNode(Re,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Da),r.connect(Gt(n,Na)),s}var Me={wake(){Re||v_(),Re.state!=="running"&&!document.hidden&&Re.resume()},get isAwake(){return!!Re&&Re.state==="running"},get inside(){return Re?{audio:Re,dry:Da,hall:Na,noise:Lr,gain:Gt}:void 0},toggle(){return La=!La,oc?.gain.setTargetAtTime(La?0:.85,Re.currentTime,.08),!La},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){gi={chord:i,loud:e,open:t},lc(n)},hush(i=.25){gi={...gi,loud:0},lc(i)},rest(){gi={...gi,loud:gi.loud*.35},lc(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!Re||Re.state!=="running")return;let c=Re.currentTime+s;if(i in Xf){let{partials:l,attack:h}=Xf[i],u=Pa(c,t,n,a);for(let[d,f,m]of l){let v=mi(e)*d;if(v>15e3)continue;let p=new OscillatorNode(Re,{frequency:v}),g=Gt(0,u),_=m*Math.min(1.4,(440/mi(e))**.35);g.gain.setValueAtTime(0,c),g.gain.linearRampToValueAtTime(f,c+h),g.gain.exponentialRampToValueAtTime(1e-4,c+h+_),p.connect(g),p.start(c),p.stop(c+h+_+.05)}}else if(i==="pluck"||i==="paper"){let l=Pa(c,t*1.5,n,a),h=new AudioBufferSourceNode(Re,{buffer:__(e,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:m}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:y_[i],v=Pa(c,t*(l?1.4:1),n,a),p=Gt(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+d),p.gain.setValueAtTime(1,c+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let g=new BiquadFilterNode(Re,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[y,b,T]of M_[o])g.connect(new BiquadFilterNode(Re,{type:"bandpass",frequency:y,Q:T})).connect(Gt(b,p));else g.connect(p);p.connect(v);let _=c+r+1.4;for(let[y,b,T]of h){let S=new OscillatorNode(Re,{type:y,frequency:mi(e)*b});if(S.connect(Gt(T,g)),f){let x=new OscillatorNode(Re,{frequency:f}),M=Gt(0,S.detune);M.gain.setValueAtTime(0,c),M.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),x.connect(M),x.start(c),x.stop(_)}S.start(c),S.stop(_)}if(m){let y=new AudioBufferSourceNode(Re,{buffer:Lr,loop:!0});y.connect(new BiquadFilterNode(Re,{type:"bandpass",frequency:mi(e)*2,Q:4})).connect(Gt(m,p)),y.start(c),y.stop(_)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let c=n?[...Wf,...m_]:Wf,l=c.map((h,u)=>u*e+(u>=4?e*.5:0));return c.forEach((h,u)=>Me.note(i,h+s,{loud:t,pan:a,wet:o,late:r+l[u],long:u%4===3?e*2.2:e*1.05})),r+l.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:c="bandpass",wet:l=.35}={}){if(!Re||Re.state!=="running")return;let h=Re.currentTime+r,u=Gt(0,Pa(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+t);let d=new BiquadFilterNode(Re,{type:c,frequency:i,Q:a});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(e,h+o+t);let f=new AudioBufferSourceNode(Re,{buffer:Lr,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+o+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Re||Re.state!=="running")return;let s=Re.currentTime+n,r=Gt(0,Pa(s,vt?e*.5:e,0,.3)),a=new OscillatorNode(Re,{frequency:mi(i)*2.4});a.frequency.setValueAtTime(mi(i)*2.4,s),a.frequency.exponentialRampToValueAtTime(mi(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(r),a.start(s),a.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:i,loud:e,pan:a},c,l=()=>{if(c||!Re)return;let h=new StereoPannerNode(Re,{pan:a});h.connect(Da),h.connect(Gt(r,Na));let u=Gt(0,h),d=new BiquadFilterNode(Re,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(Re,{buffer:Lr,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let m=new OscillatorNode(Re,{frequency:s}),v=Gt(1,h);u.disconnect(),u.connect(v),m.connect(Gt(.45,v.gain)),m.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){o={...o,...h},l(),c&&(c.level.gain.setTargetAtTime(o.loud,Re.currentTime,u),c.filter.frequency.setTargetAtTime(o.frequency,Re.currentTime,u),c.side.pan.setTargetAtTime(o.pan,Re.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Me.wake(),{capture:!0});document.addEventListener("visibilitychange",()=>Re&&void(document.hidden?Re.suspend():Re.resume()));hc();hc();var Jf={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Xs=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function Kf(i,e,t,n=()=>{}){let s=Xs("p","together-line");s.setAttribute("aria-live","polite");let r=Xs("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={...Jf.en,...t.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?o.soundOff:o.soundOn),r.setAttribute("aria-pressed",String(h))};r.onclick=()=>{e.wake(),h=e.toggle(),u()};function d(m){let[v]=m.map(p=>p.slice(0,2).toLowerCase()).filter(p=>t[p]);a=v??"en",o={...Jf[a],...t[a]},document.documentElement.lang=a,document.title=o.title??"",c&&(s.textContent=typeof o[c]=="function"?o[c](f.fill):o[c]),u(),n(a,o)}let f={fill:{},get language(){return a},of:m=>o[m],async say(m,{seconds:v,at:p="low",fill:g={}}={}){let _=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),_!==l))return;if(!(m in o))throw new Error(`No line is called ${m}`);c=m,f.fill=g;let y=typeof o[m]=="function"?o[m](g):o[m];s.dataset.at=p,s.textContent=y,s.classList.add("shown");let b=v??Math.max(3.2,1.6+y.length*.062);b!==1/0&&(await i.wait(b),_===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:m,again:v=()=>location.reload()}={}){f.hush(),e.rest?.(),await nu(i,{from:m});let p=Xs("div","together-end"),g=Xs("button","together-ask",{type:"button",textContent:o.truth}),_=Xs("button","together-again",{type:"button",textContent:o.again,hidden:!0}),y=Xs("dialog","together-truth"),b=Xs("button","together-back",{type:"button",textContent:o.back}),T=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});y.append(T,...o.truth_.map(x=>Object.assign(document.createElement("p"),{textContent:x})),b),y.setAttribute("aria-label",o.truth),p.append(g,_),document.body.append(p,y),requestAnimationFrame(()=>p.classList.add("shown"));let S=!0;g.onclick=()=>{S=!1,y.showModal(),T.focus({preventScroll:!0}),y.scrollTop=0},b.onclick=()=>y.close(),y.oncancel=x=>x.stopPropagation(),y.addEventListener("keydown",x=>x.key==="Escape"&&(x.preventDefault(),y.close())),y.onclose=()=>S=!0,_.onclick=v,await i.wait(6.5),await i.until(()=>S),f.isOver=!0,globalThis.ascent?.finished().catch(x=>console.warn(x.message)),_.hidden=!1}};for(let m of Object.values(t))m.truth_??=m.truth,delete m.truth;return globalThis.ascent?ascent.onLanguages(d):d(navigator.languages),f}pi();var iu=5,vi=i=>iu=i,ft=()=>(iu=iu*16807%2147483647)/2147483647,Ae=(i,e)=>i+(e-i)*ft(),b_=Float32Array.from({length:4096},ft),Qf=(i,e,t)=>b_[(i&15)<<8|(e&15)<<4|t&15];function pt(i,e,t){let[n,s,r]=[Math.floor(i),Math.floor(e),Math.floor(t)],[a,o,c]=[i-n,e-s,t-r];a*=a*(3-2*a),o*=o*(3-2*o),c*=c*(3-2*c);let l=(u,d)=>Qf(n,u,d)*(1-a)+Qf(n+1,u,d)*a;return((l(s,r)*(1-o)+l(s+1,r)*o)*(1-c)+(l(s,r+1)*(1-o)+l(s+1,r+1)*o)*c)*2-1}var qs=(i,e,t,n=4)=>{let s=0;for(let r=0,a=.55;r<n;r++,a*=.5)s+=a*pt(i*2**r+r*7.3,e*2**r+r*3.1,t*2**r+r*5.7);return s},Et=(i,e,t)=>{let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},uc=(i,e,t,n)=>Math.hypot(i,e,t)-n;function jt(i,e,t,n,s,r,a,o,c,l,h){let[u,d,f,m,v,p]=[i-n,e-s,t-r,a-n,o-s,c-r],g=Math.min(1,Math.max(0,(u*m+d*v+f*p)/(m*m+v*v+p*p)));return Math.hypot(u-m*g,d-v*g,f-p*g)-(l+(h-l)*g)}var Wt=(i,e,t,n,s,r)=>{let a=Math.hypot(i/n,e/s,t/r),o=Math.hypot(i/(n*n),e/(s*s),t/(r*r));return o<1e-6?-Math.min(n,s,r):a*(a-1)/o};function Rt(i,[e,t,n],[s,r,a],o,c=()=>[1,1,1]){let[l,h,u]=[s-e,r-t,a-n].map(T=>Math.ceil(T/o)+1),d=new Float32Array(l*h*u);for(let T=0,S=0;T<u;T++)for(let x=0;x<h;x++)for(let M=0;M<l;M++)d[S++]=i(e+M*o,t+x*o,n+T*o);let f=new Int32Array(d.length).fill(-1),m=[],v=[],p=[1,l,l*h];for(let T=0;T<u-1;T++)for(let S=0;S<h-1;S++)for(let x=0;x<l-1;x++){let M=x+S*l+T*l*h,[D,A,L,N]=[0,0,0,0];for(let B=0;B<3;B++)for(let C=0;C<4;C++){let[P,U]=[C&1,C>>1],R=M+P*p[(B+1)%3]+U*p[(B+2)%3],[V,k]=[d[R],d[R+p[B]]];if(V<0==k<0)continue;let X=V/(V-k),Q=[0,0,0];Q[B]=X,Q[(B+1)%3]=P,Q[(B+2)%3]=U,D+=Q[0],A+=Q[1],L+=Q[2],N++}N&&(f[M]=m.length/3,m.push(e+(x+D/N)*o,t+(S+A/N)*o,n+(T+L/N)*o))}for(let T=1;T<u-1;T++)for(let S=1;S<h-1;S++)for(let x=1;x<l-1;x++){let M=x+S*l+T*l*h;for(let D=0;D<3;D++){let[A,L]=[d[M],d[M+p[D]]];if(A<0==L<0)continue;let[N,B]=[p[(D+1)%3],p[(D+2)%3]],[C,P,U,R]=[f[M],f[M-N],f[M-N-B],f[M-B]];A<0?v.push(C,P,U,C,U,R):v.push(C,U,P,C,R,U)}}let g=new dt,_=new Float32Array(m.length),y=new Float32Array(m.length),b=o*.6;for(let T=0;T<m.length;T+=3){let[S,x,M]=[m[T],m[T+1],m[T+2]],D=[i(S+b,x,M)-i(S-b,x,M),i(S,x+b,M)-i(S,x-b,M),i(S,x,M+b)-i(S,x,M-b)],A=Math.hypot(...D)||1;_.set(D.map(L=>L/A),T),y.set(c(S,x,M),T)}return g.setAttribute("position",new Ye(new Float32Array(m),3)),g.setAttribute("normal",new Ye(_,3)),g.setAttribute("color",new Ye(y,3)),g.setIndex(v),g}function Xn(i,e={}){let t=i.map(({geometry:c,matrix:l,color:h,set:u={}})=>{let d=c.clone();return l&&d.applyMatrix4(l),{g:d,color:h,set:u}}),n=t.reduce((c,{g:l})=>c+l.getAttribute("position").count,0),s={position:new Float32Array(n*3),normal:new Float32Array(n*3),color:new Float32Array(n*3)};for(let[c,l]of Object.entries(e))s[c]=new Float32Array(n*l);let r=[],a=0;for(let{g:c,color:l,set:h}of t){let u=c.getAttribute("position").count;s.position.set(c.getAttribute("position").array,a*3),s.normal.set(c.getAttribute("normal").array,a*3);let d=c.getAttribute("color");for(let f=0;f<u;f++)s.color.set(l??[d.array[f*3],d.array[f*3+1],d.array[f*3+2]],(a+f)*3);for(let[f,m]of Object.entries(e)){let v=c.getAttribute(f);for(let p=0;p<u*m;p++)s[f][a*m+p]=v?v.array[p]:[h[f]??0].flat()[p%m]??0}for(let f=0;f<(c.index?c.index.count:u);f++)r.push(a+(c.index?c.index.array[f]:f));a+=u}let o=new dt;for(let[c,l]of Object.entries(s))o.setAttribute(c,new Ye(l,e[c]??3));return o.setIndex(r),o}var zt=(i,e,t,{turn:n=0,tilt:s=0,roll:r=0,size:a=1}={})=>new Be().compose(new F(i,e,t),new Sn().setFromEuler(new Pi(s,n,r,"YXZ")),Array.isArray(a)?new F(...a):new F(a,a,a));function _i(i,e,t,n={}){let s=i.clone();for(let[a,{size:o,data:c}]of Object.entries(n))s.setAttribute(a,new Hn(new Float32Array(c),o));let r=new Bs(s,e,t.length);return t.forEach((a,o)=>r.setMatrixAt(o,a)),r.frustumCulled=!1,r}var _c={};Wu(_c,{GLSL:()=>xc,LONG:()=>lu,bloom:()=>Gi,camera:()=>Pn,canvas:()=>sp,draw:()=>xu,isSmall:()=>ht,lens:()=>fu,matter:()=>ut,onPage:()=>U_,pictureOf:()=>F_,renderer:()=>pn,resize:()=>pu,scene:()=>ln,seaAt:()=>mu,setSun:()=>D_,shadeAround:()=>N_,unshaded:()=>vc,useSky:()=>gu,water:()=>Ys,wet:()=>za,world:()=>Qe});var dc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},w_=new ui(-1,1,1,-1,0,1),su=class extends dt{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},E_=new su,fc=class{constructor(e){this._mesh=new Je(E_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var pc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Nr=class i extends dc{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,a,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Yt(r,a,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Yt(r,a,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=jf;this.highPassUniforms=Aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Aa.clone(pc.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader,premultipliedAlpha:!0,blending:es,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new wr,this._fsQuad=new fc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Nr.BlurDirectionX=new Ue(1,0);Nr.BlurDirectionY=new Ue(0,1);pi();var yi=16,Ua=34,T_=9.81,ep=(()=>{let i=41;return()=>(i=i*16807%2147483647)/2147483647})(),ru=Array.from({length:Ua},(i,e)=>{let t=1.4+(e/Ua)**1.4*25,n=.5+(ep()-.5)*4.4,[s,r]=[Math.round(Math.cos(n)*t),Math.round(Math.sin(n)*t)],a=2*Math.PI*Math.hypot(s,r||(s?0:1))/yi;return{m:s,n:s||r?r:1,speed:Math.sqrt(T_*a),high:.036/a**1.05,phase:ep()*6.283}}),A_="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",tp=(i,e)=>new Yt(i,i,{type:rn,wrapS:Ki,wrapT:Ki,minFilter:di,magFilter:sn,generateMipmaps:!0,depthBuffer:!1,anisotropy:8,...e});function np(i,e){let t=tp(256),n=tp(e?512:640),s=new Je(new bn(2,2));s.frustumCulled=!1;let r=new ui(-1,1,1,-1,0,1),a=new xt({depthTest:!1,depthWrite:!1,uniforms:{time:{value:0},wave:{value:ru.map(({m:f,n:m,speed:v,phase:p})=>new bt(f,m,v,p))},high:{value:ru.map(({high:f})=>f)}},vertexShader:A_,fragmentShader:`varying vec2 uv_; uniform float time; uniform vec4 wave[${Ua}]; uniform float high[${Ua}];
void main(){
  vec3 s = vec3(0.);
  for (int i = 0; i < ${Ua}; i++) {
    float a = 6.2831853 * dot(wave[i].xy, uv_) - wave[i].z * time + wave[i].w;
    vec2 k = wave[i].xy * ${(6.2831853/yi).toFixed(6)};
    s += high[i] * vec3(sin(a), cos(a) * k);
  }
  gl_FragColor = vec4(s, 1.);
}`}),o=e?140:180,c=new ks,l=new bn(1.4,1.4,o,o);c.index=l.index,c.setAttribute("position",l.getAttribute("position")),c.instanceCount=3,c.setAttribute("bend",new Hn(new Float32Array([1/1.318,1/1.333,1/1.35]),1)),c.setAttribute("tint",new Hn(new Float32Array([1,0,0,0,1,0,0,0,1]),3));let h=new xt({depthTest:!1,depthWrite:!1,side:wt,blending:ts,blendSrc:Oi,blendDst:Oi,uniforms:{surface:{value:t.texture},sun:{value:new F(0,1,0)},deep:{value:2.6},chop:{value:1}},vertexShader:`attribute float bend; attribute vec3 tint; uniform sampler2D surface; uniform vec3 sun; uniform float deep, chop; varying vec2 was; varying vec3 tint_;
void main(){
  vec2 u = position.xy + .5;
  vec2 slope = textureLod(surface, u, 0.).gb * chop;
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-sun, n, bend), flat_ = refract(-sun, vec3(0., 1., 0.), 1. / 1.333);
  vec2 to = u + (r.xz / -r.y - flat_.xz / -flat_.y) * deep / ${yi.toFixed(1)};
  was = u; tint_ = tint;
  gl_Position = vec4(to * 2. - 1., 0., 1.);
}`,fragmentShader:`varying vec2 was; varying vec3 tint_;
void main(){
  vec2 a = dFdx(was), b = dFdy(was);
  float bright = abs(a.x * b.y - a.y * b.x) * ${(n.width*n.width).toFixed(1)};
  gl_FragColor = vec4(tint_ * min(bright, 6.), 1.);
}`}),u=new Je(c,h);u.frustumCulled=!1;let d=(f,m)=>{i.setRenderTarget(m),i.clear(),i.render(f,r)};return{surface:t.texture,light:n.texture,rays:h.uniforms,update(f){a.uniforms.time.value=f,s.material=a,d(s,t),d(u,n)},at(f,m,v){let p=0;for(let{m:g,n:_,speed:y,high:b,phase:T}of ru)p+=b*Math.sin(6.2831853*(g*f+_*m)/yi-y*v+T);return p}}}var sp=document.querySelector("#sea"),pn=new sc({canvas:sp,powerPreference:"high-performance",antialias:!1});pn.outputColorSpace=Fs;pn.autoClear=!1;pn.setClearColor(0,0);var ht=Math.min(screen.width,screen.height)<600,ln=new Os,Pn=new Rn(50,1,.12,900),Ys=np(pn,ht),R_=(()=>{let e=new Uint8Array(262144),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let a=new Float32Array(65536);for(let l=8,h=1;l<=128;l*=2,h*=.52){let u=Float32Array.from({length:l*l},n);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let[m,v]=[f/256*l,d/256*l],[p,g]=[Math.floor(m),Math.floor(v)],[_,y]=[m-p,v-g].map(T=>T*T*(3-2*T)),b=(T,S)=>u[S%l*l+T%l];a[d*256+f]+=h*((b(p,g)*(1-_)+b(p+1,g)*_)*(1-y)+(b(p,g+1)*(1-_)+b(p+1,g+1)*_)*y)}}let[o,c]=a.reduce(([l,h],u)=>[Math.min(l,u),Math.max(h,u)],[9,-9]);a.forEach((l,h)=>e[h*4+r]=255*(l-o)/(c-o))}let s=new ji(e,256,256);return s.wrapS=s.wrapT=Ki,s.magFilter=sn,s.minFilter=di,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),Fa=ht?1024:1536,gc=new Yt(Fa,Fa,{depthTexture:new ei(Fa,Fa,Dn)});gc.depthTexture.minFilter=gc.depthTexture.magFilter=Dt;var Qe={time:{value:0},waves:{value:0},noise:{value:R_},surface:{value:Ys.surface},light:{value:Ys.light},sea:{value:0},swell:{value:0},chop:{value:1},still:{value:0},sun:{value:new F(0,1,0)},sunUnder:{value:new F(0,1,0)},sunIs:{value:new F(1,.93,.8)},storm:{value:0},take:{value:new F(.11,.03,.021)},give:{value:new F(4e-4,.0052,.0082)},shafts:{value:1},stoneAt:{value:new F(0,-99,0)},stoneTo:{value:new F(0,0,1)},stoneIs:{value:new F(1.4,.3,.17)},ringAt:{value:new F},ring:{value:new Ue(0,0)},eye:{value:Pn.position},isShade:{value:0},shadeTo:{value:new Be},shadeMap:{value:null},shadeOn:{value:0}},Nn=i=>i.toFixed(4),lu=[[.92,.39,41,.42,.3],[.99,-.12,27,.27,1.9],[.7,.71,18.5,.19,4.1],[.86,-.5,12.3,.12,2.6]].map(([i,e,t,n,s])=>({x:i,z:e,k:6.2832/t,speed:Math.sqrt(9.81*6.2832/t),high:n,phase:s})),xc=`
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
  vec3 s = textureLod(surface, p / ${Nn(yi)}, lod).rgb;
  vec2 q = vec2(p.x * .8 - p.y * .6, p.x * .6 + p.y * .8) * .37;
  vec3 b = textureLod(surface, q / ${Nn(yi)} + .31, lod).rgb;
  s += vec3(b.x, vec2(b.y * .8 + b.z * .6, -b.y * .6 + b.z * .8)) * .55;
  s *= chop * mix(1., smoothstep(1., 18., length(p - eye.xz)), still);
  if (swell > .001) {
    ${lu.map(({x:i,z:e,k:t,speed:n,high:s,phase:r})=>`{ float a = ${Nn(t)} * dot(p, vec2(${Nn(i)}, ${Nn(e)})) - ${Nn(n)} * waves + ${Nn(r)}; float c = max(.5 + .5 * sin(a), 0.); s += swell * ${Nn(s)} * vec3(2.6 * pow(c, 1.7) - 1.1, 2.6 * .85 * pow(c, .7) * cos(a) * ${Nn(t)} * vec2(${Nn(i)}, ${Nn(e)})); }`).join(`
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
    s += step(q.z - bias, texture2D(shadeMap, q.xy + vec2(cos(a), sin(a)) * sqrt((float(i) + .5) / 5.) * ${Nn(2.2/Fa)}).r);
  }
  return s / 5.;
}
// Sunlight that has come through the waves to a point under water.
vec3 netAt(vec3 p, float lod){
  float d = max(sea - p.y, 0.);
  vec2 q = (p.xz + sunUnder.xz / sunUnder.y * d) / ${Nn(yi)};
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
}`;function ut({uniforms:i={},head:e="",vertex:t="",late:n="",fragment:s="",side:r=Fi,defines:a={}}){return new xt({uniforms:{...Qe,...i},vertexColors:!0,side:r,defines:a,vertexShader:`${xc.replace(/hash\(gl_FragCoord.xy\)/g,"0.")}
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
}`,fragmentShader:`${xc}
varying vec3 at, nor, tone, loc, own; ${e.replace(/^\s*attribute .*$/gm,"").replaceAll("varying_","varying")}
void main(){
  vec3 c = tone, n = normalize(nor) * (gl_FrontFacing ? 1. : -1.), glow = vec3(0.);
  float soft = 0., shine = 0., self = 1.; sides = pow(abs(own) + .02, vec3(5.)); sides /= sides.x + sides.y + sides.z;
  ${s}
  if (isShade > .5) { gl_FragColor = vec4(1.); return; }
  gl_FragColor = vec4(lit(at, normalize(n), c, soft, shine, self) + glow, 1.);
}`})}var ou=new Je(new bn(2,2));ou.frustumCulled=!1;var C_=new ui(-1,1,1,-1,0,1),I_="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",cu=i=>new Yt(4,4,{type:rn,...i}),Fr=cu({samples:4,depthTexture:new ei(4,4,Dn)}),Ba=cu({depthBuffer:!1}),hu=(i,e)=>new xt({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:I_,fragmentShader:e}),uu=cu({depthBuffer:!1}),du={...Qe,beams:{value:uu.texture},cell:{value:new Ue},picture:{value:Fr.texture},depth:{value:Fr.depthTexture},back:{value:new Be},toEye:{value:new Be},near:{value:.12},foamOn:{value:1}},rp=`varying vec2 uv_;
uniform sampler2D picture, depth, beams; uniform mat4 back, toEye; uniform float near, foamOn; uniform vec2 cell;
${xc}
#define STEPS ${ht?16:26}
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
    float net = textureLod(light, (p.xz + sunUnder.xz / sunUnder.y * d) / ${Nn(yi)}, 2.6).g;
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
`,za=hu(du,`${rp}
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
      for (int i = 0; i < ${ht?7:12}; i++) {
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
}`),P_=hu(du,`${rp}
void main(){
  float z = texture2D(depth, uv_).r;
  vec3 there = placeOf(uv_, z), first = placeOf(uv_, 0.), ray = normalize(first - eye);
  float far = z >= 1. ? 800. : length(there - eye);
  if (first.y - sea - waveAt(first.xz, 1.).x > .03) { gl_FragColor = vec4(0.); return; }
  float start = length(first - eye), hit = ray.y > -.02 ? meets(first, ray, far - start) : -1.; if (hit >= 0.) hit += start;
  float path = hit > 0. && ray.y > 0. ? hit : min(far, 90.);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + fract(time * 13.) * .618);
  gl_FragColor = vec4(along(eye, ray, path, j), path);
}`),Gi=new Nr(new Ue(256,256),.34,.7,1),fu={picture:{value:Ba.texture},time:Qe.time,dark:{value:0},white:{value:0},light:{value:1},shape:{value:1},warm:{value:0},deep:{value:0}},L_=hu(fu,`varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, white, shape, light, warm, deep;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.3), 1.), d * vec2(min(shape, 1.3), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .003).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .003).b);
  c *= light * (1. - smoothstep(.12, .9, r) * .5);
  { // the depth behind a spoken line: red goes first, and the bright nets of light calm down
    float w = deep * smoothstep(.48, .20, uv_.y) * smoothstep(-.14, .06, uv_.y) * (1. - .35 * smoothstep(.25, .8, abs(d.x) * 1.3));
    c *= exp(-vec3(2., 1.05, .75) * w); c /= 1. + 1.1 * w * dot(c, vec3(.3, .5, .2));
  }
  c = mix(c, c * vec3(1.1, 1., .86), warm);
  c = film(c * .62); c = mix(c, c * c * (3. - 2. * c), .0);
  c = pow(c, vec3(1. / 2.2));
  float grey = dot(c, vec3(.3, .59, .11));
  c = mix(vec3(grey), c, 1.12); c = mix(c, c * c * (3. - 2. * c), .35);
  c = mix(c, vec3(.94, .97, .96), white) * (1. - dark);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02, 1.);
}`);function D_(i,e){let[t,n]=[i,e].map(r=>r*Math.PI/180);Qe.sun.value.set(Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n));let s=Math.acos(Math.cos(t)/1.333);Qe.sunUnder.value.set(Math.cos(s)*Math.sin(n),Math.sin(s),Math.cos(s)*Math.cos(n)),Ys.rays.sun.value.copy(Qe.sun.value)}var ni=new ui(-30,30,30,-30,1,160);function N_(i,e,t,n){ni.left=ni.bottom=-n,ni.right=ni.top=n,ni.far=n*5,ni.position.set(i,e,t).addScaledVector(Qe.sun.value,n*2.4),ni.lookAt(i,e,t),ni.updateMatrixWorld(),ni.updateProjectionMatrix(),Qe.shadeTo.value.multiplyMatrices(ni.projectionMatrix,ni.matrixWorldInverse)}function pu({W:i,H:e,ratio:t}){pn.setPixelRatio(t),pn.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Fr.setSize(n,s),Ba.setSize(n,s),Gi.setSize(n>>2,s>>2),uu.setSize(n>>1,s>>1),du.cell.value.set(2/n,2/s),Pn.aspect=i/e,fu.shape.value=i/e}var mc=(i,e)=>{ou.material=i,pn.setRenderTarget(e),pn.render(ou,C_)},Ur=new F;function mu(i,e){let t=Qe.time.value*(vt?.6:1),n=(Ys.at(i,e,t)+.55*Ys.at((i*.8-e*.6)*.37+.31*yi,(i*.6+e*.8)*.37+.31*yi,t))*Qe.chop.value;if(Qe.swell.value>.001)for(let s of lu)n+=Qe.swell.value*s.high*(2.6*(.5+.5*Math.sin(s.k*(i*s.x+e*s.z)-s.speed*t+s.phase))**1.7-1.1);return Qe.sea.value+n}function U_(i,e,t){Ur.set(i,e,t);let n=Ur.distanceTo(Pn.position);return Ur.project(Pn),{x:(Ur.x*.5+.5)*innerWidth,y:(.5-Ur.y*.5)*innerHeight,metre:innerHeight/(2*Math.tan(Pn.fov*Math.PI/360)*n),isBehind:Ur.z>1}}var Oa,vc=[],gu=i=>Oa=i,au=0,ip=new Be;function xu(i){if(Qe.waves.value=Qe.time.value*(vt?.6:1),au++,(au%2||i>.03)&&Ys.update(Qe.waves.value),Pn.updateProjectionMatrix(),Pn.updateMatrixWorld(),Qe.shadeOn.value>.5&&(au%3===0||!ip.equals(Qe.shadeTo.value))){ip.copy(Qe.shadeTo.value),Qe.shadeMap.value=null,Qe.isShade.value=1,pn.setRenderTarget(gc),pn.clear();let t=vc.filter(n=>n.visible);for(let n of t)n.visible=!1;pn.render(ln,ni);for(let n of t)n.visible=!0;Qe.isShade.value=0,Qe.shadeMap.value=gc.depthTexture}let e=za.uniforms;e.toEye.value.multiplyMatrices(Pn.projectionMatrix,Pn.matrixWorldInverse),e.back.value.copy(e.toEye.value).invert(),Oa?(Oa.before(),mc(Oa.material,Ba),pn.render(Oa.over,Pn)):(pn.setRenderTarget(Fr),pn.clear(),pn.render(ln,Pn),mc(P_,uu),mc(za,Ba)),Gi.render(pn,null,Ba,i,!1),mc(L_,null)}var F_={raw:Fr.texture,depth:Fr.depthTexture};var vu=[0,0,0],O_=[1,0,0],ap=[2,0,0],B_=[3,0,0];function z_(i=ht?.058:.052,{sits:e=!1}={}){let t=(m,v,p)=>{let g=Math.min(1,Math.max(0,(1-v)/.52)),_=.012*Math.sin(Math.atan2(m,p)*9)*g;return Math.max(Wt(m,v-.72,p,.205+.05*g+_,.62,.16+.06*g+_),.47-v,v-1)},n=(m,v,p)=>{let g=Math.abs(m),_=jt(g,v,p,.085,.86,0,.1,.44,.012,.088,.06);return _=Et(_,jt(g,v,p,.1,.44,.012,.105,.07,-.02,.062,.042),.04),_=Et(_,jt(g,v,p,.105,.04,-.03,.125,.03,.13,.042,.034),.04),_=Et(_,Wt(m,v-1,p,.165,.17,.12),.08),_=Et(_,Wt(m,v-1.24,p-.01,.185,.2,.125),.1),_=Et(_,jt(g,v,p,.05,1.4,-.01,.17,1.37,-.01,.06,.062),.06),_=Et(_,jt(m,v,p,0,1.38,-.01,0,1.52,.005,.056,.05),.04),Math.min(_,t(m,v,p))},s=(m,v,p)=>Et(Wt(m,v-1.63,p-.015,.098,.125,.11),uc(m,v-1.58,p-.085,.024),.05),r=(m,v,p)=>Et(Math.max(Wt(m,v-1.655,p+.012,.116,.122,.122),1.6-v-.12*Math.max(0,-p)*5+Math.max(0,p)*.9),uc(m,v-1.74,p+.09,.05),.05),a=(m,v,p)=>Math.hypot(Math.hypot(m,p+.005)-.118,v-1.69-p*.25)-.021-.01*Math.sin(Math.atan2(m,p)*15),o=(m,v,p)=>Et(jt(m,v,p,.2,1.36,-.01,.255,1.08,-.02,.05,.04),Et(jt(m,v,p,.255,1.08,-.02,.275,.83,.05,.042,.031),Wt(m-.28,v-.76,p-.07,.026,.062,.036),.03),.03),c=(m,v,p)=>Math.max(Et(Wt(m,v-1.5,p+.085,.115,.26,.055),Wt(m,v-1.66,p+.03,.12,.12,.115),.05),p-.035),l=(m,v,p,g,_,y=i)=>({geometry:Rt(m,v,p,y,g),set:_}),h=Rt(n,[-.33,-.02,-.3],[.33,1.56,.32],i,(m,v,p)=>t(m,v,p)<.014?O_:vu),u=Rt(o,[.12,.66,-.12],[.36,1.46,.16],i*.62,()=>vu),d=u.clone();d.scale(-1,1,1),d.index.array.reverse();let f=d.getAttribute("normal");return Xn([{geometry:h,set:{part:0}},{geometry:u,set:{part:1}},{geometry:d,set:{part:2}},l(s,[-.14,1.46,-.14],[.14,1.8,.16],()=>vu,{part:3},i*.62),l(r,[-.16,1.5,-.18],[.16,1.84,.16],()=>ap,{part:3},i*.62),l(c,[-.17,1.2,-.18],[.17,1.82,.08],()=>ap,{part:4},i*.7),l(a,[-.17,1.6,-.18],[.17,1.78,.18],()=>B_,{part:3},i*.55)],{part:1})}var Or=[[.86,.16,.1],[.95,.58,.06],[.05,.36,.66],[.1,.52,.34],[.8,.22,.45],[.46,.24,.66],[.93,.86,.7],[.04,.55,.6]],op=[[.36,.19,.105],[.43,.235,.13],[.3,.155,.085],[.49,.28,.16]];function ka(i){let e=[];for(let v=0;v<i;v++)e.push(...Or[v%Or.length].map(p=>p*(.85+ft()*.3)),ft());let t=[];for(let v=0;v<i;v++)t.push(...op[Math.floor(ft()*op.length)],ft());let n=z_(),s=(v,p,g)=>n.setAttribute(v,new Hn(new Float32Array(p),g));s("wear",e,4),s("face",t,4),s("act",new Array(i*4).fill(0),4),s("kind",new Array(i).fill([0,0,0,.8]).flat(),4),s("form",new Array(i).fill([0,1,1,0]).flat(),4);let r=new Bs(n,ut({head:`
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
glow = wear_.rgb * glow_ * .55 * (.3 + pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`}),i);r.frustumCulled=!1;let a=n.getAttribute("act"),[o,c]=[n.getAttribute("kind"),n.getAttribute("form")],l=[],h=new Be,[u,d,f,m]=[new Sn,new F,new F,new F(0,1,0)];return{mesh:r,tone:v=>[e[v*4],e[v*4+1],e[v*4+2]],face:v=>[t[v*4],t[v*4+1],t[v*4+2]],hand(v,p){let{x:g,y:_,z:y,turn:b,tall:T,arms:S}=l[v],x=S*.9,[M,D]=[S*1.75,S*.45];return p.set(.275,.79,.06).sub(f.set(.255,1.08,-.02)),p.set(p.x,p.y*Math.cos(x)+p.z*Math.sin(x),-p.y*Math.sin(x)+p.z*Math.cos(x)).add(f).sub(f.set(.2,1.36,-.01)),p.set(p.x,p.y*Math.cos(M)+p.z*Math.sin(M),-p.y*Math.sin(M)+p.z*Math.cos(M)),p.set(p.x*Math.cos(D)-p.y*Math.sin(D),p.x*Math.sin(D)+p.y*Math.cos(D),p.z).add(f).multiplyScalar(T),p.applyAxisAngle(m,b).add(f.set(g,_,y))},is(v,{grey:p=0,bent:g=0,sits:_=0,left:y=.8,long:b=0,broad:T=1,head:S=1}){o.setXYZW(v,p,g,_,y),c.setXYZW(v,b,T,S,0),o.needsUpdate=c.needsUpdate=!0},stride(v,p){c.getW(v)!==p&&(c.setW(v,p),c.needsUpdate=!0)},set(v,p,g,_,y,b=1,[T=0,S=0,x=0,M=0]=[]){l[v]={x:p,y:g,z:_,turn:y,tall:b,arms:T},r.setMatrixAt(v,h.compose(d.set(p,g,_),u.setFromAxisAngle(m,y),f.setScalar(b))),a.setXYZW(v,T,S,x,M),r.instanceMatrix.needsUpdate=a.needsUpdate=!0}}}function lp(i){let e=new ks,t=new bn(2,2);e.index=t.index;for(let r of["position","normal"])e.setAttribute(r,t.getAttribute(r));e.instanceCount=i;let n={};for(let[r,a]of[["spot",4],["tint",4],["flesh",4],["sway",2]])e.setAttribute(r,n[r]=new Hn(new Float32Array(i*a),a));let s=new Je(e,new xt({uniforms:{...Qe,warm:{value:0}},side:wt,vertexShader:`attribute vec4 spot, tint, flesh; attribute vec2 sway; uniform float time; varying float has_; varying vec2 u; varying vec4 tint_, flesh_; varying float turn_; uniform float isShade;
void main(){
  // tint.w turns the medal, flesh.w is 1 for the hand of a liar
  u = position.xy; tint_ = tint; flesh_ = flesh; turn_ = cos(tint.w * 3.14159);
  vec4 v = viewMatrix * vec4(spot.xyz, 1.);
  float lies = step(.5, flesh.w), s = spot.x * 7. + spot.z * 3.; has_ = sway.y;
  float roll = sway.x + lies * ${vt?"0.":".20"} * sin(time * 15. + s), size = spot.w * (1. + .30 * lies + .34 * has_);
  vec2 q = vec2(position.x * abs(turn_), position.y); q = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * q;
  v.xy += q * size * 1.12 + lies * ${vt?"0.":".07"} * spot.w * vec2(sin(time * 37. + s), cos(time * 31. + s * 2.)); v.z += spot.w * position.x * sin(tint.w * 3.14159);
  gl_Position = isShade > .5 || spot.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * v;
  gl_Position.z -= lies * .01 * gl_Position.w; // nobody stands in front of a lie
}`,fragmentShader:`varying vec2 u; varying vec4 tint_, flesh_; varying float turn_, has_; uniform sampler2D noise; uniform float warm;
float oval(vec2 p, vec2 r){ return length(p / r) - 1.; }
float stick(vec2 p, vec2 a, vec2 b, float r){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r; }
void main(){
  vec2 p = u * 1.12; float a = atan(p.y, p.x), r = length(p), n = texture2D(noise, p * .35 + tint_.xy).r;
  float outer = .97 + .025 * sin(a * 3. + 1.) + .015 * sin(a * 7.), inner = .60;
  if (flesh_.w > .5) { // a word that is not true has thorns, no ring
    float spike = abs(fract(a / 6.28318 * 11. + .5) - .5) * 2.; outer = mix(1.08, .66, pow(spike, .8)); inner = .54;
  }
  if (r > outer) discard;
  vec3 stone = mix(vec3(.60, .50, .36), vec3(.80, .74, .60), n);
  float mid = (inner + outer) * .5, side = (r - mid) / (outer - inner) * 2.;
  vec2 to = p / max(r, .001) * side; stone *= .78 + .42 * dot(to, normalize(vec2(-.4, .8))) * abs(side) + .1;
  vec3 back = tint_.rgb * (1.05 + .5 * (p.y + .3));
  vec3 c;
  if (flesh_.w < .5) { // whoever has it, to the shoulders
    c = back * 1.25 + .10;
    float body = oval(p - vec2(0., -.72), vec2(.42, .52)), head = oval(p - vec2(0., .06), vec2(.185, .225)), hair = oval(p - vec2(0., .13), vec2(.215, .22));
    c = mix(c, flesh_.rgb * 1.5, step(body, 0.)); c = mix(c, vec3(.02), step(hair, 0.) * step(.06, p.y + abs(p.x) * .2)); c = mix(c, flesh_.rgb * 1.7, step(head, 0.) * step(p.y, .16));
  } else { // a hand that says: mine
    c = vec3(.055, .02, .10); vec2 q = p + vec2(0., .04);
    float d = min(oval(q - vec2(0., -.14), vec2(.24, .25)) * .22, stick(q, vec2(-.15, .0), vec2(-.21, .30), .05));
    d = min(d, stick(q, vec2(-.05, .05), vec2(-.07, .42), .052)); d = min(d, stick(q, vec2(.06, .05), vec2(.08, .40), .05)); d = min(d, stick(q, vec2(.16, .0), vec2(.22, .28), .045)); d = min(d, stick(q, vec2(.16, -.2), vec2(.36, .02), .052));
    c = mix(c, vec3(1., .92, .85), smoothstep(.012, -.012, d)); stone *= vec3(.55, .48, .62);
  }
  if (flesh_.w > .5) c = mix(c, mix(vec3(.10, .025, .16), vec3(1., .90, .82), smoothstep(outer - .085, outer - .06, r)), smoothstep(inner - .02, inner + .02, r));
  else { c = mix(c, stone, smoothstep(inner - .02, inner + .02, r)); c = mix(c, vec3(1.25, .86, .30), has_ * smoothstep(outer - .16, outer - .13, r)); }
  c *= 1. - .55 * smoothstep(.05, .0, abs(r - inner - .01)) ;
  gl_FragColor = vec4(c * (1. + warm), 1.);
}`}));return s.frustumCulled=!1,{mesh:s,set(r,a,o,c,l,h,u,d,f,m=0,v=0){n.sway.setXY(r,m,v),n.sway.needsUpdate=!0,n.spot.setXYZW(r,a,o,c,l),n.tint.setXYZW(r,...h,d),n.flesh.setXYZW(r,...u,f?1:0),n.spot.needsUpdate=n.tint.needsUpdate=n.flesh.needsUpdate=!0}}}var mn=23553,rs=8,Zs=950,ys=13,Un=72,Fn=(()=>{let i=99;return()=>(i=i*16807%2147483647)/2147483647})(),Mi={x:7.5,z:-4.5};function k_(){let i=new Float32Array(Un*Un*4),e=[];for(let t=0;t<Un;t++)for(let n=0;n<Un;n++){let[s,r]=[(n-Un/2+.5)*ys,(t-Un/2+.5)*ys],[a,o]=[s+(Fn()-.5)*ys*.62,r+(Fn()-.5)*ys*.62],c=Math.hypot(a,o),l=.55+Fn()**2.6*2.7;(Fn()<.34||c<11)&&(l=0),Math.floor(Mi.x/ys+Un/2)===n&&Math.floor(Mi.z/ys+Un/2)===t&&([a,o,l]=[Mi.x,Mi.z,2.1]),i.set([a,o,l,Fn()],(t*Un+n)*4),l>0&&c<Un/2*ys&&e.push({x:a,z:o,r:l})}return{cells:i,list:e}}function cp(){let{cells:i,list:e}=k_(),t=new ji(i,Un,Un,Wn,In);t.needsUpdate=!0;let n=e.reduce((_,{r:y})=>_+y**1.5,0),s=new Float32Array(mn*3),r=[];for(let _ of e)for(let y=Math.round(_.r**1.5/n*mn*1.02)+1;y>0&&r.length<mn;y--)r.push(_);for(;r.length<mn;)r.push(e[Math.floor(Fn()*e.length)]);r.forEach(({x:_,z:y,r:b},T)=>{let[S,x]=[Fn()*6.283,Math.sqrt(Fn())*b*.74];s.set([_+Math.cos(S)*x,.1+Fn()*.1,y+Math.sin(S)*x],T*3)});let a=new Uint16Array(mn*rs);for(let _=0;_<mn;_++)for(let y=0;y<rs;y++)a[_*rs+y]=y<5?Math.min(mn-1,Math.max(0,_+Math.round((Fn()-.5)*60))):Math.floor(Fn()*mn);let o=Array.from({length:mn},()=>[]);for(let _=0;_<mn;_++)for(let y=0;y<rs;y++)o[a[_*rs+y]].push(_);function c(_,y){let b=new Float32Array(mn).fill(1/0),T=new Uint8Array(mn);if(y){for(let M=0;M<mn;M++)b[M]=Math.hypot(s[M*3]-Mi.x,s[M*3+2]-Mi.z)/95+Fn()*.22;return{when:b,steps:0,last:5}}b[_]=0;let S=[[_]],x=0;for(let M=0;M<S.length;M++)for(let D of S[M]??[])if(Math.floor(b[D]*50)===M){x=b[D];for(let A of[...a.subarray(D*rs,D*rs+rs),...o[D]]){let L=Math.hypot(s[D*3]-s[A*3],s[D*3+2]-s[A*3+2]),N=b[D]+.09+Fn()*.07+L*42e-5;N>=b[A]||(b[A]=N,T[A]=T[D]+1,(S[Math.floor(N*50)]??=[]).push(A))}}return{when:b,steps:T.reduce((M,D)=>Math.max(M,D),0),last:x}}let l=new dt;l.setAttribute("position",new Ye(s,3));let h=new Ye(new Float32Array(mn),1);l.setAttribute("heard",h);let u={value:0},d={value:[new Ze(...Or[4]),new Ze(...Or[1])]},f={...Qe,now:u,tones:d,pixel:{value:800},shown:{value:1}},m=new Ni(l,new xt({uniforms:f,transparent:!0,depthTest:!1,depthWrite:!1,blending:ts,blendSrc:Oi,blendDst:xs,vertexShader:`attribute float heard; uniform float now, pixel, shown, time; uniform vec3 eye, tones[2]; varying vec3 tint; varying float big, flash, fade;
void main(){
  vec3 p = position; float r2 = dot(p.xz, p.xz); p.y += sqrt(${(Zs*Zs).toFixed(1)} - r2) - ${Zs.toFixed(1)} + .32;
  float since = now - heard; float is = step(0., since); tint = mix(tones[0], tones[1], is); flash = is * exp(-since * 2.4);
  vec4 v = viewMatrix * vec4(p, 1.); float far = -v.z;
  vec3 c = vec3(0., -${Zs.toFixed(1)}, 0.); float over = dot(normalize(p - c), eye - c) - ${Zs.toFixed(1)};
  fade = shown * step(0., over) * exp(-far * .0016);
  gl_Position = projectionMatrix * v;
  float s = pixel * .19 / far; big = smoothstep(9., 16., s);
  gl_PointSize = max(s, 3.4) * (1. + flash * .9); if (fade <= 0.) gl_Position = vec4(2.);
}`,fragmentShader:`varying vec3 tint; varying float big, flash, fade;
float oval(vec2 p, vec2 r){ return length(p / r) - 1.; }
void main(){
  vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); float r = length(p); if (r > 1.) discard;
  vec3 stone = vec3(.86, .80, .66) * (.85 + .3 * p.y); vec3 c = mix(tint * 1.4 + .08, stone, smoothstep(.56, .64, r));
  c = mix(c, vec3(.30, .16, .09), step(oval(p - vec2(0., -.62), vec2(.4, .46)), 0.)); c = mix(c, vec3(.03), step(oval(p - vec2(0., .1), vec2(.2, .23)), 0.));
  vec4 near = vec4(c * (1. + flash * 2.), 1.) * smoothstep(1., .93, r);
  float dot_ = exp(-r * r * 5.); vec4 far = vec4((mix(vec3(1., .72, .38), tint * 1.5 + .15, .55)) * dot_ * (1.1 + flash * 5.), dot_ * .55);
  gl_FragColor = mix(far, near, big) * fade;
}`}));m.frustumCulled=!1;let v=new Os;v.add(m);let p=new xt({depthTest:!1,depthWrite:!1,uniforms:{...Qe,map:{value:t},back:{value:new Be},stone:{value:1},cover:{value:1},hour:{value:1},now:u},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 uv_; uniform sampler2D noise, map, surface, light; uniform mat4 back; uniform vec3 eye, sun; uniform float time, stone, cover, now, hour;
float n2(vec2 p){ return texture2D(noise, p).r; }
const float R = ${Zs.toFixed(1)}; const vec3 C = vec3(0., -${Zs.toFixed(1)}, 0.);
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
    vec2 cell = floor(q / ${ys.toFixed(1)} + ${(Un/2).toFixed(1)});
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec4 k = texelFetch(map, ivec2(clamp(cell + vec2(i, j), 0., ${(Un-1).toFixed(1)})), 0);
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
}`}),g=0;return{links:rs,houses:f,look:p.uniforms,at:_=>[s[_*3],s[_*3+1],s[_*3+2]],tell(_=!1){let{when:y,steps:b,last:T}=c(Math.floor(Fn()*mn),_);return h.array.set(y.map(S=>S+u.value)),h.needsUpdate=!0,d.value[0].copy(d.value[1]),d.value[1].setRGB(...Or[g=(g+3)%6]),{steps:b,last:T,reached:y.reduce((S,x)=>S+(x<1/0),0)}},show(_){gu(_?{material:p,over:v,before:()=>p.uniforms.back.value.multiplyMatrices(Pn.projectionMatrix,Pn.matrixWorldInverse).invert()}:void 0)},isSmall:ht}}var hp={en:{title:"The Stone at the Bottom of the Sea",rich:"Somebody is rich because of this stone.",seen:"And nobody has ever seen it.",cut:"On the island of Yap they tell how it was cut, far away across the sea.",storm:"It is pulling them under. Cut it loose.",home:"They came home without it, and told what had happened.",counts:"And everybody agreed: it still counts.",pay:"Fifty baskets of food for the stone. Nobody has to dive for it.",still:"It has not moved.",lie:"Now you try. Say it is yours.",others:"Then came those who remembered it too.",half:"You would need more than half of them. All at once.",ships:"Later, ships brought larger ones, with far less danger. People knew that too.",strangers:"And if nobody knows each other?",minutes:"About every ten minutes the news goes round, and everyone checks it.",name:"People call this Bitcoin.",last:"A stone nobody has seen. A village as large as the world.",doTouch:"Touch the stone",doCut:"Strike the stone",doRope:"Cut the rope",doSpin:"Turn the sinking stone",doTell:"Tell the village",doPay:"Give the stone to this person",doLie:"Tell this person that the stone is yours",doKnock:"Knock on this stone",doRound:"Start a new round",truth:["On the island of Yap a man told a visitor about a stone like this. William Furness printed the story in 1910: lost in a storm, never seen again, and still the wealth of a family, because everybody knew about it. It is one story, and nobody has shown the stone. For stones like these he names prices such as fifty baskets of food.","Rai still exist, and they are still given on important days. The island, the people and the clear water in the film are drawn and stand for no real village. The real stone is said to lie much deeper.","The memory of the village is really computed. Every head asks others, near and far, and goes along with most of them. Nobody decided beforehand whether your lie would win. The light under water is computed too, ray by ray, bent at the waves.","Bitcoin keeps its book in a similar way, in many places at once. A new page comes every ten minutes on average, and every computer checks it for itself. On 24 December 2026, 23,553 computers with a copy could be reached. That is how many lights there are over the sea, and the news really travels through all of them. In Bitcoin a lie also fails at the signature, and to change the past one needs more than half of the computing power, not of the heads.","One honest limit: the comparison is disputed. Rai are more than money, and on Yap people know and trust each other. Bitcoin's book has to work among strangers. Whether O'Keefe's ships made the later stones worth less is disputed as well."]},de:{title:"Der Stein am Meeresgrund",rich:"Dieser Stein macht jemanden reich.",seen:"Und gesehen hat ihn nie jemand.",cut:"Auf der Insel Yap erz\xE4hlt man, wie er gehauen wurde, weit weg, jenseits des Meeres.",storm:"Er zieht sie hinunter. Schneid ihn los.",home:"Sie kamen ohne ihn heim und erz\xE4hlten, was geschehen war.",counts:"Und alle waren sich einig: Er z\xE4hlt trotzdem.",pay:"F\xFCnfzig K\xF6rbe Essen f\xFCr den Stein. Tauchen muss daf\xFCr niemand.",still:"Er hat sich nicht bewegt.",lie:"Jetzt du. Sag, es ist deiner.",others:"Dann kamen die, die es auch noch wussten.",half:"Du br\xE4uchtest mehr als die H\xE4lfte von ihnen. Alle auf einmal.",ships:"Sp\xE4ter brachten Schiffe gr\xF6\xDFere, fast ohne Gefahr. Auch das wussten alle.",strangers:"Und wenn keiner den anderen kennt?",minutes:"Ungef\xE4hr alle zehn Minuten macht eine Neuigkeit die Runde, und alle pr\xFCfen sie.",name:"Man nennt das Bitcoin.",last:"Ein Stein, den niemand gesehen hat. Ein Dorf, so gro\xDF wie die Welt.",doTouch:"Den Stein ber\xFChren",doCut:"Den Stein behauen",doRope:"Das Seil durchschneiden",doSpin:"Den sinkenden Stein drehen",doTell:"Es dem Dorf erz\xE4hlen",doPay:"Den Stein diesem Menschen geben",doLie:"Diesem Menschen sagen, der Stein sei deiner",doKnock:"An diesen Stein klopfen",doRound:"Eine neue Runde beginnen",truth:["Von so einem Stein hat ein Mann auf der Insel Yap einem Besucher erz\xE4hlt. William Furness druckte die Geschichte 1910: im Sturm verloren, nie wieder gesehen und trotzdem der Reichtum einer Familie, weil alle davon wussten. Es ist eine einzige Erz\xE4hlung, und den Stein hat niemand gezeigt. F\xFCr solche Steine nennt er Preise wie f\xFCnfzig K\xF6rbe Essen.","Rai gibt es noch, und an wichtigen Tagen werden sie noch immer \xFCbergeben. Die Insel, die Menschen und das klare Wasser im Film sind gezeichnet und meinen kein wirkliches Dorf. Der echte Stein soll viel tiefer liegen.","Das Ged\xE4chtnis des Dorfes ist wirklich gerechnet. Jeder Kopf fragt andere, nah und fern, und schlie\xDFt sich den meisten an. Ob deine L\xFCge gewinnt, hat vorher niemand festgelegt. Auch das Licht unter Wasser ist gerechnet, Strahl f\xFCr Strahl, an den Wellen gebrochen.","Bitcoin f\xFChrt sein Buch so \xE4hnlich, an vielen Orten zugleich. Im Durchschnitt kommt alle zehn Minuten eine neue Seite dazu, und jeder Computer pr\xFCft sie selbst. Am 24. Dezember 2026 waren 23.553 Computer mit einer Kopie erreichbar. So viele Lichter stehen \xFCber dem Meer, und die Nachricht l\xE4uft wirklich durch alle. Bei Bitcoin scheitert eine L\xFCge au\xDFerdem schon an der Unterschrift, und um Vergangenes zu \xE4ndern, braucht man mehr als die H\xE4lfte der Rechenleistung, nicht der K\xF6pfe.","Und ehrlich: Der Vergleich ist umstritten. Rai sind mehr als Geld, und auf Yap kennt und vertraut man einander. Das Buch von Bitcoin muss unter Fremden funktionieren. Umstritten ist auch, ob die Schiffe von O'Keefe die sp\xE4teren Steine weniger wert gemacht haben."]}};function up(i,{ask:e=5,pace:t=.75,sure:n=1.7,random:s=Math.random}={}){let r=i.map(({x:u,z:d})=>({x:u,z:d,isHere:!0,picture:void 0,since:0,wait:s()*t,sure:0,from:void 0})),a=()=>{r.forEach(u=>{u.near=r.filter(d=>d!==u&&d.isHere).sort((d,f)=>Math.hypot(d.x-u.x,d.z-u.z)-Math.hypot(f.x-u.x,f.z-u.z)).slice(0,6)})};a();let o=[],c=(u,d,f)=>{let m=u.picture;u.picture=d,u.from=f,u.since=0,o.push({head:u,before:m,from:f})},l=(u,d)=>u?.owner===d?.owner&&u?.turn===d?.turn,h={heads:r,asked:0,near:a,say(u,d){let f=(u.picture?.turn??0)+1;c(u,{owner:d,turn:f,giver:u.picture?.owner},void 0),u.wait=t*.3,u.toTell=!0},lie(u){l(u.picture,{owner:-1,turn:u.picture?.turn})||c(u,{owner:-1,turn:u.picture?.turn??0},void 0),u.sure=n},share:u=>{let d=r.filter(({isHere:f})=>f);return d.filter(({picture:f})=>f?.owner===u).length/d.length},most(){let u=new Map;for(let{picture:d,isHere:f}of r)f&&d&&u.set(d.owner,(u.get(d.owner)??0)+1);return[...u].sort((d,f)=>f[1]-d[1])[0]?.[0]},step(u){o.length=0;for(let d of r){if(d.since+=u,d.sure-=u,!d.isHere||!d.picture||(d.wait-=u)>0)continue;if(d.wait=t*(.55+s()*.9),d.toTell){let p=d.near.filter(g=>!g.picture||g.picture.turn===d.picture.turn-1&&g.picture.owner===d.picture.giver);for(let g of p.slice(0,2))c(g,d.picture,d),g.toTell=!0,g.wait=t*(.2+s()*.35);p.length<=2?d.toTell=!1:d.wait=t*.35;continue}if(d.sure>0)continue;h.asked++;let f=[];for(let p=0;p<e;p++){let g=p<e-3?d.near[Math.floor(s()*d.near.length)]:r[Math.floor(s()*r.length)];g?.isHere&&g!==d&&g.picture&&f.push(g)}let m=[];for(let p of f){let g=m.find(({picture:_})=>l(_,p.picture));g?g.count++:m.push({picture:p.picture,count:1,other:p})}m.sort((p,g)=>g.count-p.count);let[v]=m;v&&!l(v.picture,d.picture)&&v.count>f.length/2&&c(d,v.picture,v.other)}return o}};return h}pi();var Ha=Me.bed({frequency:240,loud:0,q:.4,breath:.11,wet:.1}),Va=Me.bed({frequency:900,loud:0,q:.5,breath:.16,wet:.2,pan:-.2}),Ga=Me.bed({frequency:420,loud:0,q:1.6,type:"bandpass",breath:.23,wet:.35,pan:.2}),Wa=Me.bed({frequency:5200,loud:0,q:.4,type:"bandpass",wet:.1}),Xa=[50,54,57,62,64,66,69,71,74,76,78,81,83,86,88,90],Br=0,dp=0,ot={under(i=.5){Ha.set({loud:.34*i,frequency:260},.6),Va.set({loud:0},.4),Ga.set({loud:0},.5),Wa.set({loud:0},.3)},shore(i=.5){Ha.set({loud:.1*i,frequency:420},.6),Va.set({loud:.11*i,frequency:1100},.6),Ga.set({loud:.03*i,frequency:700},.6),Wa.set({loud:0},.3)},sea(i){Ha.set({loud:.12+.5*i,frequency:200+160*i},.5),Va.set({loud:.1+.22*i,frequency:1200+900*i},.5),Ga.set({loud:.03+.42*i,frequency:460+380*i},.5),Wa.set({loud:.1*i},.5)},high(){Ha.set({loud:.1,frequency:160},1.5),Va.set({loud:0},1),Ga.set({loud:.07,frequency:520},1.5),Wa.set({loud:0},.3)},silence(i=.2){for(let e of[Ha,Va,Ga,Wa])e.set({loud:.004},i);Me.hush(i)},stone(i=.5,e=38){Me.note("gong",e,{loud:i,wet:.9}),Me.note("bowl",e+24,{loud:i*.25,wet:1,late:.05})},dull(i=0){Me.note("wood",45,{loud:.4,pan:i,wet:.15}),Me.air({from:300,to:120,seconds:.14,loud:.16,pan:i,wet:.1})},chisel(i,e){let t=[69,66,71,69,74,71,76,81][Math.min(7,i)];Me.note("ice",t,{loud:.3,wet:.5,pan:.15}),Me.note("wood",57,{loud:.36,wet:.35,pan:.15}),Me.air({from:5200,to:1800,seconds:.09,loud:.3,attack:.002,wet:.4});for(let n=0;n<6;n++)Me.air({from:3e3+n*500,seconds:.03,loud:.05,late:.16+n*.07+Math.random()*.05,pan:Math.random()-.5,attack:.002});e&&(Me.thump({note:33,loud:.7}),[50,57,62,66,69,74].forEach((n,s)=>Me.note("bowl",n,{loud:.13,late:.1+s*.07,wet:1})))},strand(i){Me.air({from:2600,to:700,seconds:.2,loud:.4,attack:.003,wet:.25}),Me.note("pluck",38+i*3,{loud:.7,wet:.4}),Me.note("string",33+i*4,{loud:.24,long:.9+i*.3,wet:.5})},snap(){Me.air({from:7e3,to:300,seconds:.3,loud:.8,attack:.001,wet:.6}),Me.note("pluck",26,{loud:1,wet:.6}),Me.thump({note:31,loud:1,seconds:1.8})},splash(i=.6){Me.air({from:500,to:2600,seconds:1.1,loud:i*.7,attack:.03,wet:.5,type:"lowpass"}),Me.air({from:3800,to:900,seconds:1.7,loud:i*.3,late:.12,wet:.5})},bubble(){let i=260+Math.random()*500;Me.air({from:i,to:i*2.4,seconds:.09,loud:.09,q:9,pan:Math.random()*1.2-.6,wet:.4})},whale(){[[43,1.5,0],[50,.9,1.7],[48,2,2.5],[38,2.4,5]].forEach(([i,e,t],n)=>{Me.note("voice",i,{loud:.11,long:e,late:t,mouth:"oo",pan:-.5+n*.3,wet:1}),Me.note("whistle",i+12,{loud:.018,long:e*.8,late:t+.1,pan:-.5+n*.3,wet:1})})},land(){Me.thump({note:26,loud:1,seconds:2.6}),Me.note("gong",26,{loud:.6,wet:1}),Me.air({from:260,to:90,seconds:2.4,loud:.5,type:"lowpass",wet:.6})},start:()=>Br=0,head(i,e,t,n){if(i<dp)return;if(dp=i+(t?.03:.045),t){Me.note("wood",37+Math.floor(Math.random()*3)*3,{loud:.34,pan:e,wet:.25}),Me.note("deep",49,{loud:.07,pan:e});return}let s=Xa[Math.min(Xa.length-1,Br)];Br=Br>=Xa.length-1?Xa.length-5:Br+1,Me.note(n?"wood":"pluck",s,{loud:n?.2:.17,pan:e,wet:.45}),!n&&Br%3===0&&Me.note("wood",s,{loud:.14,pan:e,wet:.3})},basket:i=>Me.note("wood",62+Math.floor(Math.random()*5)*2,{loud:.05,pan:i,wet:.2}),agreed(i=.2){[38,50,57,62,66,69].forEach((e,t)=>Me.note(t<1?"deep":"bowl",e,{loud:i*(t<1?1.6:.6),late:t*.045,wet:.9}))},doubt:()=>Me.note("horn",37,{loud:.12,long:1.6,wet:.7}),round(i){let e=[[50,57,62,66],[43,55,59,62],[45,57,61,64],[47,54,59,62]][i%4];Me.note("deep",e[0]-0,{loud:.3,wet:.8}),e.forEach((t,n)=>Me.note("bowl",t+12,{loud:.085,late:n*.05,wet:1}));for(let t=0;t<16;t++)Me.note("glass",Xa[6+t%10]+(t%3===0?12:0),{loud:.022,late:.1+Math.sqrt(t/16)*.95+Math.random()*.05,pan:Math.random()*1.6-.8,wet:1})},theme(){vt||Me.thump({note:26,loud:1,seconds:3});for(let i of[0,12])Me.theme("gong",{beat:.86,loud:i?.2:.46,up:i-12,wet:1});Me.theme("bowl",{beat:.86,loud:.09,up:12,wet:1}),[38,45,50,57].forEach((i,e)=>Me.note("voice",i+12,{loud:.055,long:7.5,late:.2+e*.12,mouth:"oo",pan:e*.4-.6,wet:1}))},hertz:mi};pi();var Ms=(i,e,t)=>Nt((t-i)/(e-i));function Xt(i,e){let t=-e+1.6*pt(i*.07,2,3)+i*i*.009,n=Math.max(0,Math.hypot(i*.8,(e-5)*.5)-9),s=-4+.13*pt(i*.16,1,e*.16)+.08*pt(i*.5,4,e*.5);s+=(Math.min(1.1,n*.08)*(.6+.4*pt(i*.11,8,e*.11))-Math.max(0,e-14)*.05)*Ms(9,4,t),s+=Ms(5,14,t)*4.5+Ms(12,20,t)*.9;let r=Math.max(0,t-17);return s+=r*r/(r+6)*.8*(1-.35*Ms(24,60,r))+Ms(20,120,r)*(46+34*pt(i*.014,6,e*.014)-Math.abs(i)*.05),s+=Ms(18,24,t)*.35*pt(i*.3,5,e*.3),s}function H_(){let[i,e]=ht?[150,190]:[230,300],t=new bn(1,1,i,e),n=t.getAttribute("position"),s=()=>{for(let a=0;a<n.count;a++){let[o,c]=[a%(i+1)/e*(e/i)*2-1,Math.floor(a/(i+1))/e],l=o*24+o**3*Math.abs(o)*200,h=44-c*92-c**5*190;n.setXYZ(a,l,Xt(l,h),h)}t.computeVertexNormals(),n.needsUpdate=!0,t.getAttribute("normal").needsUpdate=!0};t.index.array.reverse(),s(),t.setAttribute("color",new Ye(new Float32Array(n.count*3).fill(1),3));let r=new Je(t,ut({fragment:`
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
soft = green * .25;`}));return r.frustumCulled=!1,r.lay=s,r.renderOrder=5,r}var $s={R:1.5,hole:.29,half:.2};function zr(i=0){let[e,t]=ht?[150,44]:[260,72],{R:n,hole:s,half:r}=$s,[a,o,c]=[[],[],[]];for(let h=0;h<e;h++){let u=h/e*Math.PI*2,d=n*(1+.05*pt(Math.cos(u)*1.6,Math.sin(u)*1.6,3)+.02*pt(Math.cos(u)*5,Math.sin(u)*5,9)+i*.12*pt(Math.cos(u)*3,Math.sin(u)*3,21)),f=s*(1+.08*pt(Math.cos(u)*2,Math.sin(u)*2,30));for(let m=0;m<t;m++){let v=m/t*Math.PI*2,p=N=>Math.sign(N)*Math.abs(N)**.42,g=.5+.5*p(Math.cos(v)),_=f+(d-f)*g,y=r*(1.12-.42*g)*p(Math.sin(v)),[b,T,S]=[Math.cos(u)*_,Math.sin(u)*_,y],x=.05*qs(b*2.1,T*2.1,S*2.1+5,5)+i*.16*qs(b*1.5+9,T*1.5,S*3,3),[M,D]=[Math.cos(v),Math.sin(v)];b+=Math.cos(u)*M*x,T+=Math.sin(u)*M*x,S+=D*x,a.push(b,T,S),o.push(1,1,1);let[A,L]=[(h+1)%e*t,(m+1)%t];c.push(h*t+m,A+m,A+L,h*t+m,A+L,h*t+L)}}let l=new dt;return l.setAttribute("position",new Ye(new Float32Array(a),3)),l.setAttribute("color",new Ye(new Float32Array(o),3)),l.setIndex(c),l.computeVertexNormals(),l}var kr=`isStone = true;
float big = n3(loc * .19 + .2), mid = n3(loc * .62), fine = n3(loc * 2.3), pit = n3(loc * 3.7 + mid * .6 + .5);
c = mix(vec3(.80, .70, .54), vec3(.93, .87, .74), smoothstep(.30, .70, big + (fine - .5) * .3));
float vein = abs(fract(loc.y * 1.1 + loc.x * .55 + big * 2.6 + mid * .5) - .5); // the layers in which it once grew
c = mix(c, vec3(.66, .48, .32), smoothstep(.10, .0, vein) * .5);
c *= .80 + .26 * smoothstep(.18, .46, pit); c *= .84 + .32 * fine;
n = normalize(n + (vec3(n3(loc * 1.7 + .31), n3(loc * 1.7 + .77), n3(loc * 1.7 + .13)) - .5) * .85 + (vec3(n3(loc * 6. + .3), n3(loc * 6. + .7), n3(loc * 6. + .1)) - .5) * .5);
float rad = length(loc.xy);
self *= .55 + .45 * smoothstep(.22, .42, rad);
`,Js={value:1};function V_(){let i=new Je(zr(),ut({uniforms:{age:Js,tell:{value:0}},head:"uniform float age, tell;",fragment:`${kr}
float moss = smoothstep(.58, .72, big * .55 + mid * .5 + n.y * .10) * age;
c = mix(c, vec3(.32, .38, .20) * (.7 + .6 * fine), moss * .5);
c = mix(c, vec3(.74, .33, .42) * (.8 + .4 * fine), smoothstep(.62, .70, n3(loc * .5 + .55) + (fine - .5) * .16) * age * .75);
c = mix(c, vec3(.80, .74, .62), smoothstep(-.55, -1.25, loc.y + (mid - .5) * .8) * age * .6);
glow += vec3(1., .78, .42) * tell * (.05 + .9 * pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`}));return i.frustumCulled=!1,i}function G_(){vi(77);let i=new un,e=ht?1.35:1,t=[],n=[],s=(P,U,R)=>Xt(P,U)<-.75-R*1.15&&n.push([P,U,R]);for(let[P,U,R]of[[-4.6,-1.6,1.35],[-6.4,1.6,1],[5.1,-2.6,1.5],[7,1.2,.9],[-2.9,-5.6,1.1],[3,-6.8,1.3],[-8.8,-3.2,1.9],[10.2,-4.4,2],[-4.9,5.2,.55],[4.4,3.6,.5],[-12.6,2.4,1.7],[13.4,1.4,1.6],[-.4,-10.2,1],[-7.9,7.2,.8],[7.9,6.6,.75],[-15,-6,2.1],[16,-7,2.2],[-6,-9.5,1.6],[7,-10.5,1.5]])s(P,U,R);for(let P=0;P<26;P++){let U=ft()*6.283,R=Ae(15,34),[V,k]=[Math.cos(U)*R,Math.sin(U)*R*.8+3];s(V,k,Ae(.7,2.2))}let r=Rt((P,U,R)=>Et(Wt(P,U-.25,R,1,.75,.85),Wt(P-.7,U-.05,R+.3,.6,.45,.6),.4)+.24*qs(P*1.7,U*1.7,R*1.7,4),[-1.5,-.5,-1.4],[1.7,1.4,1.4],.085*e);i.add(_i(r,ut({fragment:`float big = n2(at.xz * .23 + at.y * .1), mid = n3(loc * .55), fine = n3(loc * 2.2), tiny = n3(loc * 6.);
c = mix(vec3(.30, .24, .20), vec3(.46, .40, .30), mid);
c = mix(c, vec3(.60, .24, .34), smoothstep(.52, .62, mid + (fine - .5) * .4));
c = mix(c, vec3(.62, .44, .12), smoothstep(.55, .63, n3(loc * .7 + .4) + (fine - .5) * .3) * .9);
c = mix(c, vec3(.25, .42, .24), smoothstep(.54, .66, n3(loc * .43 + .8) + (tiny - .5) * .3) * .8);
c *= .45 + 1.0 * tiny; n = normalize(n + (vec3(n3(loc * 2.5 + .3), n3(loc * 2.5 + .7), n3(loc * 2.5 + .1)) - .5) * 1.5);
c *= .55 + .45 * smoothstep(-.4, .5, n.y);`}),n.map(([P,U,R])=>zt(P,Xt(P,U)-.12*R,U,{turn:ft()*6.28,size:[R*Ae(.9,1.2),R*Ae(.8,1.25),R]}))));let a=(P,U)=>{let R=[];for(let V=0;R.length<P&&V<P*30;V++){let[k,X,Q]=n[Math.floor(ft()**1.4*n.length)],re=ft()*6.283,Se=Math.sqrt(ft())*Q*U,[Y,ee]=[k+Math.cos(re)*Se,X+Math.sin(re)*Se];if(Math.abs(Y)<2.3+Math.max(0,ee)*.25&&ee>-8&&ee<16||[[-2.7,-5.6],[1.8,-4.7],[.6,-6.4],[2.3,4.9]].some(([be,oe])=>Math.hypot(be-Y,oe-ee)<2.4))continue;let ce=Xt(Y,ee)+Math.max(0,.86*Q*Math.sqrt(Math.max(0,1-(Se/Q)**2)))-.08;R.push([Y,ce,ee])}return t.push(...R),R},o=[.95,.34,.42],c=[.93,.62,.16],l=[.62,.42,.88],h=[.35,.72,.5],u=[.9,.78,.55],d=[.98,.42,.14],f=[.3,.45,.9],m=P=>P[Math.floor(ft()*P.length)],v=(P,U,R,V,k,X=.25)=>{let Q=[],re=R.map(([Se,Y,ee])=>(Q.push(ft(),...m(k)),zt(Se,Y,ee,{turn:ft()*6.28,tilt:Ae(-X,X),size:Ae(...V)})));i.add(_i(P,U,re,{kind:{size:4,data:Q}}))},p="attribute vec4 kind; varying_ vec4 kind_;".replace("attribute vec4 kind;",`
attribute vec4 kind;
`),g="kind_ = kind;",_=[],y=(P,U,R,V,k,X,Q,re)=>{let Se=Ae(.16,.3)*(.7+re*.14),[Y,ee,ce]=[P+V*Se,U+k*Se,R+X*Se];if(_.push([P,U,R,Y,ee,ce,Q,Q*.82]),re!==0)for(let be=0,oe=re>2?3:2;be<oe;be++){let[Oe,St,De]=[V+Ae(-.85,.85),k+Ae(-.1,.6),X+Ae(-.85,.85)],st=Math.hypot(Oe,St,De);y(Y,ee,ce,Oe/st,St/st,De/st,Q*.84,re-1)}};for(let[P,U]of[[.3,.4],[-.4,.2],[.1,-.5]])y(0,0,0,P,.8,U,.05,3);let b=Rt((P,U,R)=>_.reduce((V,k)=>Et(V,jt(P,U,R,...k),.03),9),[-.95,-.05,-.95],[.95,1.2,.95],.046*e,(P,U,R)=>Array(3).fill(.55+.6*Math.min(1,Math.hypot(P,U,R)/1)));v(b,ut({head:p,vertex:g,fragment:"c *= kind_.yzw; float tip = smoothstep(.95, 1.15, tone.r); c = mix(c, vec3(.95, .92, .88), tip * .5); soft = .35; c *= .75 + .5 * n3(loc * 9.);"}),a(ht?34:70,1.25),[.5,1],[c,u,l,f,o]);let T=Rt((P,U,R)=>{let V=Math.hypot(P,R),k=Math.max(Math.abs(U-.5-.1*V*V-.05*pt(P*4,1,R*4))-.046-.014*pt(P*14,U*14,R*14),V-.9-.12*pt(P*3,2,R*3));return Et(k,jt(P,U,R,.05,0,0,0,.52,0,.16,.12),.18)},[-1.1,-.05,-1.1],[1.1,.75,1.1],.052*e,(P,U,R)=>Array(3).fill(.6+.55*Math.min(1,Math.hypot(P,R))**3));v(T,ut({head:p,vertex:g,fragment:"c *= kind_.yzw * (.6 + .7 * n3(loc * 7.)); soft = .2; n = normalize(n + (vec3(n3(loc * 8.), 0., n3(loc * 8. + .5)) - .5) * .8);"}),a(ht?10:20,.9),[.7,1.5],[u,h,l,c],.18);let S=Rt((P,U,R)=>Wt(P,U,R,.5,.42,.5)+.05*pt(P*4,U*4,R*4),[-.62,-.1,-.62],[.62,.55,.62],.07*e);v(S,ut({head:p,vertex:g,fragment:`vec3 q = loc * 13. + (vec3(n3(loc * .8), n3(loc * .8 + .3), n3(loc * .8 + .6)) - .5) * 42.;
float maze = abs(sin(q.x + 1.7 * sin(q.y * .7)) * cos(q.z + 1.3 * sin(q.x * .5)) + .5 * sin(q.y * 1.3 + q.z));
float wall = smoothstep(.16, .5, maze); c = kind_.yzw * mix(.38, 1.05, wall); c = mix(c, vec3(.45, .85, .5) * .8, (1. - wall) * .4); n = normalize(n * (1. + wall));`}),a(ht?26:52,1.35),[.5,1.5],[c,h,u,o]);let x=[[0,0,.62,.13],[.24,.1,.42,.11],[-.2,.15,.5,.12],[.08,-.24,.34,.1],[-.16,-.18,.27,.09]],M=Rt((P,U,R)=>x.reduce((V,[k,X,Q,re])=>{let[Se,Y]=[P-k-k*U*.5,R-X-X*U*.5],ee=Math.max(Math.abs(Math.hypot(Se,Y)-re*(.85+.25*(U/Q)))-.026,U-Q,-U-.05);return Et(V,ee,.05)},9),[-.5,-.05,-.5],[.55,.72,.5],.04*e,(P,U)=>Array(3).fill(.55+.8*Math.max(0,U)));v(M,ut({head:p,vertex:g,fragment:"c *= kind_.yzw * (.75 + .5 * n3(loc * 6.)); soft = .5;"}),a(ht?12:26,1),[.6,1.25],[d,l,o]);let D=[],A=(P,U,R,V,k,X)=>{let[Q,re]=[P+Math.sin(R)*V,U+Math.cos(R)*V];if(D.push([P,U,Q,re,k]),X)for(let Se of X>4?[-.5,0,.5]:[Ae(-.55,-.2),Ae(.2,.55)])A(Q,re,R*.94+Se,V*Ae(.78,.98),k*.76,X-1)};A(0,0,0,.2,.024,5);let[L,N,B]=[[],[],[]];for(let[P,U,R,V,k]of D){let[X,Q]=[R-P,V-U],re=Math.hypot(X,Q)||1,[Se,Y]=[-Q/re*k,X/re*k],ee=L.length/3;L.push(P+Se,U+Y,0,P-Se,U-Y,0,R-Se*.8,V-Y*.8,0,R+Se*.8,V+Y*.8,0);for(let ce=0;ce<4;ce++)N.push(0,0,1);B.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}let C=new dt;return C.setAttribute("position",new Ye(new Float32Array(L),3)),C.setAttribute("normal",new Ye(new Float32Array(N),3)),C.setAttribute("color",new Ye(new Float32Array(L.length).fill(1),3)),C.setIndex(B),v(C,ut({side:wt,head:p,vertex:`${g} p.z += p.y * p.y * (.10 * sin(time * 1.1 + kind.x * 6.) + p.x * .2);`,fragment:"c = kind_.yzw * (.7 + .5 * loc.y); soft = .9;"}),a(ht?14:30,1.05),[.8,1.7],[o,l,d,[.85,.1,.25]],.1),i}function W_(){let[i,e]=[16,9],[t,n,s,r]=[[],[],[],[]],a=l=>.235*Math.sin(Math.PI*Math.min(1,l*1.02)**.62)**.8*(1-.72*Ms(.55,1,l))+.012;for(let l=0;l<=i;l++){let h=l/i;for(let u=0;u<e;u++){let d=u/e*Math.PI*2;t.push(Math.cos(d)*a(h)*.42,Math.sin(d)*a(h),.5-h*.86),n.push(Math.cos(d),Math.sin(d)*.45,0),s.push(h,Math.sin(d),0),l<i&&r.push(l*e+u,l*e+(u+1)%e,(l+1)*e+u,l*e+(u+1)%e,(l+1)*e+(u+1)%e,(l+1)*e+u)}}let o=l=>{let h=t.length/3;for(let[u,d,f]of l)t.push(0,u,d),n.push(1,0,0),s.push(f,0,1);for(let u=1;u<l.length-1;u++)r.push(h,h+u,h+u+1)};o([[0,-.3,.9],[.05,-.36,1],[.24,-.6,1.2],[.06,-.46,1.1],[0,-.45,1.1],[-.06,-.46,1.1],[-.22,-.58,1.2],[-.05,-.36,1]]),o([[.18,.18,.3],[.34,.02,.45],[.27,-.16,.7],[.1,-.2,.75]]),o([[-.14,.02,.5],[-.27,-.1,.6],[-.1,-.2,.75]]);let c=new dt;for(let[l,h]of[["position",t],["normal",n],["color",s]])c.setAttribute(l,new Ye(new Float32Array(h),3));return c.setIndex(r),c}var fp=ht?130:260;function X_(){vi(1234);let i=[],e=[];for(let f=0;f<fp;f++){let m=f<fp*.72,v=m?0:1+Math.floor(ft()*3);e.push({isSchool:m,way:ft(),pace:m?Ae(.92,1.08):Ae(.6,1.2),side:Ae(-1,1),over:Ae(-1,1),turn:ft()*6.28,size:m?Ae(.13,.2):Ae(.14,.27),ring:[Ae(-9,9),Ae(-3.2,-1.1),Ae(-7,7),Ae(1.5,4)],away:new F}),i.push(v,ft())}let t=_i(W_(),ut({side:wt,head:`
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
shine = .35 * (1. - fin); soft = fin * .5; c *= .8;`}),e.map(()=>new Be),{kind:{size:2,data:i}}),n=new fa([[0,0,2.2],[0,0,.7],[0,0,0],[0,0,-.7],[-.4,.3,-3],[-3.4,1.2,-4.6],[-6.2,1.5,-1.6],[-5.6,1,1.4],[-2.8,.4,3],[-.6,0,3.4]].map(f=>new F(...f)),!0,"centripetal");n.arcLengthDivisions=400;let s=n.getLength(),r=Array.from({length:401},(f,m)=>n.getPointAt(m/400)),[a,o,c,l,h,u]=[new F,new F,new Be,new F(0,1,0),new F,new F],d=(f,m)=>{let v=(f%1+1)%1*400,p=Math.floor(v);return m.copy(r[p]).lerp(r[p+1],v-p)};return t.fear=0,t.update=(f,m,v)=>{t.fear=Math.max(0,t.fear-m*.7),e.forEach((p,g)=>{if(p.isSchool){let _=p.way*.42+f*.95*p.pace*.985/s,y=(b,T)=>{d(b,T);let S=.13+.62*Ms(.3,2.6,T.length());return T.x+=p.side*S+.12*Math.sin(f*.8+p.turn),T.y+=p.over*S*.75+.06*Math.sin(f*1.1+p.turn*2),T.applyMatrix4(v)};y(_,a),y(_+.012,o)}else{let[_,y,b,T]=p.ring,S=p.turn+f*.33*p.pace/Math.sqrt(T);a.set(_+Math.cos(S)*T,y+.3*Math.sin(S*2+p.turn),b+Math.sin(S)*T*.7),o.set(_+Math.cos(S+.05)*T,y+.3*Math.sin((S+.05)*2+p.turn),b+Math.sin(S+.05)*T*.7)}if(t.fear>.01){h.copy(a).sub(Qe.stoneAt.value);let _=t.fear*1.6*Math.exp(-h.length()*.35);p.away.lerp(h.normalize().multiplyScalar(_),1-Math.exp(-m*9))}else p.away.multiplyScalar(Math.exp(-m*1.2));a.add(p.away),a.y=Math.min(a.y,Qe.sea.value-.4-.3*Math.abs(p.side)),u.copy(a).sub(o.add(p.away)).negate(),c.lookAt(u,h.set(0,0,0),l),c.scale(h.setScalar(p.size)),c.setPosition(a),t.setMatrixAt(g,c)}),t.instanceMatrix.needsUpdate=!0},t}function pp(){let i=new un,e=H_(),t=V_(),n=X_();i.add(G_(),n),ln.add(e,i,t);let s=new Be;return{land:e,under:i,fish:n,stone:t,lay(r,a,o,c,l,h=0){t.position.set(r,a,o),t.rotation.set(l,c,h,"YXZ"),t.updateMatrixWorld(),Qe.stoneAt.value.copy(t.position),Qe.stoneTo.value.set(0,0,1).transformDirection(t.matrixWorld),s.copy(t.matrixWorld)},update(r,a){i.visible&&n.update(r,a,s)}}}function mp(){let i=ht?500:1400;vi(9);let e=new dt;e.setAttribute("position",new Ye(Float32Array.from({length:i*3},()=>ft()),3));let t=new Ni(e,new xt({uniforms:{...Qe,pixel:{value:900},wind:{value:new F}},transparent:!0,depthWrite:!1,blending:es,vertexShader:`uniform float time, sea, pixel, isShade; uniform vec3 eye, wind; varying float a;
void main(){
  vec3 p = position; float s = fract(p.x * 91.7 + p.y * 13.);
  p = p * 14. + vec3(sin(time * .13 + s * 40.), sin(time * .1 + s * 90.), cos(time * .12 + s * 60.)) * .5 + wind;
  p = mod(p - eye, 14.) - 7. + eye;
  vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v;
  a = smoothstep(7., 3., -v.z) * smoothstep(.2, .9, -v.z) * step(p.y, sea - .1) * (.3 + .7 * s) * (1. - isShade);
  gl_PointSize = min(pixel * (.004 + .008 * s * s) / -v.z, 14.);
}`,fragmentShader:"varying float a; void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d); if (r > .25) discard; gl_FragColor = vec4(vec3(.7, .95, 1.) * a * .32 * smoothstep(.25, .0, r), 0.); }"}));return t.frustumCulled=!1,ln.add(t),t}pi();function yc(i,e){let t=new dt,n=new Ye(new Float32Array(e*3).fill(-999),3),s=new Ye(new Float32Array(e*2),2);t.setAttribute("position",n),t.setAttribute("is",s);let r={value:800},a={bubble:"float r = length(p); if (r > 1.) discard; float edge = smoothstep(.45, .98, r) * smoothstep(1., .92, r); float spot = smoothstep(.35, .0, length(p - vec2(-.35, .45))); gl_FragColor = vec4(vec3(.55, .85, .95) * lightAt * (edge * 1.3 + spot * 2.6) * a, 0.);",sand:"float r = length(p); if (r > 1.) discard; float w = (1. - r * r); w *= w * a * 1.5 * smoothstep(.30, .72, texture2D(noise, p * .21 + seed).r * .7 + texture2D(noise, p * .6 + seed * 3.).g * .35); gl_FragColor = vec4(vec3(.72, .70, .60) * lightAt * w, w);",drop:"float r = length(p); if (r > 1.) discard; float w = (1. - r) * a; gl_FragColor = vec4(vec3(.8, .9, .95) * lightAt * w, w * .6);"}[i],o=new Ni(t,new xt({uniforms:{...Qe,pixel:r,glow:{value:1}},transparent:!0,depthWrite:!1,blending:ts,blendSrc:Oi,blendDst:xs,vertexShader:"attribute vec2 is; uniform float pixel, isShade, sea, glow; uniform vec3 take; varying float a, seed; varying vec3 lightAt; void main(){ vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; if (isShade > .5 || is.y <= 0.) gl_Position = vec4(2.); a = is.y * smoothstep(.1, .5, -v.z); seed = fract(position.x * 7.1 + is.x * 90.); gl_PointSize = min(pixel * is.x * 2. / max(-v.z, .1), 420.); lightAt = exp(-take * max(sea - position.y, 0.)) * glow; }",fragmentShader:`uniform sampler2D noise; varying float a, seed; varying vec3 lightAt; void main(){ vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); ${a} }`}));o.frustumCulled=!1,ln.add(o);let c=Array.from({length:e},()=>({x:0,y:-999,z:0,a:0,b:0,c:0,size:0,grow:0,life:0,long:1,loud:1})),l=0;return{mesh:o,pixel:r,glow:o.material.uniforms.glow,add(h,u,d,f,m,v,p,g,_=1,y=0){Object.assign(c[l++%e],{x:h,y:u,z:d,a:f,b:m,c:v,size:p,grow:y,life:g,long:g,loud:_})},clear:()=>c.forEach(h=>h.life=0),update(h,u){let d=!1;c.forEach((f,m)=>{if(f.life>0)if(d=!0,f.life-=h,f.x+=f.a*h,f.y+=f.b*h,f.z+=f.c*h,f.size+=f.grow*h,i==="bubble")f.x+=Math.sin(u*5+m)*.12*h,f.z+=Math.cos(u*4+m*2)*.12*h,f.a*=Math.exp(-h*1.5),f.c*=Math.exp(-h*1.5),f.b+=(.9+f.size*14-f.b)*h*2,f.y>Qe.sea.value&&(f.life=0);else if(i==="sand"){let p=Math.exp(-h*1.4);f.a*=p,f.b=f.b*p-h*.012,f.c*=p}else f.b-=h*9.8;let v=Math.max(0,f.life/f.long);n.setXYZ(m,f.x,f.y,f.z),s.setXY(m,f.size,f.life>0?f.loud*Math.min(1,v*2)*Math.min(1,(1-v)*12):0)}),o.visible=d,n.needsUpdate=s.needsUpdate=!0}}}function gp(){let i=ht?500:1100;vi(3);let e=new Float32Array(i*6),t=new Float32Array(i*2);for(let a=0;a<i;a++){let[o,c,l]=[Ae(0,1),Ae(0,1),Ae(0,1)];e.set([o,c,l,o,c,l],a*6),t.set([0,1],a*2)}let n=new dt;n.setAttribute("position",new Ye(e,3)),n.setAttribute("end",new Ye(t,1));let s={value:0},r=new ca(n,new xt({uniforms:{...Qe,much:s},transparent:!0,depthWrite:!1,blending:es,vertexShader:"attribute float end; uniform float time, isShade, much; uniform vec3 eye; varying float a; void main(){ vec3 box = vec3(16., 12., 16.); vec3 p = position * box + vec3(7., -19., 4.) * time; p = mod(p - eye, box) - box * .5 + eye; p -= vec3(7., -19., 4.) * end * .022; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.); a = much * (1. - end * .8) * smoothstep(8., 2., -v.z) * smoothstep(.3, 1.2, -v.z); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(vec3(.55, .66, .72) * a * .22, 0.); }"}));return r.frustumCulled=!1,r.visible=!1,ln.add(r),{mesh:r,much:s}}function xp(){let e=[{geometry:Rt((s,r,a)=>{let o=a/9,c=2.1*(1-Math.max(0,o)**2.4)*(1-.35*Math.max(0,-o)**3),l=2.1+.9*o*o+.3*Math.max(0,o),h=Math.min(1,Math.max(0,(r+1.6)/3.4)),u=Math.max(Math.abs(s)-c*h**.45,r-l,-1.6-r,Math.abs(a+.02)-9+Math.max(0,1.4-r)*.4);return Math.max(u,-Math.max(Math.abs(s)-c*h**.45+.16,l-.65-r,Math.abs(a)-8.5))*.8},[-2.5,-1.8,-9.4],[2.5,3.8,9.4],ht?.26:.19),color:[0,0,0]}];for(let[s,r]of[[2.8,13],[-3.2,12]])e.push({geometry:new dn(.09,.17,r,9),matrix:zt(0,1+r/2,s),color:[1,0,0]});e.push({geometry:Rt((s,r,a)=>jt(s,r,a,0,2.7,8.4,0,3.9,12.6,.13,.06),[-.3,2.3,8],[.3,4.2,12.9],.1),color:[1,0,0]});let t=(s,r)=>{let[o,c]=[[],[]],[l,h,u,d]=s.map(m=>new F(...m));for(let m=0;m<=10;m++)for(let v=0;v<=10;v++){let[p,g]=[m/10,v/10],_=l.clone().lerp(h,p).lerp(d.clone().lerp(u,p),g);if(o.push(_.x+r*Math.sin(Math.PI*p)*Math.sin(Math.PI*Math.min(1,g*.9+.1)),_.y,_.z),m<10&&v<10){let y=m*11+v;c.push(y,y+1,y+10+2,y,y+10+2,y+10+1)}}let f=new dt;f.setAttribute("position",new Ye(new Float32Array(o),3)),f.setIndex(c),f.computeVertexNormals(),e.push({geometry:f,color:[2,0,0]})};t([[0,3.6,2.6],[0,11.8,2.6],[0,13.2,-.8],[0,3.8,-2.6]],1),t([[0,3.6,-3.4],[0,10.8,-3.4],[0,12.2,-7.2],[0,3.9,-9.4]],1.1),t([[0,13.2,2.9],[0,13.1,3],[0,4,12.2],[0,3.8,4.2]],.9);let n=new Je(Xn(e),ut({side:wt,fragment:`float g = n2(vec2(loc.z * .06, loc.y * .9)); float plank = smoothstep(.0, .08, abs(fract(loc.y * 3.2) - .5));
if (tone.r < .5) { c = mix(vec3(.05, .055, .06), vec3(.10, .09, .08), g) * (.6 + .4 * plank); c = mix(c, vec3(.82, .76, .62), step(1.45, loc.y - .1 * loc.z * loc.z / 81. * 9.) * step(loc.y - .1 * loc.z * loc.z / 81. * 9., 1.72)); shine = .3; }
else if (tone.r < 1.5) c = vec3(.45, .30, .17) * (.8 + .3 * g);
else { c = vec3(.86, .80, .68) * (.88 + .16 * n2(loc.zy * .16)); c *= 1. - .16 * smoothstep(.04, .0, abs(fract(loc.z * .8) - .5)); soft = .7; }`}));return n.visible=!1,ln.add(n),n}function vp(i){let e=ht?22:34,t=[],n=[];for(let[o,c,l,h]of i)for(let u=0;u<e;u++)t.push(o,c,l),n.push((u+.7*Math.sin(u*9.1))/e,Math.sin(u*12.9)*.5+.5,h);let s=new dt;s.setAttribute("position",new Ye(new Float32Array(t),3)),s.setAttribute("own",new Ye(new Float32Array(n),3));let r={value:800},a=new Ni(s,new xt({uniforms:{...Qe,pixel:r},transparent:!0,depthWrite:!1,blending:ts,blendSrc:Oi,blendDst:xs,vertexShader:`attribute vec3 own; uniform float pixel, time, isShade; varying float a, seed; void main(){
float k = fract(own.x + time * .045), big = own.z; vec3 q = position + big * vec3(-1.7 * k * k + .22 * sin(k * 9. + own.y * 6. + time * .3) * k, 5.2 * k, .5 * k + .2 * cos(k * 7. + own.y * 9.) * k);
vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.);
gl_PointSize = min(pixel * big * (.16 + .95 * k) * 1.5 / max(-v.z, .1), 300.); a = smoothstep(0., .08, k) * pow(1. - k, 1.5) * .42; seed = own.y * 7. + own.x * 3.; }`,fragmentShader:"uniform sampler2D noise; varying float a, seed; void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p); if (r > 1.) discard; float w = (1. - r * r) * smoothstep(.2, .75, texture2D(noise, p * .16 + seed).r) * a * 1.5; gl_FragColor = vec4(vec3(.80, .83, .86) * w * 1.15, w); }"}));return a.frustumCulled=!1,{mesh:a,pixel:r}}var q_=(i,e,t)=>new Ui(i,e,t,1,1,1),_p=i=>{let e=i.toNonIndexed();return e.computeVertexNormals(),e};function Y_(){let[i,e]=[18,7],[t,n]=[[],[]];for(let r of[-1,1]){let a=t.length/3;for(let o=0;o<=i;o++){let c=o/i*2-1;for(let l=0;l<=e;l++){let h=l/e,u=5.1+.75*c**2,d=(2.7+1*(1-h))*c;t.push(d,u-h*(u-1.35),r*(h*2.25+.22*Math.sin(h*Math.PI)*-1))}}for(let o=0;o<i;o++)for(let c=0;c<e;c++){let[l,h,u,d]=[a+o*(e+1)+c,a+(o+1)*(e+1)+c,a+(o+1)*(e+1)+c+1,a+o*(e+1)+c+1];n.push(...r>0?[l,d,u,l,u,h]:[l,u,d,l,h,u])}}let s=new dt;return s.setAttribute("position",new Ye(new Float32Array(t),3)),s.setIndex(n),s.computeVertexNormals(),s}function Z_(){let[i,e,t,n]=[[0,0,0],[1,0,0],[2,0,0],[3,0,0]],s=new dn(4.4,5.6,6,6,1);s.scale(1,1,.74);let r=[{geometry:_p(s),matrix:zt(0,-2.4,0),color:t},{geometry:Y_(),color:i},{geometry:_p(q_(4.7,1.25,3.3)),matrix:zt(0,1.15,0),color:n}];for(let a of[-2.6,-.9,.9,2.6])for(let o of[-1.85,1.85])r.push({geometry:new dn(.1,.13,1.9,7),matrix:zt(a,1.3,o),color:e});for(let a of[-2.75,2.75])r.push({geometry:new dn(.09,.12,5,7),matrix:zt(a,3,0),color:e});return Xn(r)}var $_=`float t = tone.r;
if (t < .5) { float s = n2(vec2(loc.x * 1.9, loc.y * .16 + loc.z * .1)), k = n2(vec2(loc.x * 6.3, loc.y * .5)); float row = fract(loc.y * 1.7 + s * .5);
  c = mix(vec3(.40, .28, .15), vec3(.80, .64, .40), s * .6 + k * .5) * (.62 + .5 * smoothstep(0., .5, row)); n = normalize(n + vec3(k - .5, .5 - row, 0.) * .7); soft = .1; }
else if (t < 1.5) c = vec3(.30, .19, .11) * (.7 + .6 * n2(loc.xy * .7));
else if (t < 2.5) { float q = n3(loc * .3), w = n3(loc * 1.1); c = mix(vec3(.30, .28, .25), vec3(.62, .57, .49), q) * (.55 + .8 * w); }
else { float m = sin(loc.x * 34.) * sin(loc.y * 34.); c = vec3(.66, .50, .30) * (.8 + .14 * m) * (.8 + .4 * n2(loc.xy * .8)); }
self *= t > .5 && t < 3.5 && t != 2. ? .75 : 1.;`;function J_(){let i=[],e=n=>[.9*(n/7)**2,n,.25*(n/7)**2];for(let n=0;n<9;n++){let[s,r]=[e(n/9*7),e((n+1)/9*7)],a=new dn(.16-n*.008,.185-n*.008,Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])*1.03,7,1);i.push({geometry:a,matrix:new Be().makeTranslation((s[0]+r[0])/2,(s[1]+r[1])/2,(s[2]+r[2])/2).multiply(new Be().makeRotationZ(-Math.atan2(r[0]-s[0],r[1]-s[1]))),color:[1,0,0]})}let t=e(7);for(let n=0;n<20;n++){let s=n*2.399,r=1.25-n/20*1.6,a=Ae(2.7,3.6),[o,c,l,h]=[[],[],[],[]],u=13,[d,f,m]=[0,0,r];for(let p=0;p<=u;p++){let g=p/u,_=.62*Math.sin(Math.PI*Math.min(1,.12+g*.9))**.7+.02;for(let b of[-1,1]){let T=o.length/3,S=.17,x=[d+_*.55,f-_*.45,b*_];o.push(d,f,0,d+S,f,0,...x);for(let M=0;M<3;M++)c.push(-.3,.9,b*.35),l.push(0,g,M===2?1:0);h.push(...b>0?[T,T+2,T+1]:[T,T+1,T+2])}let y=a/u;d+=Math.cos(m)*y,f+=Math.sin(m)*y,m-=.135}let v=new dt;for(let[p,g]of[["position",o],["normal",c],["color",l]])v.setAttribute(p,new Ye(new Float32Array(g),3));v.setIndex(h),i.push({geometry:v,matrix:zt(...t,{turn:s})})}for(let n=0;n<4;n++)i.push({geometry:new pa(.15,1),matrix:zt(t[0]+Math.cos(n*1.7)*.2,t[1]-.22,t[2]+Math.sin(n*1.7)*.2),color:[2,0,0]});return Xn(i)}var K_=()=>ut({side:wt,vertex:"if (color.r < .5) { float s = m[3].x + m[3].z; p.y += .16 * sin(time * 1.7 + p.x * .8 + s) * length(p.xz) * .4; p.x += .05 * sin(time * 1.1 + s) * p.y; } else p.x += .05 * sin(time * 1.1 + m[3].x + m[3].z) * p.y * p.y * .14;",fragment:`if (tone.r < .5) { c = mix(vec3(.16, .38, .07), vec3(.50, .62, .14), tone.b * .7 + tone.g * .3); soft = .75; shine = .25; }
else if (tone.r < 1.5) { c = vec3(.46, .38, .29) * (.65 + .35 * step(.25, fract(loc.y * 3.6))) * (.7 + .6 * n2(loc.xy)); }
else c = vec3(.45, .32, .10);`}),Q_=()=>Rt((e,t,n)=>Math.min(Math.max(Math.hypot(e,t*1.15,n)-.24,t-.05),...[[0,.1,0],[.12,.08,.05],[-.1,.09,.08],[.02,.08,-.12]].map(([s,r,a])=>Math.hypot(e-s,t-r,n-a)-.085)),[-.28,-.26,-.28],[.28,.24,.28],.04,(e,t)=>[t>.055?1:0,0,0]);function yp({isTall:i}){vi(i?4242:2024);let e=new un,t=i?[[-6.5,-27,.35],[6.8,-28,-.4],[.5,-36,.05],[-13,-24,.7],[13.5,-23,-.7]]:[[-14.5,-22.5,.5],[14.8,-23,-.5],[-6.2,-34,.18],[7.5,-34.5,-.2],[-24,-20,.8],[24.5,-20.5,-.85],[.5,-43,0]];e.add(_i(Z_(),ut({side:wt,fragment:$_}),t.map(([C,P,U])=>zt(C,Xt(C,P)+.25,P,{turn:U,size:.92}))));let n=(C,P,U)=>t.every(([R,V])=>Math.hypot(R-C,(V-P)*1.2)>U),s=[],r=(C,P,U)=>s.push(zt(C,Xt(C,P)-.1,P,{turn:ft()*6.28,tilt:Ae(-.12,.12),size:U}));for(let[C,P]of i?[[-5.4,-14.6],[6.1,-14.2],[9,-18],[3.4,-21.5]]:[[-17.5,-12.5],[15.6,-11.6],[9.4,-13.2],[-19.5,-14.5],[21,-15.5],[-11.5,-16.6],[12.3,-17.2]])r(C,P,Ae(.9,1.15));for(let C=0,P=0;C<(ht?34:64)&&P<900;P++){let[U,R]=[Ae(-48,48),Ae(-70,-16)];Xt(U,R)<1.2||!n(U,R,4.6)||Math.abs(U)<13&&R>-34||(r(U,R,Ae(.8,1.4)),C++)}e.add(_i(J_(),K_(),s));let[a,o]=i?[26,84]:[34,118],c=3,l=[],h=i?{x:-1.9,z:-16.6}:{x:-5.4,z:-16.4},u=s.map(C=>[C.elements[12],C.elements[14]]),d=i?.21:.44,f=(C,P,U)=>[C/(7.5-U)*34,P/(7.5-U)*40],m=(C,P,U,R,V,k)=>{let X=[],Q=Ae(-.45,.15);for(let re=0;re<U;re++){let Se=U===1?1.57:Q+re/(U-1)*(Math.PI-2*Q)+Ae(-.14,.14),Y=C+Math.cos(Se)*k*1.15,ee=P-Math.sin(Se)*k*.85,ce=Xt(Y,ee);if(ce<.45||!n(Y,ee,4.3)||Math.abs(Y)>d*(7.5-ee)*1.04||u.some(([oe,Oe])=>Math.hypot(oe-Y,Oe-ee)<.75))return!1;let be=f(Y,ce,ee);if(l.some(oe=>Math.hypot(oe.x-Y,oe.z-ee)<V*.85||Math.hypot(oe.seen[0]-be[0],oe.seen[1]-be[1])<V*.5))return!1;X.push({x:Y,y:ce,z:ee,seen:be,isFirst:R,turn:Math.atan2(C-Y,P+k*1.1-ee)*(U===1?0:1)+Ae(-.2,.2)})}return l.push(...X),X},v=m(h.x,h.z,6,!0,.6,1.5)||[];v.forEach((C,P)=>Object.assign(C,{byFire:!0,role:["child","old","sits","old","sits","child"][P]}));let p=[4,5,3,2,4,3,5,2,1];for(let C=1.9,P=0,U=0;l.length<o;U++){U%400===399&&(C*=.95);let R=l.length<a,V=Math.min(p[P%p.length],(R?a:o)-l.length),k=R?Ae(20.5,30):Ae(20,i?46:40);m(Ae(-1,1)*d*k*(R?.86:1),7.5-k,V,R,C,.35+.27*V)&&P++}let g=["adult","adult","old","adult","child","adult","adult","child","adult","tells","adult","sits"];l.forEach((C,P)=>{C.role??=g[Math.floor(ft()*g.length)];let U=C.role==="child",R=C.role==="old";C.sits=C.role==="sits"||R&&ft()<.55||U&&v.includes(C),C.tall=U?Ae(.5,.76):R?Ae(.87,.97):Ae(.9,1.1),C.is={grey:R?Ae(.6,1):0,bent:R?Ae(.12,.34):C.sits?.1:0,sits:C.sits?1:0,left:C.role==="tells"?.1:[.05,.75,.95,.4][P%4],long:ft()<.42?1:0,broad:U?.94:Ae(.88,1.16),head:U?1.24:1},C.shown=0,C.flip=0,C.arms=C.nod=C.glow=C.yaw=C.no=0,C.i=P,C.walk=0,C.own=C.role==="tells"?Ae(.5,.72):ft()<.35?Ae(.1,.36):0,C.pace=Ae(.5,1.3),C.chest=(C.sits?.5:1.1)*C.tall});let _=up(l,{pace:.75});_.heads.forEach((C,P)=>C.isHere=l[P].isFirst),_.near();let y=ka(o+c);l.forEach((C,P)=>y.is(P,C.is)),y.is(o,{head:1.24,broad:.92}),y.is(o+1,{head:1.28,broad:.94,long:1}),y.is(o+2,{sits:1,grey:.8,bent:.42,left:.9});let b=i?{x:5.3,z:-15}:{x:11.4,z:-14.6},T=lp(o),S=(()=>{let C=[];for(let U=0;U<9;U++){let R=U/9*6.28+Ae(-.15,.15);C.push({geometry:Rt((V,k,X)=>Wt(V,k,X,.15,.11,.13)+.03*pt(V*9,k*9+U,X*9),[-.22,-.18,-.2],[.22,.18,.2],.05),matrix:zt(Math.cos(R)*.46,.05,Math.sin(R)*.46,{turn:R}),color:[0,0,0]})}for(let U=0;U<5;U++)C.push({geometry:new dn(.035,.05,.75,6),matrix:zt(Math.cos(U*1.26)*.16,.15,Math.sin(U*1.26)*.16,{turn:-U*1.26,roll:1.15}),color:[1,0,0]});let P=new Je(Xn(C),ut({fragment:"float w = n3(loc * 3.); if (tone.r < .5) c = mix(vec3(.16, .15, .14), vec3(.45, .42, .38), w); else { c = vec3(.10, .07, .05); float hot = smoothstep(.32, .04, length(loc.xz)) * (.6 + .4 * sin(time * 7. + loc.x * 30.) * sin(time * 5.3 + loc.z * 24.)); glow = vec3(2.6, .75, .12) * hot * (.4 + w); }"}));return P.position.set(h.x,Xt(h.x,h.z)+.02,h.z),P})(),x=vp([[h.x,Xt(h.x,h.z)+.35,h.z,.75],...(i?[[4.2,0,-30,1.3]]:[[-11.2,0,-27,1.3],[10.6,0,-30,1.5]]).map(([C,,P,U])=>[C,Xt(C,P)+.4,P,U])]);e.add(y.mesh,T.mesh,S,x.mesh);let M=_i(Q_(),ut({fragment:"float k = tone.r; c = mix(vec3(.62, .44, .22) * (.75 + .35 * sin(loc.y * 90.) * sin(atan(loc.x, loc.z) * 24.)), mix(vec3(.30, .52, .10), vec3(.95, .55, .10), step(.0, loc.x + loc.z)), k);"}),Array.from({length:50},()=>new Be().makeScale(0,0,0)));e.add(M);let D=Array.from({length:50},()=>({t:9,from:l[0],to:l[0],late:0}));ln.add(e);let A=[.055,.02,.1],L=new Be,N=C=>C.y+(C.sits?1.18:1.78)*C.tall+.74,B={group:e,places:l,memory:_,folk:y,pictures:T,smoke:x,few:a,all:o,onChange:()=>{},top:N,pay(C,P,U=50){D.forEach((R,V)=>V<U&&Object.assign(R,{t:0,from:C,to:P,late:V*.045,side:Ae(-1,1),out:Math.sqrt(ft())}))},agree(){let C=l[B.truth?.owner??0];for(let P of l)P.hop=.55+Math.hypot(P.x-C.x,P.z-C.z)*.055},late(C){_.heads[C].isHere=!1,_.heads[C].picture=void 0,l[C].isAway=!0,_.near()},hurry(C){l[C].isAway=!1,l[C].walk=1.5},come(){_.heads.forEach((C,P)=>{C.isHere||(l[P].walk=1+ft()*.5)})},update(C,P){if(!e.visible)return;for(let{head:R,from:V}of _.step(C)){let k=_.heads.indexOf(R),X=l[k];if(X.flip=1,X.glow=1,V){let Q=l[_.heads.indexOf(V)];Q.arms=1,Q.yaw=yt(Math.atan2(X.x-Q.x,X.z-Q.z)-Q.turn,-1.3,1.3),X.yaw=yt(Math.atan2(Q.x-X.x,Q.z-X.z)-X.turn,-1.3,1.3)}X.nod=1,B.onChange(X,R.picture)}l.forEach((R,V)=>{let k=_.heads[V],X=R.isFirst&&R.walk>0;if(R.walk>0&&(R.walk=Math.max(0,R.walk-C*.42),R.walk===0&&!k.isHere)){k.isHere=!0;let $t=_.most();k.picture={...B.truth??_.heads.find(({picture:Ut})=>Ut?.owner===$t)?.picture},R.flip=R.glow=R.nod=1,B.onChange(R,k.picture),_.near()}R.arms=At(R.arms,0,C,1.1),R.nod=At(R.nod,0,C,2.2),R.glow=At(R.glow,0,C,1.4),R.yaw=At(R.yaw,0,C,.5),R.flip=Math.max(0,R.flip-C*2.4);let Q=k.isHere&&k.picture&&k.picture.owner!==-1&&k.near.some(({picture:$t})=>$t?.owner===-1);R.no=At(R.no,Q?1:0,C,Q?7:2);let re=0;R.hop>0&&(R.hop=Math.max(0,R.hop-C),re=R.hop<.55?Math.sin(R.hop/.55*Math.PI):0);let Se=k.picture?.owner===-1,Y=k.isHere||R.walk>0&&!R.isAway,ee=X?R.walk*11:Nt(R.walk)*9;y.stride(V,R.walk>0?1:0);let[ce,be]=[R.x+Math.sign(R.x||1)*ee*.6,R.z-ee],oe=ee?Xt(ce,be)+Math.abs(Math.sin(P*6+V))*.07:R.y,Oe=R.walk>0?Math.atan2(Math.sign(R.x||1)*-.6,1):R.turn,St=R.own*(.72+.28*Math.sin(P*R.pace*1.7+V));y.set(V,ce,oe+re*(R.sits?0:.1),be,Oe,Y?R.tall:0,[Math.max(R.arms,St,re*1.1,Se?.55:0),R.yaw*(1-R.no)+.3*Math.sin(P*.31*R.pace+V*3.7)+R.no*.6*Math.sin(P*8+V),Math.sin(R.nod*Math.PI)*1,R.glow]),R.shown=At(R.shown,k.isHere&&k.picture?1:0,C,6);let{owner:De=V}=k.picture??{},st=De===-1,Ct=.05*Math.sin(P*1.3+V*2.1);R.has=At(R.has??0,!st&&k.isHere&&B.truth?.owner===V?1:0,C,5);let nt=vt?.5:1;T.set(V,ce,N(R)+Ct+re*.5*nt,be,.5*R.shown*(1+.45*R.glow*R.glow),st?A:y.tone(De),st?A:y.face(De),Nt(R.flip),st,R.no*.42*nt*Math.sin(P*8+V),R.has)});let U=P*.42;for(let[R,V]of[[0,0],[1,.42]]){let k=U-V,X=(i?2.6:6.5)*Math.sin(k),Q=-12.6-.5*Math.cos(k*2.3);y.stride(o+R,1),y.set(o+R,X,Xt(X,Q)+Math.abs(Math.sin(P*5.5+R))*.09,Q,Math.cos(k)>0?1.45:-1.45,R?.56:.66,[.42+.2*Math.sin(P*5.5+R),0,0,0])}y.set(o+2,b.x,Xt(b.x,b.z),b.z,-.5,.94,[.12,0,.25+.1*Math.sin(P*.8),0]),D.forEach((R,V)=>{R.t+=C;let k=yt((R.t-R.late)/.8),{from:X,to:Q}=R,re=V*2.399,Se=.55+.085*V**.62*1.9,[Y,ee]=[Q.x+Math.cos(re)*Se,Q.z+.35+Math.sin(re)*Se*.8],ce=Nt(k),be=X.x+(Y-X.x)*ce,oe=X.z+(ee-X.z)*ce,Oe=(X.y+1)*(1-ce)+(Xt(Y,ee)+.2)*ce+Math.sin(ce*Math.PI)*(1.6+Math.hypot(Q.x-X.x,Q.z-X.z)*.16),St=k<=0?0:Vf(Math.min(1,k*4))*(1-Nt((R.t-9)/1.4));M.setMatrixAt(V,L.makeRotationY(re).scale(new F(St,St,St)).setPosition(be,Oe,oe))}),M.instanceMatrix.needsUpdate=!0}};return B}pi();function Mp(){vi(314);let i=new un,e=6.4,n=Rt((A,L,N)=>{let B=L-e-.1*pt(A*.9,1,N*.9)-Math.max(0,Math.abs(A+.4)-3.2)*.12,C=-N-3.4+.7*pt(A*.5,L*.3,4),P=-(A+4.6+.5*pt(L*.5,N*.6,7)-Math.max(0,L-e)*.25),U=A-6.2+.6*pt(L*.5,N*.6,17)+Math.max(0,L-e-2.2)*.9,R=k=>Math.round(k/.9)*.9*.5+k*.5,V=Math.min(B,Math.max(- -P*0+-(A+4.4+.35*pt(R(L)*1.3,R(N),3))*-1,L-e-4.6-pt(N*.7,2,2)),Math.max(-(A-5.6+.4*pt(R(L)*1.3,R(N),13))*1,L-e-1.5-.5*pt(N*.9,5,2)));return Math.max(V,C)*.7+.12*qs(A*1.3,L*1.3,N*1.3,3)},[-8,3.2,-4.4],[9,12,7],ht?.3:.2);i.add(new Je(n,ut({fragment:`float big = n3(at * .10), mid = n3(at * .37), fine = n3(at * 1.6), cut = n3(vec3(at.x * 4., at.y * .4, at.z * 4.) * .5);
c = mix(vec3(.72, .62, .47), vec3(.93, .88, .76), mid * .8 + big * .3); c *= .62 + .55 * fine; c = mix(c, vec3(.42, .36, .29), smoothstep(.55, .75, n3(vec3(at.x, at.y * .25, at.z) * .5)) * .55);
c = mix(c, vec3(.22, .34, .08) * (.5 + fine), smoothstep(9.2, 10.6, at.y + (mid - .5) * 3.) * .95);
n = normalize(n + (vec3(cut, fine, n3(at * 1.6 + .4)) - .5) * .9);`})));let s=Rt((A,L,N)=>{let B=Math.hypot(A,N),C=Wt(A,L-.42,N,1,.66+.45*pt(A*1.7,3,N*1.7),.85)+.24*qs(A*2.4,L*2.4,N*2.4,4);return Et(Math.max(C,.1-L+.05*pt(A*5,1,N*5)),Math.max(B-.72+.1*pt(A*3,1,N*3),Math.abs(L)-.3),.1)},[-1.3,-.35,-1.2],[1.3,1.35,1.2],ht?.075:.05),r=[[-26,-52,9,8],[20,-60,13,11],[44,-84,16,12],[-58,-88,20,15],[-8,-120,16,11],[60,-46,9,9],[-84,-60,16,13],[28,-150,26,16],[-46,-170,30,17],[96,-120,26,17],[-120,-130,34,20],[150,-170,40,22],[2,-230,40,19],[-100,-250,50,24],[90,-260,46,24]];i.add(_i(s,ut({fragment:`float mid = n3(loc * 1.3), fine = n3(loc * 4.);
vec3 stone = mix(vec3(.46, .42, .35), vec3(.80, .74, .62), mid) * (.6 + .6 * fine);
vec3 wood = mix(vec3(.05, .15, .035), vec3(.24, .38, .08), smoothstep(.3, .75, mid * .5 + fine * .6));
c = mix(stone, wood, smoothstep(.16, .30, loc.y + (mid - .5) * .25)); n = normalize(n + (vec3(fine, mid, n3(loc * 4. + .4)) - .5) * 1.7 * smoothstep(.1, .3, loc.y)); soft = .15 * smoothstep(.16, .30, loc.y);`}),r.map(([A,L,N,B])=>zt(A,0,L,{turn:ft()*6.28,size:[N*.62,B*.62,N*.62]}))));let a=zr(0),o=zr(1).getAttribute("position").array,c=new Float32Array(o.length),l=a.getAttribute("position").array;for(let A=0;A<o.length;A+=3){let[L,N,B]=[o[A],o[A+1],o[A+2]],C=Math.hypot(L,N)||1,P=Math.min(1.34,1/Math.max(Math.abs(L),Math.abs(N))*C)**.75,U=Nt((C-.5)/.9);c.set([L*$e(1,P*1.07,U),N*$e(1,P*1.07,U),B*1.75],A)}a.setAttribute("raw",new Ye(c,3));let h={done:{value:0},hit:{value:new bt(0,0,0,0)}},u=new Je(a,ut({uniforms:h,head:`
attribute vec3 raw;
varying_ float rest_; uniform float done; uniform vec4 hit;`,vertex:"float here = clamp(done * 1.6 - .6 * fract(sin(floor(atan(position.y, position.x) * 1.6 + 9.) * 12.9) * 43758.5) , 0., 1.); rest_ = 1. - here; p = mix(raw, position, here);",fragment:`if (rest_ > .02) n = normalize(mix(n, normalize(cross(dFdx(at), dFdy(at))), rest_ * .8));
${kr} c = mix(c, vec3(.60, .52, .42) * (.6 + .6 * fine), rest_ * .8);
c += vec3(1., .85, .5) * hit.w * exp(-dot(loc.xy - hit.xy, loc.xy - hit.xy) * 9.) * .6;`})),d=new Je(Rt((A,L,N)=>Wt(A,L,N,.36,.36,.26)+.05*pt(A*6,L*6,N*6),[-.45,-.45,-.35],[.45,.45,.35],.05),ut({fragment:`${kr} c = mix(c, vec3(.60, .52, .42) * (.6 + .6 * fine), .7);`})),f=new un;f.add(u,d),f.position.set(.1,e+$s.R-.02,-1.2),f.rotation.set(-.1,.16,0),i.add(f);let m=ka(4);i.add(m.mesh);let v=new Je(Xn([{geometry:Rt((A,L,N)=>Et(jt(A,L,N,0,0,0,0,.62,0,.022,.026),jt(A,L,N,0,.62,0,0,.55,.2,.03,.022),.03),[-.08,-.06,-.08],[.08,.72,.28],.018),color:[.32,.2,.1]},{geometry:Rt((A,L,N)=>Wt(A,L-.5,N-.24,.05,.09,.022),[-.08,.38,.18],[.08,.62,.3],.016),color:[.95,.88,.78]}]),ut({fragment:"shine = .4;"}));i.add(v);let p=150,g=_i(Rt((A,L,N)=>Wt(A,L,N,1,.5,.7)+.3*pt(A*2,L*2,N*2),[-1.3,-.9,-1.1],[1.3,.9,1.1],.45),ut({fragment:"c = vec3(.92, .85, .70);"}),Array.from({length:p},()=>new Be().makeScale(0,0,0)));i.add(g);let _=Array.from({length:p},()=>({at:new F(0,-50,0),go:new F,size:0,a:0})),y=0;ln.add(i);let[b,T,S,x]=[new Be,new Sn,new F,new F],M=0,D=0;return{group:i,block:f,ledge:e,blow(A,L){M=1,this.done=A;let N=L?0:Ae(-.4,3.6),B=L?0:Ae(.5,1.4),C=new F(Math.cos(N)*B,Math.sin(N)*B,.3);h.hit.value.set(C.x,C.y,C.z,1),f.localToWorld(C);for(let P=0;P<(L?80:26);P++){let U=_[y++%p];U.at.copy(C).add(S.set(Ae(-.2,.2),Ae(-.2,.2),0)),U.go.set(Ae(-2.6,2.6),Ae(.6,4.4),Ae(.4,L?3.4:2.6)),U.size=Ae(.012,L?.085:.055),U.a=ft()*6}return L&&(d.visible=!1),C},done:0,reset(){this.done=D=0,d.visible=!0},update(A,L){if(!i.visible)return;D=At(D,this.done,A,9),h.done.value=D,h.hit.value.w*=Math.exp(-A*5),M=Math.max(0,M-A*2.1);let N=M>.75?(1-M)*4:M/.75,B=.42+.5*Nt(N);m.set(0,1.95,e+.02,-.15,-1.95,1.04,[B,-.1,.35,0]),m.set(1,-2.15,e+.05,-.9,1.5,1,[.3+.12*Math.sin(L*2.2),.1,.4,0]),m.set(2,3.6,e+.08,-1.9,-2.5,.98,[0,.2,.05,0]),m.set(3,-3.2,e+.1,.6,2,.7,[0,-.2,.1,0]),m.hand(0,v.position),v.rotation.set(1.15-B*1.5,-1.95,0,"YXZ"),v.translateY(-.12),_.forEach((C,P)=>{C.size>0&&(C.go.y-=A*9.8,C.at.addScaledVector(C.go,A),C.at.y<e+.05&&C.at.z>-3.2&&(C.at.y=e+.05,C.go.set(C.go.x*.3,Math.abs(C.go.y)*.25,C.go.z*.3)),C.a+=A*C.go.length()*3),g.setMatrixAt(P,b.compose(C.at,T.setFromAxisAngle(S.set(.5,.7,.5),C.a),x.setScalar(C.size)))}),g.instanceMatrix.needsUpdate=!0}}}function j_(){let t=[{geometry:Rt((n,s,r)=>{let a=r/4.6,o=1.05*Math.abs(a)**5+.18*a*a,c=.36*(1-Math.min(1,Math.abs(a))**2.6)+.035,l=.52+o,h=-.42+o*.72+.28*a*a,u=yt((s-h)/(l-h)),d=Math.abs(n)-c*(.35+.65*u**.6),f=Math.max(d,s-l,h-s,Math.abs(r)-4.75),m=Math.max(Math.abs(n)-c*(.35+.65*u**.6)+.06,h+.12-s,Math.abs(r)-3.9),v=Math.max(Math.abs(s-l+.16)-.05,4.35-Math.abs(r));return Math.max(f,-m,-v)},[-.55,-.6,-4.95],[.55,1.9,4.95],ht?.085:.055),color:[0,0,0]},{geometry:Rt((n,s,r)=>jt(n,s,r,2.7,-.22+.05*r*r*.1,-2.1,2.7,-.22,2.1,.1,.1),[2.5,-.45,-2.4],[2.9,.1,2.4],.07),color:[1,0,0]},{geometry:new Ui(1.5,.06,1.7),matrix:zt(.95,.66,0),color:[2,0,0]}];for(let n of[-.8,0,.8])t.push({geometry:new dn(.045,.045,3.2,7),matrix:zt(1.25,.56,n,{roll:Math.PI/2}),color:[1,0,0]});for(let n of[-.9,.9])t.push({geometry:new dn(.03,.03,.8,6),matrix:zt(2.65,.2,n),color:[1,0,0]});return t.push({geometry:new dn(.05,.065,5.2,8),matrix:zt(.05,3.1,.35,{tilt:.1}),color:[1,0,0]}),Xn(t)}function ey(){let[e,t,n]=[[],[],[]],[s,r,a]=[new F(0,.75,3.7),new F(0,6.3,-.4),new F(0,1.55,-3.6)],o=new F;for(let l=0;l<=16;l++)for(let h=0;h<=16;h++){let[u,d]=[l/16,h/16];if(o.copy(r).lerp(a,d).sub(s).multiplyScalar(u).add(s),o.x-=.95*Math.sin(Math.PI*d)*u**1.2*.8,e.push(o.x,o.y,o.z),t.push(u,d,0),l<16&&h<16){let f=l*17+h;n.push(f,f+16+1,f+16+2,f,f+16+2,f+1)}}let c=new dt;return c.setAttribute("position",new Ye(new Float32Array(e),3)),c.setAttribute("color",new Ye(new Float32Array(t),3)),c.setIndex(n),c.computeVertexNormals(),c}function Sp(){vi(271);let i=new un,e=new un;e.add(new Je(j_(),ut({side:wt,fragment:`float grain = n2(vec2(loc.z * .12, loc.y * 1.6 + loc.x)), fine = n2(vec2(loc.z * .5, loc.y * 5.));
if (tone.r < .5) { c = mix(vec3(.42, .09, .045), vec3(.62, .16, .07), grain) * (.75 + .4 * fine); c = mix(c, vec3(.03, .025, .025), smoothstep(.02, .0, loc.y - .18 * loc.z * loc.z / 21. - .1)); c = mix(c, vec3(.85, .78, .62), step(abs(loc.y - .46 - 1.05 * pow(abs(loc.z / 4.6), 5.) - .18 * loc.z * loc.z / 21.), .025)); shine = .5; }
else if (tone.r < 1.5) c = vec3(.58, .43, .25) * (.7 + .5 * grain); else c = vec3(.70, .56, .34) * (.6 + .5 * step(.2, fract(loc.x * 9.)));`})));let t=new Je(ey(),ut({side:wt,vertex:"p.x += .07 * sin(time * 2.6 + color.g * 5.) * color.r * sin(color.g * 3.14);",fragment:`float strip = fract(tone.g * 9.), weave = sin(loc.y * 120.) * sin(loc.z * 120.);
c = mix(vec3(.80, .66, .42), vec3(.90, .78, .56), n2(vec2(tone.g * 3., tone.r))) * (.9 + .06 * weave); c *= 1. - .35 * smoothstep(.07, .0, min(strip, 1. - strip)); c = mix(c, vec3(.55, .14, .08), smoothstep(.02, .0, abs(tone.r - .93) - .02)); soft = .85;`}));e.add(t);let n=(y,b)=>{let T=new dn(.045,.05,y.distanceTo(b),7),S=new Je(Xn([{geometry:T,color:[.5,.36,.2]}]),ut({}));return S.position.copy(y).lerp(b,.5),S.quaternion.setFromUnitVectors(new F(0,1,0),b.clone().sub(y).normalize()),S},[s,r,a]=[new F(0,.75,3.7),new F(0,6.3,-.4),new F(0,1.55,-3.6)];e.add(n(s,r),n(s,a));let o=ka(5);e.add(o.mesh);let c=new un,l=[];for(let y=0;y<13;y++)l.push({geometry:new dn(.15,.15,5.2+Ae(-.4,.4),9),matrix:zt((y-6)*.31,0,Ae(-.1,.1),{tilt:Math.PI/2}),color:[0,ft(),0]});for(let y of[-1.9,-.65,.65,1.9])l.push({geometry:new dn(.12,.12,4.3,9),matrix:zt(0,.25,y,{roll:Math.PI/2}),color:[1,ft(),0]});c.add(new Je(Xn(l),ut({fragment:"float l = tone.r < .5 ? loc.z : loc.x; c = mix(vec3(.62, .56, .22), vec3(.78, .66, .36), tone.g) * (.7 + .4 * n2(vec2(l * .3, tone.g * 9.))); c *= 1. - .45 * smoothstep(.05, .0, abs(fract(l * 1.7 + tone.g * 4.) - .5) - .01); shine = .4;"}))),i.add(e,c);let h=60,u=new bn(1,1,h,8);u.setAttribute("color",new Ye(new Float32Array(u.getAttribute("position").count*3).fill(1),3));let d={a:{value:new F},b:{value:new F},sag:{value:.3},cut:{value:0},thick:{value:.055},hum:{value:0},at_:{value:.14},snap:{value:0}},f=new Je(u,ut({side:wt,uniforms:d,head:"uniform vec3 a, b; uniform float sag, cut, thick, hum, at_, snap; varying_ vec2 along_;",late:`float t = position.x + .5; along_ = vec2(t * distance(a, b), position.y);
vec3 mid = mix(a, b, t); mid.y -= sag * 4. * t * (1. - t); mid += vec3(1., .6, 0.) * hum * sin(time * 46. + t * 9.) * sin(t * 3.14159) * .02;
if (snap > 0.) { float side = t < at_ ? 1. : 0.; vec3 end = side > .5 ? a : b; float back = clamp(snap * 1.6, 0., .94); mid = mix(mid, end + vec3(sin(t * 40.) * .25, sin(t * 23. + snap * 9.) * .5 * (1. - snap), 0.), back); }
float ripped = smoothstep(.02, .0, abs(t - at_)) * cut;
vec3 dir = normalize(b - a), out_ = normalize(cross(dir, eye - mid)), front = normalize(cross(out_, dir));
float ang = position.y * 3.14159, r = thick * (1. - .62 * ripped) * (1. + .10 * abs(sin((along_.x * 9. + position.y * 1.5) * 3.14159)));
to = mid + (out_ * sin(ang) + front * cos(ang)) * r; wn = normalize(out_ * sin(ang) + front * cos(ang));`,fragment:`if (snap > 0. && floor(along_.x / distance(a, b) * 60.) == floor(at_ * 60.)) discard; // the two ends hang on nothing
float turn = along_.x * 9. + along_.y * 1.5, strand = abs(sin(turn * 3.14159)), hair = n2(vec2(along_.x * 2.2 + along_.y * .3, along_.y * 3.)); float near_ = smoothstep(.10, .0, abs(along_.x / max(distance(a, b), .1) - at_));
c = mix(vec3(.30, .20, .10), vec3(.80, .63, .38), pow(strand, .6)) * (.65 + .6 * hair); c = mix(c, vec3(1., .88, .62), near_ * cut * .8); self *= .5 + .5 * strand;`}));f.frustumCulled=!1,i.add(f),ln.add(i);let[m,v,p,g]=[new Be,new F,new F,new F],_=(y,b,T,S,x,M,D,A,L,N=0)=>{let[B,C]=[Math.sin(S),Math.cos(S)],P=(Se,Y)=>mu(b+C*Se+B*Y,T-B*Se+C*Y),[U,R,V,k]=[P(0,x),P(0,-x),P(M,0),P(-M,0)],X=(U+R+V+k)/4+D;y.position.x=b,y.position.z=T,y.position.y=L?At(y.position.y,X,L,A):X;let Q=-Math.atan2(U-R,2*x)+N,re=Math.atan2(V-k,2*M)*.7;y.rotation.order="YXZ",y.rotation.y=S,y.rotation.x=L?At(y.rotation.x,Q,L,A):Q,y.rotation.z=L?At(y.rotation.z,re,L,A):re,y.updateMatrixWorld()};return{group:i,canoe:e,raft:c,rope:d,line:f,sail:t,speed:2.4,way:0,pull:0,isCut:!1,fear:0,knife:0,stone:new F,update(y,b){if(!i.visible)return;this.way+=y*this.speed;let T=this.way;_(e,0,T,0,3.6,1.6,.02-this.pull*.34,3.2,y,-this.pull*.13),this.isCut||_(c,.2*Math.sin(b*.4),T-13.5,.05*Math.sin(b*.5),2.3,1.7,-.02-this.pull*.18,2.6,y),e.localToWorld(d.a.value.set(0,.86,-4.1)),c.localToWorld(d.b.value.set(0,.32,2.4)),this.stone.set(0,.62,0),c.localToWorld(this.stone);let S=this.fear;[[0,.32,2.1,.15,0],[0,.32,1,-.2,1],[.9,.7,.1,.6,2],[0,.4,-1.7,3,3],[.02,.6,-2.85,3.14,4]].forEach(([M,D,A,L,N])=>{let C=N===4?$e(.25,.95,this.knife):S*(.35+.3*Math.sin(b*3+N*2));o.set(N,M,D-.42,A,L+.1*Math.sin(b*.6+N),.94,[C,.35*Math.sin(b*.5+N*2)*(1-S),.1+S*.2,0])})}}}pi();function bp(){let i=r=>{let a=yt((r+6.2)/12.6);return .16+1.5*Math.sin(Math.PI*Math.min(1,a**.72))**.8*(.42+.58*a)},t=Rt((r,a,o)=>{let c=Math.abs(r),l=i(o),h=o>.5?.16*Math.sin(yt((o-.5)/5.2)*Math.PI):0,u=Math.max((Math.hypot(r/.96,(a+h*.6)/(1+h*.4))-l)*.8,o-6.35,-6.2-o);u=Et(u,Wt(r,a+.25,o-5.6,.72,.42,1.15),.5),u=Et(u,Wt(r,a-l*.55-.2,o+2.6,.12,.5,.75),.4),u=Et(u,jt(c,(a+.6)*2.4,o,1,0,2.9,2.9,-1.4,1.9,.5,.42),.4),u=Et(u,jt(c,(a+.6)*2.4,o,2.9,-1.4,1.9,4.4,-2,.4,.42,.14),.3);let d=-6.1-.32*c**1.5,f=Math.max(.05,.72*(1-c/2.3)**.7||.05);return u=Et(u,Math.max(Math.hypot((o-d)/f,a/.13)-1,0)*.12+Math.max(c-2.25,-.06),.18),u+.02*pt(r*1.7,a*1.7,o*1.7)},[-4.7,-2.4,-8],[4.7,2.3,7],ht?.2:.15),n={beat:{value:0}},s=new Je(t,ut({uniforms:n,side:wt,head:`
uniform float beat;`,vertex:`float back_ = clamp((3. - p.z) / 9.5, 0., 1.); float wave_ = sin(beat - back_ * 2.1);
p.y += wave_ * back_ * back_ * 1.35 + .1 * sin(beat); n = normalize(n + vec3(0., 0., cos(beat - back_ * 2.1) * back_ * .35));
float arm_ = smoothstep(1.5, 4.4, abs(p.x)) * step(-1., p.z); p.y += arm_ * (.5 + 1.0 * sin(beat * .5 + .6));`,fragment:`float q = n3(loc * .16), w = n3(loc * .9);
float under_ = smoothstep(.25, -.75, loc.y + .5 * (q - .5) - .12 * abs(loc.z - 2.));
float grooves = smoothstep(.0, .5, sin(atan(loc.x, -loc.y) * 34.)) * smoothstep(-.5, 1., loc.z) * smoothstep(6.4, 5., loc.z) * under_;
c = mix(vec3(.045, .06, .075) * (.7 + .7 * w), vec3(.72, .74, .72), under_ * .85);
c = mix(c, vec3(.75, .77, .74), smoothstep(1.7, 2.6, abs(loc.x)) * step(-1.5, loc.z) * smoothstep(.40, .55, q + .1));
c *= 1. - .5 * grooves; c = mix(c, vec3(.55, .56, .50), smoothstep(.70, .78, w) * step(3.6, loc.z) * .7); shine = .3;`}));return s.frustumCulled=!1,s.visible=!1,ln.add(s),{mesh:s,uniforms:n}}var{camera:Ss,world:Fe,lens:Tn,onPage:Wi,seaAt:ws,setSun:nr,shadeAround:Vr}=_c,Si=(i,e,t)=>new F(i,e,t),tt=(i,e)=>i+(e-i)*Math.random(),te=Gf({step:sy,draw:xu,highest:ht?1.5:2,lowest:.5,resize(i){pu(i);let e=i.H*i.ratio/2;for(let t of[Ts,Wr,er])t.pixel.value=e*1.7;Eu.material.uniforms.pixel.value=it.smoke.pixel.value=e*1.7,Gr.houses.pixel.value=e*(i.W<i.H?.95:1.9),ty()}}),yu=te.isTall,Mu=0;for(let i of["during","until"]){let e=te[i];te[i]=(t,n)=>{let s=Mu,r=()=>s===Mu,a=i==="during"?e(t,n&&((o,c)=>r()&&n(o,c))):e(()=>r()&&t(),n);return new Promise(o=>{a.then(c=>r()&&o(c))})}}var Zt=pp(),Eu=mp(),it=yp(te),as=Mp(),Le=Sp(),Qs=xp(),bs=bp(),Gr=cp(),Ts=yc("bubble",ht?260:460),Wr=yc("sand",160),er=yc("drop",260),Ec=gp();vc.push(bs.mesh,Zt.under,Eu,Ec.mesh,it.pictures.mesh,it.smoke.mesh);var Xr=Zt.stone.material.uniforms.tell,Es=[];{let i=zr(.35),e=yu?[[-2.9,1.06],[2.7,1.1],[-4.6,.9],[4.5,1]]:[[-7.6,1.06],[-10.6,.95],[5.9,1.12],[8.9,1],[-4.9,.85]];for(let[t,n]of e){let s=new Je(i,ut({uniforms:{shake:{value:0}},fragment:`${kr} c *= vec3(.80, .74, .64) * (.82 + .3 * big);`})),r=-11.4-Math.random()*.8;Object.assign(s.userData,{x:t,z:r,size:n*1.12,from:yu?9:16,in:0,knock:0}),s.visible=!1,s.frustumCulled=!1,ln.add(s),Es.push(s)}}function ir(i){let e=i==="lagoon"||i==="village";Zt.land.visible=e,Zt.under.visible=e,it.group.visible=i==="village",as.group.visible=i==="quarry",Le.group.visible=i==="voyage"||i==="village",Le.isAtHome=i==="village";for(let t of[Le.raft,Le.line])t.visible=i==="voyage";Zt.stone.visible=i!=="quarry",Ec.mesh.visible=i==="voyage",bs.mesh.visible=!1,i==="quarry"&&Fe.stoneAt.value.set(0,-99,0),Gr.show(i==="high"),Eu.visible=e||i==="voyage",Fe.shadeOn.value=i==="high"||i==="lagoon"&&ht?0:1;for(let t of[Ts,Wr,er])t.clear();Fe.still.value=0,Fe.ring.value.y=0,Ss.far=i==="high"?4e3:900}var gt={x:0,y:Xt(0,0)+$s.R*.7,z:0,turn:0,tilt:-.35,roll:.4},wp=()=>Zt.lay(gt.x,gt.y,gt.z,gt.turn,gt.tilt,gt.roll),ke={at:Si(0,0,5),to:Si(0,0,0),fov:50,shot:void 0,since:0,k:1,seconds:1,from:{at:Si(),to:Si(),fov:50},shake:0},Ks={at:Si(),to:Si(),fov:50};function kt(i,e=0,t=ti){ke.from.at.copy(ke.at),ke.from.to.copy(ke.to),ke.from.fov=ke.fov,Object.assign(ke,{shot:i,since:0,seconds:e,k:e?0:1,ease:t}),e||Ep(0)}function Ep(i){if(!ke.shot)return;ke.since+=i,ke.k<1&&(ke.k=Math.min(1,ke.k+i/ke.seconds)),ke.shot(ke.since,Ks);let e=ke.ease?ke.ease(ke.k):1;if(ke.at.lerpVectors(ke.from.at,Ks.at,e),ke.to.lerpVectors(ke.from.to,Ks.to,e),ke.fov=$e(ke.from.fov,Ks.fov,e),ke.k>=1&&(ke.at.copy(Ks.at),ke.to.copy(Ks.to),ke.fov=Ks.fov),Ss.position.copy(ke.at),Ss.fov=ke.fov,Ss.lookAt(ke.to),!vt){let t=te.time;Ss.rotation.x+=.0035*Math.sin(t*.63)+ke.shake*.022*Math.sin(t*17),Ss.rotation.y+=.0035*Math.sin(t*.47+2)+ke.shake*.018*Math.sin(t*13.3+1),Ss.rotation.z+=ke.shake*.02*Math.sin(t*9.1)}ke.shake*=Math.exp(-i*3.4),Ss.updateMatrixWorld()}var Ie=(i,e)=>te.isTall?e:i,cn={hole(i,e){let t=Fe.sunUnder.value,n=1.18;e.at.set(gt.x-t.x*n,gt.y-t.y*n,gt.z-t.z*n),e.to.set(gt.x,gt.y,gt.z),e.to.y-=.105,e.fov=Ie(66,78)},hero(i,e){let t=vt?0:Math.sin(i*.09)*.55;e.at.set(Ie(1.75,.9)+t,-3.6+.02*i,Ie(-4.7,-6.1)),e.at.y=Math.max(e.at.y,Xt(e.at.x,e.at.z)+.3),e.to.set(Ie(-.25,0),Ie(-1.75,-1.7),0),e.fov=Ie(62,74)},quarry(i,e){let t=as.block.position,n=Fe.sun.value,s=ti(ke.done??0),r=Ie(5.7,5.9);e.at.set($e(-1.5+.05*i,t.x-n.x*r,s),$e(7.7,t.y-n.y*r,s),$e(Ie(4.6,5),t.z-n.z*r,s)),e.to.set($e(.25,t.x,s),$e(Ie(8.2,8),t.y+Ie(.3,.5),s),t.z),e.fov=Ie(52,74)},sail(i,e){if(te.isTall){e.at.set(3.4-.12*i,3.5+.1*i,Le.way-21.5+.2*i),e.to.set(.2,1.5,Le.way-6),e.fov=60;return}e.at.set(Ie(9.5,13)-.18*i,2.1+.12*i,Le.way+2.5-.5*i),e.to.set(0,1.5,Le.way-Ie(5,6.2)),e.fov=Ie(46,66)},swell(i,e){e.at.set(Ie(-10,-13)+.3*i,1.6+Math.max(0,ws(-10,Le.way-14)+.8),Le.way-17),e.to.set(0,1.3,Le.way-6),e.fov=Ie(38,60)},rope(i,e){Le.canoe.localToWorld(e.at.set(Ie(-.85,-.6),1.62,-3.15)),e.at.y=Math.max(e.at.y,ws(e.at.x,e.at.z)+1,ws(e.at.x,e.at.z-2.5)+.9),e.to.copy(Le.raft.position).lerp(e.at,.2),e.to.y+=Ie(0,-.35),e.to.x+=Ie(.55,.1),e.fov=Ie(58,74)},split(i,e){e.at.set(Ie(.35,0),Fe.sea.value+.0035,Ie(7.4,7.6)),e.to.set(0,Ie(-.76,-.72),0),e.fov=Ie(48,63)},crowd(i,e){e.at.set(Ie(.8,0)+.5*Math.sin(i*.13),2.6+.1*Math.sin(i*.2),Ie(1.2,.6)),e.to.set(0,Ie(2.75,3.3),-18),e.fov=Ie(43,62)},dip(i,e){e.at.set(Ie(2.3,1.2),-1.7,Ie(4.9,5.8)),e.to.set(-.1,Ie(-2.25,-2.3),0),e.fov=Ie(58,70)},rise(i,e){let t=i/6,n=t*t*(1+t);e.at.set(.3*(1-t),.0035+n*34,7.4+13*n),e.to.set(0,-.76+n*2.4,-6*Nt(t)),e.fov=$e(Ie(48,63),Ie(56,70),Nt(t))},world(i,e){let t=ti(yt(i/17));e.at.set($e(Mi.x+3.2,0,t),$e(2.6,Ie(84,98),t**1.5),$e(Mi.z+9.5,Ie(98,100),t**1.3)),e.to.set($e(Mi.x-1.4,0,t),0,$e(Mi.z-2,Ie(-14,-8),t));let n=ke.turn??0,[s,r]=[e.at.x-e.to.x,e.at.z-e.to.z];e.at.x=e.to.x+s*Math.cos(n)+r*Math.sin(n),e.at.z=e.to.z-s*Math.sin(n)+r*Math.cos(n),e.fov=Ie(50,66)},dive(i,e){let t=yt(i/2.4),n=t**3;e.at.set(0,$e(Ie(84,98),.4,1-(1-n)**1.4),$e(Ie(98,100),.2,1-(1-t)**2.2)),e.to.set(0,0,$e(Ie(-14,-8),0,Nt(t*1.5))),e.fov=Ie(50,66)}},Mc=Si();function Tu(){let{x:i,y:e}=Wi(Mc.x,Mc.y,Mc.z);return{x:i,y:e,size:Math.min(innerWidth,innerHeight)*.12}}function ty(){Mc.set(gt.x,gt.y,gt.z)}var ny=document.querySelector("#hands"),tr=Object.assign(document.createElement("button"),{type:"button",id:"hand",hidden:!0}),Hr=Object.assign(document.createElement("div"),{id:"hint"});Hr.setAttribute("aria-hidden","true");ny.append(Hr,tr);var En,Jt=i=>{En=i,tr.hidden=!i,i&&tr.setAttribute("aria-label",Ht.of(i.name))},Au=!1,Sc={x:0,y:0};addEventListener("pointerdown",i=>{i.target.closest?.("button:not(#hand), dialog")||(Au=!0,Sc={x:i.clientX,y:i.clientY},En?.touch?.(i.clientX,i.clientY))});addEventListener("pointermove",i=>{Au&&(En?.slide?.(i.clientX,i.clientY,i.clientX-Sc.x,i.clientY-Sc.y),Sc={x:i.clientX,y:i.clientY})});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>Au=!1);tr.addEventListener("click",i=>i.detail===0&&Tp());var Tp=()=>{if(!En)return;let{x:i,y:e}=En.at();En.press?En.press():En.touch(i,e)};addEventListener("keydown",i=>{if(document.querySelector("dialog[open]"))return;let e={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[i.key];e&&En?.move?(En.move(...e),i.preventDefault()):(i.key===" "||i.key==="Enter")&&!i.repeat&&(document.activeElement===document.body||document.activeElement===tr)&&(Tp(),i.preventDefault())});function iy(){let i=En?.at?.();if(!i)return void(Hr.style.opacity=0);let e=i.size??74;Hr.style.transform=tr.style.transform=`translate(${i.x}px, ${i.y}px)`,Hr.style.setProperty("--size",`${e}px`),Hr.style.opacity=te.idle>(En.patience??2.6)&&!En.isQuiet?1:0}var os=it.places,Ru=!1,en={a:0,b:0,c:0,wa:.25,wb:.9,wc:.3},gn=0,Ap=1,bi=1,ae={act:"start",isOver:!1,blows:0,strands:0,given:0,lies:0,mostLies:0,hasTipped:!1,rounds:0,reached:0,steps:0};function sy(i,e){if(Fe.time.value=e,Fe.waves.value=e*(vt?.6:1),Le.group.visible){if(Le.isAtHome)Le.canoe.position.set(yu?5.2:10.8,.42,-11.6),Le.canoe.rotation.set(-.1,-.5,.05,"YXZ");else if(Le.update(i,e),!Ru){let r=Le.stone,a=ae.slip??0,o=Le.raft.localToWorld(Si(a*a*3.4,.62-Math.max(0,a-.55)*2.4,0));Zt.lay(a?o.x:r.x,a?o.y:r.y,a?o.z:r.z,Le.raft.rotation.y,Math.PI/2+Le.raft.rotation.x,Le.raft.rotation.z)}}ae.step?.(i,e),Ep(i),Zt.update(e,i),it.update(i,e),as.update(i,e);for(let r of[Ts,Wr,er])r.update(i,e);Gr.houses.now.value+=i,Fe.ring.value.x+=i*7,Fe.ring.value.y*=Math.exp(-i*.9),Xr.value*=Math.exp(-i*1.1),Tn.light.value=At(Tn.light.value,bi,i,1.6),Es.forEach(r=>{let a=r.userData;if(!r.visible)return;a.in=Math.min(1,a.in+i/1.5),a.knock*=Math.exp(-i*5);let o=Qh(a.in),c=$e(a.from,a.x,o);r.scale.setScalar(a.size),r.position.set(c,Xt(c,a.z)+$s.R*a.size*.93,a.z),r.rotation.set(-.22*Nt(a.in*3-2)+.05*a.knock*Math.sin(e*40),.15*Math.sin(a.x),-(c-a.x)/($s.R*a.size),"YXZ")});let t=Math.sin(e*.6)*.015;Qs.position.y=t-.1,Qs.rotation.z=t;let n=document.querySelector("#together-line"),s=n?.classList.contains("shown")&&!["high","middle"].includes(n.dataset.at);Tn.deep.value=At(Tn.deep.value,s?ry[ae.act]??.7:0,i,s?2.6:1.8),iy()}var ry={lying:.8,quarry:.7,rope:.35,tell:1,village:1,pay:1,lie:1,ships:1,rise:1,world:.65};function Cu(i,e=1){Fe.ringAt.value.copy(i),Fe.ring.value.set(0,vt?e*.5:e)}var As=(i,e,t)=>te.during(t,n=>Tn.white.value=$e(i,e,Nt(n))),bc=(i,e,t)=>te.during(t,n=>Tn.dark.value=$e(i,e,Nt(n)));async function Rp(){ae.act="lying",ir("lagoon"),Fe.sea.value=0,Fe.swell.value=0,Fe.storm.value=0,Fe.chop.value=1,Fe.shafts.value=1.25,Gi.strength=.32,Js.value=1,nr(24,6),Vr(0,-3,0,13),wp(),bi=Tn.light.value=1.12,kt(cn.hole)}async function ay(){await Rp(),ot.under(.7),Me.mood("open",{loud:.4,open:520}),await tu(te,{to:Tu,seconds:1.8});let i=0,e=()=>{i++,ot.stone(.55,i%2?38:33),Cu(Fe.stoneAt.value,1),Xr.value=1.3,Zt.fish.fear=1,ke.shake=.5;for(let n=0;n<26;n++){let s=Math.random()*6.283;Wr.add(Math.cos(s)*tt(.5,1.7),Xt(0,0)+.05,Math.sin(s)*.5,Math.cos(s)*.5,tt(.1,.5),Math.sin(s)*.5,tt(.1,.3),tt(1.6,3),.18,.22)}for(let n=0;n<14;n++)Ts.add(tt(-1.2,1.2),gt.y+tt(-.6,1.3),tt(-.3,.3),0,.3,0,tt(.012,.04),4,.9)};Jt({name:"doTouch",at:()=>({...Wi(gt.x,gt.y+.75,gt.z),size:110}),touch:e,patience:1.2}),await te.wait(.9),kt(cn.hero,5.2),await te.wait(2.4);let t=Ht.say("rich",{seconds:3.6});await te.until(()=>i>0,7.5),i||e(),await t,await te.wait(.5),await Ht.say("seen",{seconds:3.4}),Jt(),await te.wait(.4),kt((n,s)=>{cn.hero(0,s);let r=Fe.sunUnder.value;s.to.copy(s.at).addScaledVector(r,5),s.at.addScaledVector(r,.4*n),s.fov=Ie(58,70)},1.9),Me.air({from:300,to:3e3,seconds:1.6,loud:.12,attack:.9,wet:.8}),await te.wait(.7),await As(0,1,.9)}var qa=7;async function oy(){ae.act="quarry",ae.blows=0,ir("quarry"),Fe.sea.value=0,Fe.chop.value=1,Gi.strength=.22,as.reset(),nr(13,188),Vr(0,7.4,-1,8),bi=Tn.light.value=.88,ke.done=0,kt(cn.quarry),ot.shore(.8),Me.mood("warm",{loud:.34,open:620});let i=()=>{if(ae.blows>=qa)return;ae.blows++;let e=ae.blows===qa;as.blow(ae.blows/qa,e),ot.chisel(ae.blows-1,e),ke.shake=e?1:.4,e&&(Xr.value=0)};for(Jt({name:"doCut",touch:i,at:()=>({...Wi(as.block.position.x+.5,as.block.position.y+.5,as.block.position.z+.4),size:120}),patience:1.6}),As(1,0,1.1),te.wait(.8).then(()=>Ht.say("cut",{seconds:5.2})),ae.step=e=>ke.done=At(ke.done,ae.blows/qa,e,.9),await te.wait(1.2);ae.blows<qa;){let e=ae.blows;await te.until(()=>ae.blows>e,e?te.idle>5?.62:2.4:4.2),ae.blows===e&&i(),await te.wait(.18)}Jt(),Me.mood("home",{loud:.5,open:1100,seconds:1.2}),await te.wait(vt?1.2:2.9),ae.step=void 0,await As(0,1,.8)}async function ly(){ae.act="sail",ae.slip=0,Ru=!1,ir("voyage"),Js.value=0,Fe.sea.value=0,Fe.shafts.value=.8,Fe.take.value.set(.13,.04,.022),Fe.give.value.set(3e-4,.0044,.0074),nr(36,62),Gi.strength=.26,gn=0,bi=Tn.light.value=1.05,Object.assign(Le,{way:0,isCut:!1,pull:0,fear:0,knife:0,speed:2.6}),Le.rope.cut.value=Le.rope.snap.value=Le.rope.hum.value=0,Le.rope.sag.value=.45,Cp.foamOn.value=.14;let i=0;ae.step=e=>{if(gn=At(gn,i,e,.62),Fe.storm.value=gn,Fe.swell.value=$e(.34,1.45,gn),Fe.chop.value=$e(1.1,1.75,gn),Ec.much.value=Nt(gn*1.6-.5),Le.fear=Nt(gn*1.4-.3),Le.isCut||(Le.pull=$e(0,1,Nt(gn*1.3-.3))*(.85+.15*Math.sin(te.time*2.1)),Le.rope.sag.value=$e(.45,.08,gn)),Vr(0,0,Le.way-6,13),bi=$e(1.05,1.9,gn),ot.sea(gn),gn>.4&&Math.random()<e*34){let t=Le.way+tt(-5,4.5);er.add(tt(-.8,.8),ws(0,t)+.4,t,tt(-1.4,2.4),tt(1.5,4.6),tt(-2,1),tt(.01,.045),1.1,.5)}},Fe.swell.value=.34,Le.update(0,te.time),kt(cn.sail),Me.mood("lift",{loud:.42,open:900}),As(1,0,.8),await te.wait(4.6),i=1,Me.mood("tense",{loud:.5,open:480,seconds:2.5}),await te.wait(3),kt(cn.swell),await te.wait(4),kt(cn.rope),await cy()}async function cy(){ae.act="rope",ae.strands=0,Ht.say("storm",{seconds:1/0});let i=Si(),e=()=>i.lerpVectors(Le.rope.a.value,Le.rope.b.value,.14),t=!0,n=()=>{if(!t||ae.strands>=3)return;t=!1,ae.strands++,Le.knife=1,Le.rope.cut.value=ae.strands/3,Le.rope.hum.value=1,ot.strand(ae.strands),ke.shake=.8;let l=e();for(let h=0;h<16;h++)er.add(l.x,l.y,l.z,tt(-1.2,1.2),tt(.4,2.6),tt(-1.2,1.2),tt(.004,.012),.7,.8);te.wait(.32).then(()=>t=!0)},s=(l,h,u,d)=>{let f=e(),m=Wi(f.x,f.y,f.z);Math.hypot(l-m.x,h-m.y)<130&&Math.hypot(u,d)>3&&n()},r=ae.step;for(ae.step=(l,h)=>{r(l,h),Le.knife=At(Le.knife,.15,l,5),Le.rope.hum.value=Math.max(.35,At(Le.rope.hum.value,.35,l,3))},Jt({name:"doRope",touch:n,slide:s,at:()=>{let l=e();return{...Wi(l.x,l.y,l.z),size:96}},patience:1.4});ae.strands<3;){let l=ae.strands;await te.until(()=>ae.strands>l,l?te.idle>6?.9:2.6:5.5),ae.strands===l&&n(),await te.wait(.4)}Jt(),Ht.hush(),Le.isCut=!0,ot.snap(),ke.shake=vt?.4:2;let a=Le.raft,o=Le.way,c=ke.at.clone();kt((l,h)=>{h.at.set(c.x,c.y+.35+.1*l,c.z-.9*Nt(l/3)*3),h.to.copy(a.position),h.to.y+=.3,h.at.y=Math.max(h.at.y,ws(h.at.x,h.at.z)+.9,ws(h.at.x,h.at.z-3)+.8),h.fov=Ie(50,66)},1),Me.mood("dark",{loud:.3,open:300,seconds:.8}),await te.during(vt?2.4:3.1,(l,h)=>{if(Le.rope.snap.value=yt(h/.55),Le.pull=At(Le.pull,-.5,.03,3),Le.speed=5,a.position.y=ws(a.position.x,a.position.z)-.1-.9*l*l,a.position.z=At(a.position.z,o-13.6,.02,1),a.rotation.z=-1.15*Nt(l*1.25)**1.5,a.rotation.x=.16*Math.sin(h*2),ae.slip=Nt(l*1.3-.35),l>.55&&!ae.splashed){ae.splashed=!0,ot.splash(.9);for(let u=0;u<130;u++){let d=Math.random()*6.283;er.add(a.position.x+1.6+Math.cos(d)*1.1,ws(1.6,a.position.z),a.position.z+Math.sin(d)*1.3,Math.cos(d)*tt(.4,2.8),tt(2,7.5),Math.sin(d)*tt(.4,2.6),tt(.02,.09),1.6,.8)}}})}async function hy(){ae.act="sink",Js.value=0,Ru=!0,ae.splashed=!1,Ht.hush();let i=Si(Le.raft.position.x+1.4,-.9,Le.raft.position.z),e=i.clone();Object.assign(en,{a:.5,b:1.3,c:0,wa:.3,wb:.85,wc:.24}),Le.speed=1.2,Le.isCut=!0,Le.line.visible=!1;for(let h of[Ts,Wr,er])h.clear();ot.silence(.12),ot.under(1),Me.air({from:900,to:140,seconds:1.4,loud:.5,type:"lowpass",attack:.01,wet:.8}),Me.mood("alone",{loud:.4,open:260,seconds:2}),Fe.shafts.value=2,Fe.take.value.set(.12,.034,.021),Fe.give.value.set(4e-4,.0042,.0092),nr(48,40),Gi.strength=.34;let t=0,n=0,s=1;ae.step=(h,u)=>{for(t=At(t,1.75,h,.8),e.y-=t*h,e.x+=.22*Math.sin(u*.7)*h,e.z+=.18*Math.cos(u*.55)*h,en.a+=en.wa*h,en.b+=en.wb*h,en.c+=en.wc*h,en.wa=At(en.wa,.24,h,.35),en.wb=At(en.wb,.62,h,.35),Zt.lay(e.x,e.y,e.z,en.a,en.b,en.c),gn=At(gn,.12,h,.32),Fe.storm.value=gn,Fe.swell.value=1.1,Ec.much.value=0,n+=h*90*s;n>1;n--){let[d,f]=[Math.random()*6.283,tt(.4,1.4)],m=Si(Math.cos(d)*f,Math.sin(d)*f,0).applyEuler(Zt.stone.rotation);Ts.add(e.x+m.x,e.y+m.y,e.z+m.z,0,.2,0,.014+.075*Math.random()**3,tt(2.5,5.5),1),Math.random()<.05&&ot.bubble()}s=At(s,.22,h,.25),Vr(e.x,e.y,e.z,6)},Jt({name:"doSpin",isQuiet:!0,at:()=>({...Wi(e.x,e.y,e.z),size:120}),touch(){en.wb+=.9,s=1,ot.stone(.16,26),Cu(e,.6)},slide(h,u,d,f){en.wa=yt(en.wa+d*.012,-4,4),en.wb=yt(en.wb+f*.012,-4,4)}}),bi=Tn.light.value=1.5,kt((h,u)=>{u.at.set(i.x+Ie(2.3,1.4),i.y-9.4-.25*h,i.z+Ie(3.4,3.8)),u.to.copy(e),u.fov=Ie(56,72)}),await te.wait(6),bi=1.7,kt((h,u)=>{let d=2.3+h*.1,f=Ie(6.2,9.5)+h*.25;u.at.set(e.x+Math.cos(d)*f,e.y-1.5,e.z+Math.sin(d)*f),u.to.copy(e),u.to.y+=Ie(1.1,1.8),u.fov=Ie(52,66)},2.6),Me.mood("dark",{loud:.4,open:300,seconds:3});let r=2.7,[a,o]=[Math.cos(r),Math.sin(r)];bs.mesh.visible=!0;let c=(h,u)=>{let d=$e(-15,13,h),f=Ie(13,12)+3*(2*h-1)**2,m=bs.mesh.position,v=m.clone();m.set(e.x-a*f-o*d,e.y+$e(-1.6,4.4,h),e.z-o*f+a*d),bs.uniforms.beat.value=u*(vt?.8:1.25),h>.01&&bs.mesh.lookAt(m.clone().multiplyScalar(2).sub(v).setY(m.y+(m.y-v.y)*.35+.04)),bs.mesh.rotateZ(-.22+.1*Math.sin(u*.5))};te.during(10.5,c).then(()=>bs.mesh.visible=!1),te.wait(1.2).then(ot.whale),await te.wait(8.8);let l=e.y+5.2;kt((h,u)=>{u.at.set(e.x+.9,l-.5*h,e.z+1.6),u.to.copy(e),u.fov=Ie(54,68)},1.6),te.during(5.2,h=>{bi=$e(1.7,.85,h)}),await te.wait(4.9),Jt(),await bc(0,1,.7),await uy()}async function uy(){ae.act="land",ir("lagoon"),Js.value=0,Fe.sea.value=24,Fe.swell.value=0,Fe.storm.value=0,Fe.shafts.value=3.4,nr(52,10),Fe.take.value.set(.11,.032,.021),Fe.give.value.set(5e-4,.0058,.0105),Vr(0,-3,0,13),Zt.under.visible=!0,Zt.fish.visible=!1,bi=Tn.light.value=2.1;let i=gt.y+11,e=1.9,t=0,n=!1,s={turn:1.4,tilt:-1,roll:-1.4};kt((r,a)=>{a.at.set(Ie(-2.7,-1.2),-3.35,Ie(-5.6,-6.8)),a.at.y=Math.max(a.at.y,Xt(a.at.x,a.at.z)+.4),a.to.set(0,$e(i,-2.4,.42),0),a.fov=Ie(60,74)}),ae.step=(r,a)=>{if(n)t+=r,Zt.lay(gt.x,gt.y,gt.z,gt.turn,gt.tilt+.42*Math.exp(-t*1.7)*Math.cos(t*3.4),gt.roll);else{i-=e*r;let o=Nt(1-(i-gt.y)/11);if(Zt.lay(gt.x+.3*Math.sin(i),i,gt.z,$e(s.turn,gt.turn,o),$e(s.tilt,gt.tilt+.42,o),$e(s.roll,gt.roll,o)),Math.random()<r*12&&Ts.add(tt(-1,1),i+1,tt(-.3,.3),0,.3,0,tt(.01,.03),4,.8),i<=gt.y){n=!0,ae.hasLanded=!0,ot.land(),ke.shake=vt?.4:2.2;for(let c=0;c<150;c++){let l=Math.random()*6.283,h=tt(.9,3.6);Wr.add(Math.cos(l)*tt(.5,1.5),Xt(0,0)+tt(0,.15),Math.sin(l)*.45,Math.cos(l)*h,tt(.05,.3)+.22*h*Math.random(),Math.sin(l)*h,tt(.07,.24),tt(3,7),.42,.13)}}}},bc(1,0,.9),await te.until(()=>n,9),Me.mood("alone",{loud:.12,open:220,seconds:.6}),await te.wait(4.6),await bc(0,1,1.3),await te.wait(.7),Zt.fish.visible=!0}var Cp=za.uniforms,ls=i=>Wi(i.x,i.y+i.chest,i.z);function Ya(i,e,t=()=>!0){let n,s=1/0;return os.forEach((r,a)=>{if(!it.memory.heads[a].isHere||!t(r))return;let o=ls(r),c=Wi(r.x,it.top(r),r.z),l=Math.min(Math.hypot(o.x-i,o.y-e),Math.hypot(c.x-i,c.y-e));l<s&&([n,s]=[r,l])}),s<62?n:void 0}var xn,Su=i=>(e,t)=>{let n=ls(xn),s,r=1/0;os.forEach((a,o)=>{if(a===xn||!it.memory.heads[o].isHere||!i(a))return;let c=ls(a),[l,h]=[(c.x-n.x)*e+(c.y-n.y)*t,Math.abs((c.x-n.x)*t)+Math.abs((c.y-n.y)*e)];l>6&&l+h*2.2<r&&([s,r]=[a,l+h*2.2])}),s&&(xn=s)},Ka=()=>os.filter((i,e)=>it.memory.heads[e].isHere),Iu=i=>i.role!=="child"&&!i.byFire,bu=(i=()=>!0)=>{let e=Ka().filter(i);return e[Math.floor(Math.random()*e.length)]};it.onChange=(i,e)=>{let t=ls(i),n=e?.owner===-1;ot.head(te.time,yt(t.x/innerWidth*1.6-.8,-.9,.9),n,ae.act==="lie"&&!n)};async function Ip(){ae.act="village",ir("village"),Zt.fish.visible=!0,Js.value=1,wp(),Fe.sea.value=0,Fe.swell.value=0,Fe.storm.value=0,Fe.still.value=1,Fe.chop.value=.9,Fe.shafts.value=.9,Fe.take.value.set(.11,.03,.021),Fe.give.value.set(4e-4,.0052,.0082),Cp.foamOn.value=1,nr(30,56),Vr(0,4,-20,Ie(27,25)),Gi.strength=.18,bi=Tn.light.value=.92,ae.step=void 0,kt(cn.split),ot.shore(1),Me.mood("warm",{loud:.36,open:760})}async function dy(){await Ip();let i=os.filter(({isFirst:a})=>a).reduce((a,o)=>Math.hypot(o.x,o.z+13.5)<Math.hypot(a.x,a.z+13.5)?o:a),e=os.filter(a=>a.isFirst&&Iu(a)).reduce((a,o)=>Math.abs(o.x-Ie(4.2,1.8))+Math.abs(o.z+16)<Math.abs(a.x-Ie(4.2,1.8))+Math.abs(a.z+16)?o:a),t=!1,n=Ka().filter(a=>a!==i&&a.i!==e.i&&a.role==="adult"&&!a.sits).sort((a,o)=>Math.abs(o.x)-Math.abs(a.x))[0];it.late(n.i),kt(cn.crowd),bc(1,0,1.2);let s=Ht.say("home",{seconds:4.2}),r=()=>{t||(t=!0,ot.start(),it.memory.say(it.memory.heads[i.i],e.i),it.truth=it.memory.heads[i.i].picture,i.arms=1,te.wait(.5).then(()=>it.hurry(n.i)))};await te.wait(1.4),Jt({name:"doTell",touch:r,at:()=>({...ls(i),size:84}),patience:1.2}),await te.until(()=>t,4.6),r(),Jt(),await te.until(()=>it.memory.heads[n.i].isHere&&it.memory.share(e.i)>=1,9),await te.wait(.25),$a(.24),await s,kt(cn.split,3),await te.wait(.5),await Ht.say("counts",{seconds:3.6})}function Za(i){let e=it.memory.heads,t=os[it.truth.owner];if(!i||i===t||!fy(e[t.i].picture,it.truth))return!1;ot.start(),it.memory.say(e[t.i],i.i),it.truth=e[t.i].picture,t.arms=i.arms=1,it.pay(i,t);for(let n=0;n<12;n++)te.wait(.8+n*.16).then(()=>ot.basket(yt(t.x/14,-.8,.8)));return ae.given++,ae.lastGift=te.time,!0}var fy=(i,e)=>i?.owner===e?.owner&&i?.turn===e?.turn,$a=i=>{ot.agreed(i),it.agree()},_u=()=>it.memory.share(it.truth.owner)>=1;async function py(){ae.act="pay",Me.mood("open",{loud:.36,open:900});let i=r=>r.i!==it.truth.owner&&Iu(r),e=()=>{let r=os[it.truth.owner];xn=Ka().filter(i).sort((a,o)=>Math.hypot(o.x-r.x,o.z-r.z)-Math.hypot(a.x-r.x,a.z-r.z))[Math.floor(Math.random()*6)]};e(),Jt({name:"doPay",patience:1.8,at:()=>({...ls(xn),size:70}),touch:(r,a)=>Za(Ya(r,a,i))&&e(),press:()=>Za(xn)&&e(),move:Su(i)});let t=Ht.say("pay",{seconds:5.4});await te.until(()=>ae.given>0,5),ae.given||(Za(xn),e()),await te.until(_u,7),$a(.2),await t;let n=ae.given;kt(cn.dip,1.7),ot.under(.6),await te.wait(1.5),ot.stone(.4),Xr.value=.8,await Ht.say("still",{seconds:2.6}),kt(cn.split,1.6),ot.shore(1);let s=te.time+11;for(;te.time<s&&ae.given<n+6;){let r=ae.given;await te.until(()=>ae.given>r,te.idle>5?2.3:4.5),ae.given===r&&(await te.until(_u,3),Za(xn),e())}await te.until(_u,6),$a(.2),Jt(),await te.wait(.8)}async function my(){ae.act="lie",ae.lies=ae.mostLies=0,Me.mood("tense",{loud:.3,open:520,seconds:2});let i=it.memory,e=l=>i.heads[l.i].picture?.owner!==-1,t=0,n=l=>{!l||te.time<t||!e(l)||(t=te.time+.27,i.lie(i.heads[l.i]),ae.lies++)};kt(cn.crowd,2.4),ae.step=()=>ae.mostLies=Math.max(ae.mostLies,i.share(-1)),xn=bu(),Jt({name:"doLie",patience:1.6,at:()=>({...ls(xn),size:70}),touch:(l,h)=>n(Ya(l,h)),slide:(l,h)=>n(Ya(l,h,e)),press:()=>(n(xn),xn=s(xn)),move:Su(()=>!0)});let s=l=>Ka().filter(h=>h!==l&&e(h)).sort((h,u)=>Math.hypot(h.x-l.x,h.z-l.z)-Math.hypot(u.x-l.x,u.z-l.z))[0]??l,r=async l=>{let h=bu();for(let u=0;u<l&&te.idle>4;u++)n(h),h=s(h),await te.wait(.3)};Ht.say("lie",{seconds:4.2}),await te.until(()=>ae.lies>0,4.6);let a=te.time+13,o=()=>i.share(-1)>=.97;for(let l of[1,3,10]){if(te.time>a||o())break;te.idle>4&&await r(l),await te.until(o,te.idle>4?2.6:Math.max(.1,Math.min(4.5,a-te.time)))}o()&&(ae.hasTipped=!0,Jt(),ot.silence(.3),ot.doubt(),await te.wait(2.4),ot.shore(1)),Ht.say("others",{seconds:3.8}),Me.mood("warm",{loud:.36,open:800,seconds:1.4}),it.come(),await te.until(()=>i.heads.every(({isHere:l})=>l),6),await te.until(()=>i.share(-1)<.02,9),$a(.2),t=0,ae.lies=0,ae.mostLies=0,Jt({name:"doLie",patience:1.2,at:()=>({...ls(xn),size:60}),touch:(l,h)=>n(Ya(l,h)),slide:(l,h)=>n(Ya(l,h,e)),press:()=>(n(xn),xn=s(xn)),move:Su(()=>!0)});let c=te.time+11;await te.until(()=>ae.lies>0,1.6),te.idle>4&&await r(18),await te.until(()=>ae.lies===0||te.time>c,Math.max(.1,te.idle>4?1.5:c-te.time)),ae.peak=ae.mostLies,Jt(),await Ht.say("half",{seconds:3.8}),await te.until(()=>i.share(-1)===0,6),ae.isHealed=i.share(-1)===0&&i.share(it.truth.owner)>=.99,$a(.22),ae.step=void 0}async function gy(){ae.act="ships",Me.mood("lift",{loud:.3,open:700}),Qs.visible=!0,kt(cn.split,2.4);let[i,e]=Ie([34,14.6],[24,12.4]);Qs.rotation.set(0,-Math.PI/2+.12,0),Qs.position.z=-5.2,te.during(6,o=>Qs.position.x=$e(i,e,Qh(o))),Me.note("horn",45,{loud:.1,long:1.4,pan:.8,wet:.8}),await te.wait(1.6),Ht.say("ships",{seconds:6.4}),Es.forEach((o,c)=>{te.wait(c*.55).then(()=>(o.visible=!0,o.userData.in=0,te.wait(1.2))).then(()=>ot.dull(yt(o.userData.x/10,-.8,.8)))}),await te.wait(3.6),ae.knocks=0;let t=!1,n=o=>{ae.knocks++,o.userData.knock=1,ot.dull(yt(o.userData.x/10,-.8,.8))},s=()=>{t=!0,ot.stone(.6),Xr.value=1.4,Cu(Fe.stoneAt.value,1.1),Zt.fish.fear=.7;for(let o of Ka())te.wait(Math.hypot(o.x,o.z)*.035-.3).then(()=>(o.glow=.85,o.nod=1))},r=0,a=[...Es,Zt.stone];Jt({name:"doKnock",patience:1.6,at:()=>({...Wi(a[r].position.x,a[r].position.y,a[r].position.z),size:90}),touch(o,c){let l=a.map(h=>({mesh:h,...Wi(h.position.x,h.position.y,h.position.z)})).find(h=>Math.hypot(h.x-o,h.y-c)<h.metre*1.7);l&&(l.mesh===Zt.stone?s():n(l.mesh),r=a.length-1)},press:()=>a[r]===Zt.stone?s():n(a[r]),move:o=>r=(r+o+a.length)%a.length}),await te.until(()=>ae.knocks>0||t,2.2),!ae.knocks&&!t&&n(Es[0]),await te.wait(.9),ae.knocks<2&&!t&&n(Es[1]),r=a.length-1,await te.until(()=>t,3.2),t||s(),await te.wait(2.8),Jt()}async function xy(){ae.act="rise",Me.mood("night",{loud:.2,open:420,seconds:1.5}),await Ht.say("strangers",{seconds:3.4}),ot.silence(.5),await te.wait(1.9),kt(cn.rise),Fe.still.value=1,te.during(2,i=>Fe.still.value=1-i),Me.air({from:200,to:2400,seconds:4.6,loud:.2,attack:3.4,wet:.8}),await te.wait(4.4),await As(0,1,1)}function wc(i){Ap=i,Gr.look.hour.value=i,nr($e(2.5,13,i),196)}async function vy(){ae.act="world",ir("high"),Qs.visible=!1;for(let s of Es)s.visible=!1;Gi.strength=Ie(.42,.3),bi=Tn.light.value=1,wc(1),ke.turn=0,kt(cn.world),ot.high(),ot.theme(),Me.mood("home",{loud:.6,open:1500,seconds:1.5}),As(1,0,1.3);let i=s=>{let{steps:r,reached:a,last:o}=Gr.tell(s);return ae.rounds++,Object.assign(ae,{steps:r||ae.steps,reached:a}),e=te.time,s||ot.round(ae.rounds),o},e=te.time;ae.step=()=>wc($e(0,1,1-Nt((ke.since-6)/12))),await te.wait(.7),i(!0),Jt({name:"doRound",isQuiet:!0,at:()=>({x:innerWidth/2,y:innerHeight*.5,size:120}),touch:()=>te.time>e+.9&&i(),slide:(s,r,a)=>ke.turn=yt(ke.turn-a*.0012,-.5,.5)}),await te.wait(6.8),Ht.say("minutes",{seconds:4.4});let t=async s=>{for(let r=0;r<s;r++)te.time>e+1.2&&i(),await te.wait(2.35)};await t(3),await te.wait(.4);let n=Ht.say("name",{seconds:3.6});await t(2),await n,Ht.say("last",{seconds:5}),await t(3),Jt(),ae.step=void 0}async function _y(){ae.act="end",Ht.hush(),Me.mood("open",{loud:.4,open:700,seconds:1.5}),kt(cn.dive),te.during(2.3,i=>wc($e(Ap,1,i))),Me.air({from:400,to:2600,seconds:2.1,loud:.2,attack:1.7,wet:.6}),await te.wait(1.75),await As(0,1,.55),ot.splash(.6),await Rp(),ae.act="end",Tn.white.value=1,ot.under(.9);for(let i=0;i<90;i++)Ts.add(tt(-1.6,1.6),tt(-3.4,-.6),tt(-3,-.6),tt(-.5,.5),tt(-.4,.4),0,tt(.01,.06),tt(1.5,4),1);kt((i,e)=>{cn.hole(i,e);let t=1-ti(yt(i/3.4));e.at.x+=.9*t,e.at.y+=1.5*t,e.at.z-=2.6*t,e.fov+=4*t}),As(1,0,.9),await te.wait(3.9),ot.stone(.4),Xr.value=.9,await te.wait(1.6),ae.isOver=!0,await Ht.end({from:Tu})}document.addEventListener("click",i=>i.target.id==="together-ask"&&document.querySelector("#together-truth")?.scrollTo(0,0));var Pp={hook:ay,quarry:oy,sail:ly,sink:hy,tell:dy,pay:py,lie:my,ships:gy,rise:xy,world:vy,end:_y},js=Object.keys(Pp),wu=0;async function Pu(i="hook"){let e=++wu;for(let t of js.slice(js.indexOf(i))){if(e!==wu)return new Promise(()=>{});t!=="hook"&&globalThis.ascent?.bookmark(t).catch(()=>{}),await Pp[t]()}}var Ht=Kf(te,Me,hp,()=>En&&tr.setAttribute("aria-label",Ht.of(En.name)));async function Lp(i){let e=js.indexOf(i),{skip:t}=await Promise.resolve().then(()=>(hc(),$f));if(t(),Object.assign(Tn.white,{value:0}),Tn.dark.value=0,i==="sink"&&(ir("voyage"),Le.update(0,0),Le.isCut=!0,gn=1),e>js.indexOf("tell")&&e<=js.indexOf("rise")){await Ip();let n=os.find(s=>s.isFirst&&Iu(s));it.truth={owner:n.i,turn:1};for(let s of it.memory.heads)(s.isHere||e>js.indexOf("lie"))&&(s.isHere=!0,s.picture={...it.truth});it.memory.near()}}var yy=new Set(js.slice(1)),Ja=!1;globalThis.ascent?.onSpot?.(i=>{!yy.has(i)||Ja||(Ja=!0,Lp(i).then(()=>Pu(i)))});te.start();globalThis.film=Object.assign(te,{state:ae,spin:en,stage:_c,world:Fe,shore:it,reef:Zt,quarry:as,voyage:Le,high:Gr,eye:ke,shots:cn,NODES:mn,LIE:-1,look:kt,inHole:Tu,later:Es,words:Ht,setHour:wc,give:()=>Za(bu(i=>i.i!==it.truth.owner)),at:()=>En?.at?.(),person:i=>ls(os[i]),async go(i){wu++,Mu++,ae.step=void 0,Ht.hush(),Jt(),Ja=!0,await Lp(i),Pu(i)}});Ja||(Ja=!0,await Pu());
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
