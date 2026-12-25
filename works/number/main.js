await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var hg=Object.defineProperty;var ts=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var ug=(i,e)=>{for(var t in e)hg(i,t,{get:e[t],enumerable:!0})};function Pg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){let i=Pr("canvas");return i.style.display="block",i}function To(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function Qp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Qp(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Qp(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in Xf||(Xf[e]=!0,Be(...i))}function em(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Ng(i,e){return(i%e+e)%e}function Fh(i,e,t){return(1-t)*i+t*e}function Ac(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function im(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Ug(){let i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}function Wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function jh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function sp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ir()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function jg(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xs,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ja),i.getVertexAttribute("position",l,Ka),i.getVertexAttribute("position",c,ja);let h=jg(i,e,t,n,Ja,Ka,ja,hp);if(h){let d=new k;Ro.getBarycoord(hp,Ja,Ka,ja,d),s&&(i.getVertexAttribute("uv",a,Qa),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,tl),h.uv=new Pe().addScaledVector(Qa,d.x).addScaledVector(el,d.y).addScaledVector(tl,d.z)),r&&(i.getVertexAttribute("uv1",a,Qa),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,tl),h.uv1=new Pe().addScaledVector(Qa,d.x).addScaledVector(el,d.y).addScaledVector(tl,d.z)),o&&(i.getVertexAttribute("normal",a,ap),i.getVertexAttribute("normal",l,lp),i.getVertexAttribute("normal",c,cp),h.normal=new k().addScaledVector(ap,d.x).addScaledVector(lp,d.y).addScaledVector(cp,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Ro.getNormal(Ja,Ka,ja,u.normal),h.face=u,h.barycoord=d}return h}function fp(i,e,t,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<t){let l=new k;lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pp(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function rm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ix(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function sx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=rm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ix(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function xp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function bp(i,e){return i.distance-e.distance}function hu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hu(r[o],e,t,!0)}}function Vu(i,e,t,n){let s=fx(n);switch(t){case Iu:return i*e;case Go:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case Si:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case Pu:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case Ql:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case Zo:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(i){switch(i){case Pn:case Tu:return{byteLength:1,components:1};case qr:case Au:case Ht:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case Ln:case ql:case sn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Mp,du,Sp,zo,wp,Vr,xs,_n,yi,Wi,Gr,Qs,fu,pu,Wr,er,Ep,Tp,Ap,Rp,Cp,tr,Ip,Pp,mu,ko,Lp,Dp,Np,Up,Fp,Op,Bp,zp,kp,ml,gl,xl,Ir,_l,vl,yl,bl,gu,Hp,Vp,bi,xu,_u,vu,yu,bu,Mu,Su,wu,qi,_s,Ho,Vo,Vi,fi,qs,ut,Wl,Eu,Nt,Gp,kn,Pn,Tu,Au,qr,ql,Ln,sn,Ht,Xl,Yl,nr,Ru,Cu,Iu,Pu,ii,mi,Mi,Go,Zl,Si,$l,Jl,Wo,qo,Xo,Yo,Kl,jl,Ql,ec,tc,nc,ic,sc,rc,Zo,oc,ac,lc,cc,hc,uc,dc,fc,pc,mc,gc,xc,_c,vc,yc,bc,Mc,Sc,wc,Ec,$o,Tc,So,Ml,dl,su,ru,ou,au,Wp,Lu,qp,si,Cn,Xs,wo,ht,fl,Xp,Yp,Zp,$p,Du,Jp,Kp,Nu,Uu,Fu,Ou,Bu,zn,Eo,Lg,Xf,Lr,tm,gi,cn,Uh,Sl,Pe,nn,k,Oh,Yf,Le,Bh,Zf,$f,Qe,mr,wl,Fg,Dr,Og,kh,xn,ot,El,Mt,Ao,Tl,rt,gr,$n,Bg,zg,os,za,An,Jf,Kf,xi,Nr,kg,jf,xr,Fi,ka,vo,Hg,Vg,Qf,ep,tp,np,Gg,_r,Hh,Vh,Gh,ti,ei,Wg,Ur,sm,Jn,ks,Je,hn,kt,Kn,Oi,qh,Bi,vr,yr,ip,Xh,Yh,Zh,$h,Jh,Kh,Ro,hs,zi,jn,Ha,br,Mr,Sr,as,ls,Hs,yo,Va,Ga,Vs,qg,zt,Wa,Xg,Dt,Ys,Zs,Ct,Yg,bo,Qh,$s,Zg,Bn,eu,wr,Rn,Mo,ui,qa,Xa,Xt,Js,gn,Fr,tu,$g,Jg,Qn,Kg,us,ki,nu,Ya,Za,Or,Br,rp,Gs,$a,op,Ja,Ka,ja,ap,lp,cp,Qa,el,tl,iu,nl,hp,il,It,ds,_i,Ws,Qg,rl,Ks,up,Al,Rl,dp,lu,ol,al,Co,Io,ni,Po,Lo,zr,Cl,Do,Gi,No,Jo,tx,nx,nt,Il,Pl,Ll,fs,Dl,Nl,Ul,Fl,In,ps,Ol,Bl,zl,Uo,ms,kl,pl,Hl,om,kr,Tr,Vl,js,cl,hl,di,Fo,cs,_p,vp,qt,vi,gs,Oo,Ar,Rr,Hr,Gl,ku,rx,Hu,ox,ax,lx,cx,hx,ux,dx,ul,cu,bt,PM,yp,Bo,uu,Gu=ts(()=>{Mp=0,du=1,Sp=2,zo=1,wp=2,Vr=3,xs=0,_n=1,yi=2,Wi=0,Gr=1,Qs=2,fu=3,pu=4,Wr=5,er=100,Ep=101,Tp=102,Ap=103,Rp=104,Cp=200,tr=201,Ip=202,Pp=203,mu=204,ko=205,Lp=206,Dp=207,Np=208,Up=209,Fp=210,Op=211,Bp=212,zp=213,kp=214,ml=0,gl=1,xl=2,Ir=3,_l=4,vl=5,yl=6,bl=7,gu=0,Hp=1,Vp=2,bi=0,xu=1,_u=2,vu=3,yu=4,bu=5,Mu=6,Su=7,wu=300,qi=301,_s=302,Ho=303,Vo=304,Vi=1e3,fi=1001,qs=1002,ut=1003,Wl=1004,Eu=1005,Nt=1006,Gp=1007,kn=1008,Pn=1009,Tu=1010,Au=1011,qr=1012,ql=1013,Ln=1014,sn=1015,Ht=1016,Xl=1017,Yl=1018,nr=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,ii=1023,mi=1026,Mi=1027,Go=1028,Zl=1029,Si=1030,$l=1031,Jl=1033,Wo=33776,qo=33777,Xo=33778,Yo=33779,Kl=35840,jl=35841,Ql=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37488,rc=37489,Zo=37490,oc=37491,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,vc=37820,yc=37821,bc=36492,Mc=36494,Sc=36495,wc=36283,Ec=36284,$o=36285,Tc=36286,So=2300,Ml=2301,dl=2302,su=2303,ru=2400,ou=2401,au=2402,Wp=3200,Lu=0,qp=1,si="",Cn="srgb",Xs="srgb-linear",wo="linear",ht="srgb",fl=7680,Xp=519,Yp=512,Zp=513,$p=514,Du=515,Jp=516,Kp=517,Nu=518,Uu=519,Fu=35044,Ou=35040,Bu="300 es",zn=2e3,Eo=2001;Lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lg.Float16Array=Float16Array);Xf={},Lr=null;tm={[ml]:ml,[xl]:yl,[_l]:_l,[Ir]:vl,[gl]:gl,[yl]:xl,[bl]:bl,[vl]:Ir},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=Math.PI/180,Sl=180/Math.PI;Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],x=r[o+2],M=r[o+3];if(d!==M||l!==u||c!==f||h!==x){let g=l*u+c*f+h*x+d*M;g<0&&(u=-u,f=-f,x=-x,M=-M,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+u*a,c=c*m+f*a,h=h*m+x*a,d=d*m+M*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+x*a,d=d*m+M*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*d+l*f-c*u,e[t+1]=l*x+h*u+c*d-a*f,e[t+2]=c*x+h*f+a*u-l*d,e[t+3]=h*x-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new k,Yf=new nn,Le=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],M=s[0],g=s[3],m=s[6],v=s[1],E=s[4],y=s[7],T=s[2],b=s[5],p=s[8];return r[0]=o*M+a*v+l*T,r[3]=o*g+a*E+l*b,r[6]=o*m+a*y+l*p,r[1]=c*M+h*v+d*T,r[4]=c*g+h*E+d*b,r[7]=c*m+h*y+d*p,r[2]=u*M+f*v+x*T,r[5]=u*g+f*E+x*b,r[8]=u*m+f*y+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,x=t*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=d*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new Le,Zf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe=Ug();wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Pr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fg=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Og=0,kh=new k,xn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Nt,o=kn,a=ii,l=Pn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ir(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=wu;xn.DEFAULT_ANISOTROPY=1;ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,T=(m+1)/2,b=(h+u)/4,p=(d+M)/4,_=(x+g)/4;return E>y&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=p/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(d-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends El{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tl=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,x,M,g)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,x,M,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,x=a*h,M=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,x=c*h,M=c*d;t[0]=u+M*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,x=c*h,M=c*d;t[0]=u-M*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,x=a*h,M=a*d;t[0]=l*h,t[4]=x*c-f,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=M-u*d,t[8]=x*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+x,t[10]=u-M*d}else if(e.order==="XZY"){let u=o*l,f=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=o*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,zg)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),os.crossVectors(n,An),os.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),os.crossVectors(n,An)),os.normalize(),za.crossVectors(An,os),s[0]=os.x,s[4]=za.x,s[8]=An.x,s[1]=os.y,s[5]=za.y,s[9]=An.y,s[2]=os.z,s[6]=za.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],M=n[6],g=n[10],m=n[14],v=n[3],E=n[7],y=n[11],T=n[15],b=s[0],p=s[4],_=s[8],C=s[12],R=s[1],F=s[5],O=s[9],A=s[13],L=s[2],P=s[6],N=s[10],U=s[14],G=s[3],B=s[7],H=s[11],Z=s[15];return r[0]=o*b+a*R+l*L+c*G,r[4]=o*p+a*F+l*P+c*B,r[8]=o*_+a*O+l*N+c*H,r[12]=o*C+a*A+l*U+c*Z,r[1]=h*b+d*R+u*L+f*G,r[5]=h*p+d*F+u*P+f*B,r[9]=h*_+d*O+u*N+f*H,r[13]=h*C+d*A+u*U+f*Z,r[2]=x*b+M*R+g*L+m*G,r[6]=x*p+M*F+g*P+m*B,r[10]=x*_+M*O+g*N+m*H,r[14]=x*C+M*A+g*U+m*Z,r[3]=v*b+E*R+y*L+T*G,r[7]=v*p+E*F+y*P+T*B,r[11]=v*_+E*O+y*N+T*H,r[15]=v*C+E*A+y*U+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],M=e[7],g=e[11],m=e[15],v=l*f-c*u,E=a*f-c*d,y=a*u-l*d,T=o*f-c*h,b=o*u-l*h,p=o*d-a*h;return t*(M*v-g*E+m*y)-n*(x*v-g*T+m*b)+s*(x*E-M*T+m*p)-r*(x*y-M*b+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],M=e[13],g=e[14],m=e[15],v=t*a-n*o,E=t*l-s*o,y=t*c-r*o,T=n*l-s*a,b=n*c-r*a,p=s*c-r*l,_=h*M-d*x,C=h*g-u*x,R=h*m-f*x,F=d*g-u*M,O=d*m-f*M,A=u*m-f*g,L=v*A-E*O+y*F+T*R-b*C+p*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return e[0]=(a*A-l*O+c*F)*P,e[1]=(s*O-n*A-r*F)*P,e[2]=(M*p-g*b+m*T)*P,e[3]=(u*b-d*p-f*T)*P,e[4]=(l*R-o*A-c*C)*P,e[5]=(t*A-s*R+r*C)*P,e[6]=(g*y-x*p-m*E)*P,e[7]=(h*p-u*y+f*E)*P,e[8]=(o*O-a*R+c*_)*P,e[9]=(n*R-t*O-r*_)*P,e[10]=(x*b-M*y+m*v)*P,e[11]=(d*y-h*b-f*v)*P,e[12]=(a*C-o*F-l*_)*P,e[13]=(t*F-n*C+s*_)*P,e[14]=(M*E-x*T-g*v)*P,e[15]=(h*T-d*E+u*v)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,x=r*d,M=o*h,g=o*d,m=a*d,v=l*c,E=l*h,y=l*d,T=n.x,b=n.y,p=n.z;return s[0]=(1-(M+m))*T,s[1]=(f+y)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(u+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(x+E)*p,s[9]=(g-v)*p,s[10]=(1-(u+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,h=1/a,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===zn)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Eo)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===zn)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===Eo)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new k,$n=new rt,Bg=new k(0,0,0),zg=new k(1,1,1),os=new k,za=new k,An=new k,Jf=new rt,Kf=new nn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,jf=new k,xr=new nn,Fi=new rt,ka=new k,vo=new k,Hg=new k,Vg=new nn,Qf=new k(1,0,0),ep=new k(0,1,0),tp=new k(0,0,1),np={type:"added"},Gg={type:"removed"},_r={type:"childadded",child:null},Hh={type:"childremoved",child:null},Vh=!0,Gh=!0,ti=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new xi,n=new nn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Le}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ep,e)}rotateZ(e){return this.rotateOnAxis(tp,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ep,e)}translateZ(e){return this.translateOnAxis(tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(vo,ka,this.up):Fi.lookAt(ka,vo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Fi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(np),_r.child=e,this.dispatchEvent(_r),_r.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(np),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh=e}};ti.DEFAULT_UP=new k(0,1,0);ei=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ks={h:0,s:0,l:0};Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ng(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wh(o,r,e+1/3),this.g=Wh(o,r,e),this.b=Wh(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Qe.workingToColorSpace(hn.copy(this),e),Math.round(et(hn.r*255,0,255))*65536+Math.round(et(hn.g*255,0,255))*256+Math.round(et(hn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Cn){Qe.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ks),Jn.s===0&&(Jn.h=ks.h),ks.s===0&&(ks.h=Jn.h);let n=Fh(Jn.h,ks.h,t),s=Fh(Jn.s,ks.s,t),r=Fh(Jn.l,ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Je;Je.NAMES=sm;kt=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new k,Oi=new k,qh=new k,Bi=new k,vr=new k,yr=new k,ip=new k,Xh=new k,Yh=new k,Zh=new k,$h=new ot,Jh=new ot,Kh=new ot,Ro=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Oi.subVectors(n,t),qh.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Oi),l=Kn.dot(qh),c=Oi.dot(Oi),h=Oi.dot(qh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $h.setScalar(0),Jh.setScalar(0),Kh.setScalar(0),$h.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),Kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Oi.subVectors(e,t),Kn.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),Kn.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),Xh.subVectors(e,n);let l=vr.dot(Xh),c=yr.dot(Xh);if(l<=0&&c<=0)return t.copy(n);Yh.subVectors(e,s);let h=vr.dot(Yh),d=yr.dot(Yh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(vr,o);Zh.subVectors(e,r);let f=vr.dot(Zh),x=yr.dot(Zh);if(x>=0&&f<=x)return t.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(yr,a);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return ip.subVectors(r,s),a=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(ip,a);let m=1/(g+M+u);return o=M*m,a=u*m,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yo),Va.subVectors(this.max,yo),br.subVectors(e.a,yo),Mr.subVectors(e.b,yo),Sr.subVectors(e.c,yo),!jh(qg,br,Mr,Sr,Va)))return!1;as.subVectors(Mr,br),ls.subVectors(Sr,Mr),Hs.subVectors(br,Sr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Hs.z,Hs.y,as.z,0,-as.x,ls.z,0,-ls.x,Hs.z,0,-Hs.x,-as.y,as.x,0,-ls.y,ls.x,0,-Hs.y,Hs.x,0];return jh(t,br,Mr,Sr,Va)?(Ga.crossVectors(as,ls),t=[Ga.x,Ga.y,Ga.z],jh(t,br,Mr,Sr,Va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,Ha=new hs,br=new k,Mr=new k,Sr=new k,as=new k,ls=new k,Hs=new k,yo=new k,Va=new k,Ga=new k,Vs=new k,qg=[1,0,0,0,1,0,0,0,1];zt=new k,Wa=new Pe,Xg=0,Dt=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):im(e,this.array)}},Ys=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zs=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ct=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=new hs,bo=new k,Qh=new k,$s=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(Qh)),this.expandByPoint(bo.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zg=0,Bn=new rt,eu=new ti,wr=new k,Rn=new hs,Mo=new hs,ui=new k,qa=new k,Xa=new k,Xt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?Zs:Ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Rn.min),Xa.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(Rn.min,Mo.min),Xa.addVectors(Rn.max,Mo.max),Rn.expandByPoint(qa),Rn.expandByPoint(Xa)):(Rn.expandByPoint(Mo.min),Rn.expandByPoint(Mo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ui.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),ui.add(wr)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new k,l[C]=new k;let h=new k,d=new k,u=new k,f=new Pe,x=new Pe,M=new Pe,g=new k,m=new k;function v(C,R,F){c[C]=c[R]=c[F]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),M.fromBufferAttribute(r,F),d.sub(h),u.sub(h),x.sub(f),M.sub(f);let O=1/(x.x*M.y-M.x*x.y);isFinite(O)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(O),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(O),a[C].add(g),a[R].add(g),a[F].add(g),l[C].add(m),l[R].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){let F=E[C],O=F.start,A=F.count;for(let L=O,P=Math.min(e.count,O+A);L<P;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new k,T=new k,b=new k,p=new k;function _(C){b.fromBufferAttribute(s,C),p.copy(b);let R=a[C];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),T.crossVectors(p,R);let O=T.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,R=n.count;C<R;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),M=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let m=0;m<h;m++)u[x++]=c[f++]}return new Dt(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};gn=new k,Fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):im(e,this.data.array)}},tu=new k,$g=new k,Jg=new Le,Qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tu.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jg.getNormalMatrix(e),s=this.coplanarPoint(tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kg=0,us=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Gr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=ko,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=new k,nu=new k,Ya=new k,Za=new k,Or=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nu.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),h=Math.abs(1-o*o),d,u,f,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let M=1/h;d*=M,u*=M,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nu).addScaledVector(Ya,u),f}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,x=t.x-o.x,M=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(h),p,_,C,R,F,O,A,L,P,N,U,G;if(y>=T&&y>=b?(C=l,O=d,P=x,G=m,l>=0?(p=c,_=h,R=u,F=f,A=M,L=g,N=v,U=E):(p=h,_=c,R=f,F=u,A=g,L=M,N=E,U=v)):T>=b?(C=c,O=u,P=M,G=v,c>=0?(p=h,_=l,R=f,F=d,A=g,L=x,N=E,U=m):(p=l,_=h,R=d,F=f,A=x,L=g,N=m,U=E)):(C=h,O=f,P=g,G=E,h>=0?(p=l,_=c,R=d,F=u,A=x,L=M,N=m,U=v):(p=c,_=l,R=u,F=d,A=M,L=x,N=v,U=m)),C===0)return null;let B=p/C,H=_/C,Z=1/C,Q=R-B*O,ge=F-H*O,W=A-B*P,te=L-H*P,re=N-B*G,he=U-H*G,oe=re*te-he*W,ye=Q*he-ge*re,Ge=W*ge-te*Q;if(s){if(oe<0||ye<0||Ge<0)return null}else if((oe<0||ye<0||Ge<0)&&(oe>0||ye>0||Ge>0))return null;let Ce=oe+ye+Ge;if(Ce===0)return null;let Xe=Z*(oe*O+ye*P+Ge*G);return(Ce>0?Xe<0:Xe>0)?null:this.at(Xe/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rp=new rt,Gs=new Or,$a=new $s,op=new k,Ja=new k,Ka=new k,ja=new k,ap=new k,lp=new k,cp=new k,Qa=new Pe,el=new Pe,tl=new Pe,iu=new ot,nl=new ot,hp=new k,il=new k,It=class extends ti{constructor(e=new Xt,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(iu.fromBufferAttribute(o[c],t),a?nl.addScaledVector(iu,d):nl.addScaledVector(iu.sub(n),d))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!($a.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere($a,op)===null||Gs.origin.distanceToSquared(op)>(e.far-e.near)**2))&&(rp.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(rp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let g=u[x],m=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,T=E;y<T;y+=3){let b=a.getX(y),p=a.getX(y+1),_=a.getX(y+2);s=sl(this,m,e,n,c,h,d,b,p,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let g=x,m=M;g<m;g+=3){let v=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=sl(this,o,e,n,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=u.length;x<M;x++){let g=u[x],m=o[g.materialIndex],v=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,T=E;y<T;y+=3){let b=y,p=y+1,_=y+2;s=sl(this,m,e,n,c,h,d,b,p,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=x,m=M;g<m;g+=3){let v=g,E=g+1,y=g+2;s=sl(this,o,e,n,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};ds=class extends xn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ut,h=ut,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_i=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new $s,Qg=new Pe(.5,.5),rl=new k,Ks=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],M=r[9],g=r[10],m=r[11],v=r[12],E=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-x,T-v).normalize(),s[1].setComponents(c+o,f+h,m+x,T+v).normalize(),s[2].setComponents(c+a,f+d,m+M,T+E).normalize(),s[3].setComponents(c-a,f-d,m-M,T-E).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,f-u,m-g,T-y).normalize();else if(s[4].setComponents(c-l,f-u,m-g,T-y).normalize(),t===zn)s[5].setComponents(c+l,f+u,m+g,T+y).normalize();else if(t===Eo)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Qg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},up=new rt,Al=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(up,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Rl=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dp=new rt,lu=new Or,ol=new $s,al=new k,Co=class extends ti{constructor(e=new Xt,t=new Rl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;dp.copy(s).invert(),lu.copy(e.ray).applyMatrix4(dp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=u,M=f;x<M;x++){let g=c.getX(x);al.fromBufferAttribute(d,g),fp(al,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=u,M=f;x<M;x++)al.fromBufferAttribute(d,x),fp(al,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Io=class extends xn{constructor(e=[],t=qi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends xn{constructor(e,t,n=Ln,s,r,o,a=ut,l=ut,c,h=mi,d=1){if(h!==mi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends ni{constructor(e,t=Ln,n=qi,s,r,o=ut,a=ut,l,c=mi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zr=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(d,2));function x(M,g,m,v,E,y,T,b,p,_,C){let R=y/p,F=T/_,O=y/2,A=T/2,L=b/2,P=p+1,N=_+1,U=0,G=0,B=new k;for(let H=0;H<N;H++){let Z=H*F-A;for(let Q=0;Q<P;Q++){let ge=Q*R-O;B[M]=ge*v,B[g]=Z*E,B[m]=L,c.push(B.x,B.y,B.z),B[M]=0,B[g]=0,B[m]=b>0?1:-1,h.push(B.x,B.y,B.z),d.push(Q/p),d.push(1-H/_),U+=1}}for(let H=0;H<_;H++)for(let Z=0;Z<p;Z++){let Q=u+Z+P*H,ge=u+Z+P*(H+1),W=u+(Z+1)+P*(H+1),te=u+(Z+1)+P*H;l.push(Q,ge,te),l.push(ge,W,te),G+=6}a.addGroup(f,G,C),f+=G,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Cl=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new k,y=new k,T=new k;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],y),f(t[b+2],T),l(E,y,T,v)}function l(v,E,y,T){let b=T+1,p=[];for(let _=0;_<=b;_++){p[_]=[];let C=v.clone().lerp(y,_/b),R=E.clone().lerp(y,_/b),F=b-_;for(let O=0;O<=F;O++)O===0&&_===b?p[_][O]=C:p[_][O]=C.clone().lerp(R,O/F)}for(let _=0;_<b;_++)for(let C=0;C<2*(b-_)-1;C++){let R=Math.floor(C/2);C%2===0?(u(p[_][R+1]),u(p[_+1][R]),u(p[_][R])):(u(p[_][R+1]),u(p[_+1][R+1]),u(p[_+1][R]))}}function c(v){let E=new k;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new k;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(y,1-T)}x(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],y=o[v+2],T=o[v+4],b=Math.max(E,y,T),p=Math.min(E,y,T);b>.9&&p<.1&&(E<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function x(){let v=new k,E=new k,y=new k,T=new k,b=new Pe,p=new Pe,_=new Pe;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),T.copy(v).add(E).add(y).divideScalar(3);let F=g(T);M(b,R+0,v,F),M(p,R+2,E,F),M(_,R+4,y,F)}}function M(v,E,y,T){T<0&&v.x===1&&(o[E]=v.x-1),y.x===0&&y.z===0&&(o[E]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Do=class i extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gi=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],x=[],M=[],g=[];for(let m=0;m<h;m++){let v=m*u-o;for(let E=0;E<c;E++){let y=E*d-r;x.push(y,-v,0),M.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),b=v+1+c*m;f.push(E,y,b),f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(M,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},No=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new k,u=new k,f=[],x=[],M=[],g=[];for(let m=0;m<=n;m++){let v=[],E=m/n,y=o+E*a,T=e*Math.cos(y),b=Math.sqrt(e*e-T*T),p=0;m===0&&o===0?p=.5/t:m===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let C=_/t,R=s+C*r;d.x=-b*Math.cos(R),d.y=T,d.z=b*Math.sin(R),x.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(C+p,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],y=h[m][v],T=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&f.push(E,y,b),(m!==n-1||l<Math.PI)&&f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new Ct(x,3)),this.setAttribute("normal",new Ct(M,3)),this.setAttribute("uv",new Ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};Jo={clone:sr,merge:un},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pl=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ou:r=e,a=2*t-n;break;case au:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:o=e,l=2*n-t;break;case au:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),M=x*x,g=M*x,m=-u*g+2*u*M-u*x,v=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*x+1,E=(-1-f)*g+(1.5+f)*M+.5*x,y=f*g-f*M;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[c+T]+E*o[l+T]+y*o[d+T];return r}},Nl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ul=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fl=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),M=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*x;return r}let u=a*2,f=e-1;for(let x=0;x!==a;++x){let M=o[c+x],g=o[l+x],m=f*u+x*2,v=d[m],E=d[m+1],y=e*u+x*2,T=h[y],b=h[y+1],p=sx(n,t,v,T,s);r[x]=rm(p,M,E,b,g)}return r}};In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ll(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break;case su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ll(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ll(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let M=t[d+x];if(M!==t[u+x]||M!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ml;ps=class extends In{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=So;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;Ol=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ol.prototype.ValueTypeName="color";Bl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="number";zl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;ms=class extends In{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=So;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;kl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="vector";pl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new Hl,kr=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";Tr=new WeakMap,Vl=class extends kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Tr.get(o);d===void 0&&(d=[],Tr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Pr("img");function l(){h(),t&&t(this);let d=Tr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),pl.remove(`image:${e}`);let u=Tr.get(this)||[];for(let f=0;f<u.length;f++){let x=u[f];x.onError&&x.onError(d)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},js=class extends kr{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new Vl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cl=new k,hl=new nn,di=new k,Fo=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cl,hl,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new k,_p=new Pe,vp=new Pe,qt=class extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(Uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,_p,vp),t.subVectors(vp,_p)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vi=class extends Fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gs=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Oo=class extends Js{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ar=-90,Rr=1,Hr=class extends ti{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new qt(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let o=new qt(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let a=new qt(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let l=new qt(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let c=new qt(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Gl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ku="\\[\\]\\.:\\/",rx=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",ox="[^"+ku.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Hu),lx=/(WCOD+)?/.source.replace("WCOD",ox),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),ux=new RegExp("^"+ax+lx+cx+hx+"$"),dx=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],cu=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=ux.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(t.objectIndex)||ul.includes(s)||ul.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=cu;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];PM=new Float32Array(1),yp=new rt,Bo=class{constructor(e,t,n=0,s=1/0){this.ray=new Or(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(e,t=!0,n=[]){return hu(e,this,n,t),n.sort(bp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,n,t);return n.sort(bp),n}};uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Rm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vx(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let M=u[f],g=u[x];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,M=u.length;x<M;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Lc(i,e,t){return new Qo(i,{minFilter:kn,generateMipmaps:e,type:Ht,colorSpace:Xs,depthBuffer:t})}function Yr(i,e,t){return new nt({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:_n,blending:Wi,depthTest:!1,depthWrite:!1})}function am(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lm(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ty(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function iy(i,e,t,n,s,r){let o=new Je(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function M(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let p=b.mapping;(p===qi||p===_s||p===Ho||p===Vo)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let _=T.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==_){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Xu(i)),p.renderTarget=x.fromTexture(b,_,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function m(T){let b=!1,p=M(T);p===null?E(o,a):p&&p.isColor&&(E(p,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,b){let p=M(b);p&&p.isCubeTexture?(c===void 0&&(c=new It(new zr(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:sr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cm),c.material.toneMapped=Qe.getTransfer(p.colorSpace)!==ht,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new It(new Gi(2,2),new nt({name:"BackgroundMaterial",uniforms:sr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(p.colorSpace)!==ht,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,b){T.getRGB(Cc,zu(i)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:m,addToRenderList:v,dispose:y}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,O,A,L,P){let N=!1,U=d(F,L,A,O);r!==U&&(r=U,c(r.object)),N=f(F,L,A,P),N&&x(F,L,A,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(F,O,A,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,O,A,L){let P=L.wireframe===!0,N=n[O.id];N===void 0&&(N={},n[O.id]=N);let U=F.isInstancedMesh===!0?F.id:0,G=N[U];G===void 0&&(G={},N[U]=G);let B=G[A.id];B===void 0&&(B={},G[A.id]=B);let H=B[P];return H===void 0&&(H=u(l()),B[P]=H),H}function u(F){let O=[],A=[],L=[];for(let P=0;P<t;P++)O[P]=0,A[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:A,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,O,A,L){let P=r.attributes,N=O.attributes,U=0,G=A.getAttributes();for(let B in G)if(G[B].location>=0){let Z=P[B],Q=N[B];if(Q===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function x(F,O,A,L){let P={},N=O.attributes,U=0,G=A.getAttributes();for(let B in G)if(G[B].location>=0){let Z=N[B];Z===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor));let Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),P[B]=Q,U++}r.attributes=P,r.attributesNum=U,r.index=L}function M(){let F=r.newAttributes;for(let O=0,A=F.length;O<A;O++)F[O]=0}function g(F){m(F,0)}function m(F,O){let A=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;A[F]=1,L[F]===0&&(i.enableVertexAttribArray(F),L[F]=1),P[F]!==O&&(i.vertexAttribDivisor(F,O),P[F]=O)}function v(){let F=r.newAttributes,O=r.enabledAttributes;for(let A=0,L=O.length;A<L;A++)O[A]!==F[A]&&(i.disableVertexAttribArray(A),O[A]=0)}function E(F,O,A,L,P,N,U){U===!0?i.vertexAttribIPointer(F,O,A,P,N):i.vertexAttribPointer(F,O,A,L,P,N)}function y(F,O,A,L){M();let P=L.attributes,N=A.getAttributes(),U=O.defaultAttributeValues;for(let G in N){let B=N[G];if(B.location>=0){let H=P[G];if(H===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(H=F.instanceColor)),H!==void 0){let Z=H.normalized,Q=H.itemSize,ge=e.get(H);if(ge===void 0)continue;let W=ge.buffer,te=ge.type,re=ge.bytesPerElement,he=te===i.INT||te===i.UNSIGNED_INT||H.gpuType===ql;if(H.isInterleavedBufferAttribute){let oe=H.data,ye=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ge=H.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ce=0;Ce<B.locationSize;Ce++)m(B.location+Ce,oe.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<B.locationSize;Ce++)g(B.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ce=0;Ce<B.locationSize;Ce++)E(B.location+Ce,Q/B.locationSize,te,Z,ye*re,(Ge+Q/B.locationSize*Ce)*re,he)}else{if(H.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)m(B.location+oe,H.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let oe=0;oe<B.locationSize;oe++)g(B.location+oe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let oe=0;oe<B.locationSize;oe++)E(B.location+oe,Q/B.locationSize,te,Z,Q*re,Q/B.locationSize*oe*re,he)}}else if(U!==void 0){let Z=U[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}v()}function T(){C();for(let F in n){let O=n[F];for(let A in O){let L=O[A];for(let P in L){let N=L[P];for(let U in N)h(N[U].object),delete N[U];delete L[P]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let A in O){let L=O[A];for(let P in L){let N=L[P];for(let U in N)h(N[U].object),delete N[U];delete L[P]}}delete n[F.id]}function p(F){for(let O in n){let A=n[O];for(let L in A){let P=A[L];if(P[F.id]===void 0)continue;let N=P[F.id];for(let U in N)h(N[U].object),delete N[U];delete P[F.id]}}}function _(F){for(let O in n){let A=n[O],L=F.isInstancedMesh===!0?F.id:0,P=A[L];if(P!==void 0){for(let N in P){let U=P[N];for(let G in U)h(U[G].object),delete U[G];delete P[N]}delete A[L],Object.keys(A).length===0&&delete n[O]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function ry(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ii&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==sn&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:b}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qn,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,E=v*4,y=m.clippingState||null;l.value=y,y=h(x,u,E,f);for(let T=0;T!==E;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,x!==!0||g===null){let m=f+M*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,y=f;E!==M;++E,y+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function fy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function py(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pm}},`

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
	`)}function my(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cy}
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
	`)}function gy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ho||f===Vo)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new Qo(x.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Ho||f===Vo,M=f===qi||f===_s;if(x||M){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Dc(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return x&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new Dc(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ho?u.mapping=qi:f===Vo&&(u.mapping=_s),u}function l(u){let f=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(x){let M=x.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(x){let M=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let v=M!==null?M.count:g.count-1,E=g.count>=65535?Zs:Ys,y=new E(Math.ceil(v/3)*6,1),T=y.array;if(M!==null){let p=M.array;m=M.version;for(let _=0,C=0;_<v;_+=3){let R=p[_+0],F=p[_+1],O=p[_+2];T[C++]=R,T[C++]=F,T[C++]=F,T[C++]=O,T[C++]=O,T[C++]=R}}else{m=g.version;for(let p=0,_=0;p<v;p+=3){let C=p+0,R=p+1,F=p+2;T[_++]=C,T[_++]=R,T[_++]=R,T[_++]=F,T[_++]=F,T[_++]=C}}y.version=m;let b=r.get(x);b&&e.remove(b),r.set(x,y)}function u(x){let M=r.get(x);if(M){let g=x.index;g!==null&&M.version<g.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function vy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function by(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let C=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),M===!0&&(E=3);let y=a.attributes.position.count*E,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*d),p=new Ao(b,y,T,d);p.type=sn,p.needsUpdate=!0;let _=E*4;for(let R=0;R<d;R++){let F=g[R],O=m[R],A=v[R],L=y*T*4*R;for(let P=0;P<F.count;P++){let N=P*_;f===!0&&(s.fromBufferAttribute(F,P),b[L+N+0]=s.x,b[L+N+1]=s.y,b[L+N+2]=s.z,b[L+N+3]=0),x===!0&&(s.fromBufferAttribute(O,P),b[L+N+4]=s.x,b[L+N+5]=s.y,b[L+N+6]=s.z,b[L+N+7]=0),M===!0&&(s.fromBufferAttribute(A,P),b[L+N+8]=s.x,b[L+N+9]=s.y,b[L+N+10]=s.z,b[L+N+11]=A.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new Pe(y,T)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function My(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function wy(i,e,t,n,s,r){let o=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(h,d),f=new vi(-1,1,1,-1,0,1),x=null,M=null,g=!1,m,v=null,E=[],y=!1,T=performance.now();this.setSize=function(b,p){o.setSize(b,p),a!==null&&a.setSize(b,p),l!==null&&l.setSize(b,p);for(let _=0;_<E.length;_++){let C=E[_];C.setSize&&C.setSize(b,p)}},this.setEffects=function(b){E=b,y=E.length>0&&E[0].isRenderPass===!0;let p=o.width,_=o.height;E.length>0&&a===null&&(a=new Mt(p,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),l=new Mt(p,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ni(p,_),r===!0&&(c.format=Mi,c.type=nr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let F=E[R];F.setSize&&F.setSize(p,_),C&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,p){if(g||b.toneMapping===bi&&E.length===0)return!1;if(v=p,p!==null){let _=p.width,C=p.height;(o.width!==_||o.height!==C)&&this.setSize(_,C)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let p=performance.now(),_=(p-T)/1e3;T=p;let C=o,R=a;for(let F=0;F<E.length;F++){let O=E[F];O.enabled!==!1&&(O.render(b,R,C,_),O.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(x!==b.outputColorSpace||M!==b.toneMapping){x=b.outputColorSpace,M=b.toneMapping,d.defines={},Qe.getTransfer(x)===ht&&(d.defines.SRGB_TRANSFER="");let F=Sy[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=um[s];if(r===void 0&&(r=new Float32Array(s),um[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=dm[e];t===void 0&&(t=new Int32Array(e),dm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;mm.set(n),i.uniformMatrix2fv(this.addr,!1,mm),Zt(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;pm.set(n),i.uniformMatrix3fv(this.addr,!1,pm),Zt(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;fm.set(n),i.uniformMatrix4fv(this.addr,!1,fm),Zt(t,n)}}function Ly(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Fc(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(Dm):r=Lm,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fm,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(Nm):r=Om,t.setTextureCube(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Um,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Xy(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zy(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function $y(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ky(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function eb(i,e){i.uniform3iv(this.addr,e)}function tb(i,e){i.uniform4iv(this.addr,e)}function nb(i,e){i.uniform1uiv(this.addr,e)}function ib(i,e){i.uniform2uiv(this.addr,e)}function sb(i,e){i.uniform3uiv(this.addr,e)}function rb(i,e){i.uniform4uiv(this.addr,e)}function ob(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fc(Dm):o=Lm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ab(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fm,r[o])}function lb(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fc(Nm):o=Om;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cb(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Um,r[o])}function hb(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function gm(i,e){i.seq.push(e),i.map[e.id]=e}function ub(i,e,t){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gm(t,c===void 0?new Yu(a,i,e):new Zu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new $u(a),gm(t,d)),t=d}}}function xm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function pb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function mb(i){Qe._getMatrix(_m,Qe.workingColorSpace,i);let e=`mat3( ${_m.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pb(i.getShaderSource(e),a)}else return r}function gb(i,e){let t=mb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function _b(i,e){let t=xb[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vb(){Qe.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function bb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function ym(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ju(i){return i.replace(Sb,wb)}function wb(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ju(t)}function Mm(i){return i.replace(Eb,Tb)}function Tb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rb(i){return Ab[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ib(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Lb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[i.combine]||"ENVMAP_BLENDING_NONE"}function Db(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ib(t),d=Lb(t),u=yb(t),f=bb(r),x=s.createProgram(),M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),g.length>0&&(g+=`
`)):(M=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),g=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==bi?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,gb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Ju(o),o=ym(o,t),o=bm(o,t),a=Ju(a),a=ym(a,t),a=bm(a,t),o=Mm(o),a=Mm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+M+o,E=m+g+a,y=xm(s,s.VERTEX_SHADER,v),T=xm(s,s.FRAGMENT_SHADER,E);s.attachShader(x,y),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(T)||"",L=F.trim(),P=O.trim(),N=A.trim(),U=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,T);else{let B=vm(s,y,"vertex"),H=vm(s,T,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+B+`
`+H)}else L!==""?Be("WebGLProgram: Program Info Log:",L):(P===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:U,programLog:L,vertexShader:{log:P,prefix:M},fragmentShader:{log:N,prefix:g}})}s.deleteShader(y),s.deleteShader(T),p=new Xr(s,x),_=Mb(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,db)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=T,this}function Ub(i){return i===Si||i===Zo||i===$o}function Fb(i,e,t,n,s,r){let o=new Nr,a=new Ku,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,C,R,F,O){let A=R.fog,L=F.geometry,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||P,N),G=u[p.type],B=n.precision;p.precision!==null&&(B=n.getMaxPrecision(p.precision),B!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=H!==void 0?H.length:0,Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let ge,W,te,re;if(G){let _e=Ei[G];ge=_e.vertexShader,W=_e.fragmentShader}else{ge=p.vertexShader,W=p.fragmentShader;let _e=a.getVertexShaderStage(p),Ye=a.getFragmentShaderStage(p);a.update(p,_e,Ye),te=_e.id,re=Ye.id}let he=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,Ce=!!p.map,Xe=!!p.matcap,tt=!!U,He=tt&&U.isPMREMTexture===!0,Lt=!!p.aoMap,vt=!!p.lightMap,Vt=!!p.bumpMap&&p.wireframe===!1,wt=!!p.normalMap,Wn=!!p.displacementMap,en=!!p.emissiveMap,En=!!p.metalnessMap,Un=!!p.roughnessMap,Fn=p.anisotropy>0,V=p.clearcoat>0,On=p.diffuseRoughness>0,Et=p.dispersion>0,Tt=p.retroreflectivity>0,ue=p.iridescence>0,Gt=p.sheen>0,Ue=p.transmission>0,ke=Fn&&!!p.anisotropyMap,I=V&&!!p.clearcoatMap,S=V&&!!p.clearcoatNormalMap,q=V&&!!p.clearcoatRoughnessMap,ne=On&&!!p.diffuseRoughnessMap,ee=ue&&!!p.iridescenceMap,le=ue&&!!p.iridescenceThicknessMap,de=Gt&&!!p.sheenColorMap,K=Gt&&!!p.sheenRoughnessMap,j=!!p.specularMap,ce=!!p.specularColorMap,Se=!!p.specularIntensityMap,D=Ue&&!!p.transmissionMap,J=Ue&&!!p.thicknessMap,ie=!!p.gradientMap,ae=!!p.alphaMap,me=p.alphaTest>0,xe=!!p.alphaHash,Fe=!!p.extensions,se=bi;p.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(se=i.toneMapping);let qe=He?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Re={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:ge,fragmentShader:W,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:Xe,envMap:tt,envMapMode:tt&&U.mapping,envMapPMREM:He,envMapMaxLod:He?qe.length-1:null,envMapSize:He?qe[0].width:null,aoMap:Lt,lightMap:vt,bumpMap:Vt,normalMap:wt,displacementMap:Wn,emissiveMap:en,normalMapObjectSpace:wt&&p.normalMapType===qp,normalMapTangentSpace:wt&&p.normalMapType===Lu,packedNormalMap:wt&&p.normalMapType===Lu&&Ub(p.normalMap.format),metalnessMap:En,roughnessMap:Un,anisotropy:Fn,anisotropyMap:ke,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:On,diffuseRoughnessMap:ne,dispersion:Et,retroreflection:Tt,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Gt,sheenColorMap:de,sheenRoughnessMap:K,specularMap:j,specularColorMap:ce,specularIntensityMap:Se,transmission:Ue,transmissionMap:D,thicknessMap:J,gradientMap:ie,opaque:p.transparent===!1&&p.blending===Gr&&p.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:xe,combine:p.combine,mapUv:Ce&&f(p.map.channel),aoMapUv:Lt&&f(p.aoMap.channel),lightMapUv:vt&&f(p.lightMap.channel),bumpMapUv:Vt&&f(p.bumpMap.channel),normalMapUv:wt&&f(p.normalMap.channel),displacementMapUv:Wn&&f(p.displacementMap.channel),emissiveMapUv:en&&f(p.emissiveMap.channel),metalnessMapUv:En&&f(p.metalnessMap.channel),roughnessMapUv:Un&&f(p.roughnessMap.channel),anisotropyMapUv:ke&&f(p.anisotropyMap.channel),clearcoatMapUv:I&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:ce&&f(p.specularColorMap.channel),specularIntensityMapUv:Se&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:J&&f(p.thicknessMap.channel),alphaMapUv:ae&&f(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(wt||Fn),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Ce||ae),fog:!!A,useFog:p.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&wt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Q,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&Qe.getTransfer(p.map.colorSpace)===ht,decodeVideoTextureEmissive:en&&p.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(p.emissiveMap.colorSpace)===ht,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===yi,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Fe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&p.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function M(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)_.push(C),_.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(_,p),m(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function m(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let _=u[p.type],C;if(_){let R=Ei[_];C=Jo.clone(R.uniforms)}else C=p.uniforms;return C}function E(p,_){let C=h.get(_);return C!==void 0?++C.usedTimes:(C=new Db(i,_,p,s),c.push(C),h.set(_,C)),C}function y(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function Ob(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Em(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,x,M,g,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:x,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=x,v.materialVariant=o(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=g,v.group=m),e++,v}function l(u,f,x,M,g,m,v){v.reversedDepth===!0&&(g=-g);let E=a(u,f,x,M,g,m);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(u,f,x,M,g,m){let v=a(u,f,x,M,g,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Bb),n.length>1&&n.sort(f||wm),s.length>1&&s.sort(f||wm)}function d(){for(let u=e,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function zb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Em,i.set(n,[o])):s>=r.length?(o=new Em,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Je};break;case"SpotLight":t={position:new k,direction:new k,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wb(i){let e=new kb,t=Hb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new rt,o=new rt;function a(c){let h=0,d=0,u=0,f=0,x=0,M=0,g=0,m=0,v=0,E=0,y=0,T=0,b=0,p=0,_=0,C=0;c.sort(Gb);for(let F=0,O=c.length;F<O;F++){let A=c[F],L=A.color,P=A.intensity,N=A.distance,U=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Si?U=A.shadow.map.texture:U=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*P,d+=L.g*P,u+=L.b*P;else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,H=t.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=U;let Z=B.getViewportCount();for(let Q=0;Q<Z;Q++)n.sunShadowMatrix[M+Q]=B.getMatrix(Q),n.sunShadowCascade[M+Q]=B._cascadeData[Q];M+=Z,x++}n.sun[f]=G,f++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,H=t.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=A.shadow.matrix,T++}n.directional[g]=G,g++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(L).multiplyScalar(P),G.distance=N,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;let B=A.shadow;if(A.map&&(n.spotLightMap[_]=A.map,_++,B.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[v]=B.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=U,p++}v++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(L).multiplyScalar(P),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[E]=G,E++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let B=A.shadow,H=t.get(A);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=A.shadow.matrix,b++}n.point[m]=G,m++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(P),G.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[y]=G,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==y||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=y,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=_,n.version=Vb++)}function l(c,h){let d=0,u=0,f=0,x=0,M=0,g=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Tm(i){let e=new Wb(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tm(i),e.set(s,[a])):r>=o.length?(a=new Tm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Jb(i,e,t){let n=new Ks,s=new Pe,r=new Pe,o=new ot,a=new Pl,l=new Ll,c={},h=t.maxTextureSize,d={[xs]:_n,[_n]:xs,[yi]:yi},u=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Xb,fragmentShader:Yb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new It(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;this.render=function(b,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===wp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Wi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let A=m!==this.type;A&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=b.length;L<P;L++){let N=b[L],U=N.shadow;if(U===void 0){Be("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||A===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Vr){if(N.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Mt(s.x,s.y,{format:Si,type:Ht,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new ni(s.x,s.y,sn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ut,U.map.depthTexture.magFilter=ut}else N.isPointLight?(U.map=new Qo(s.x),U.map.depthTexture=new Po(s.x,Ln)):(U.map=new Mt(s.x,s.y),U.map.depthTexture=new ni(s.x,s.y,Ln)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=mi,this.type===zo?(U.map.depthTexture.compareFunction=B?Nu:Du,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ut,U.map.depthTexture.magFilter=ut);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,_);let Z=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let Q=0;Q<H;Q++){let ge=U.getCamera(Q);if(N.isPointLight){let W=U.camera,te=U.matrix,re=N.distance||W.far;re!==W.far&&(W.far=re,W.updateProjectionMatrix()),Ko.setFromMatrixPosition(N.matrixWorld),W.position.copy(Ko),qu.copy(W.position),qu.add(Zb[Q]),W.up.copy($b[Q]),W.lookAt(qu),W.updateMatrixWorld(),te.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Am.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Am,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(Q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=U.getFrustum(Q),y(p,_,ge,N,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Vr&&v(U,_),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,F)};function v(b,p){let _=e.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mt(s.x,s.y,{format:Si,type:Ht}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,_,u,M,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,_,f,M,null)}function E(b,p,_,C){let R=null,F=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=_.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,A=p.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let P=L[A];P===void 0&&(P=R.clone(),L[A]=P,p.addEventListener("dispose",T)),R=P}if(R.visible=p.visible,R.wireframe=p.wireframe,C===Vr?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=_}return R}function y(b,p,_,C,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let L=e.update(b),P=b.material;if(Array.isArray(P)){let N=L.groups;for(let U=0,G=N.length;U<G;U++){let B=N[U],H=P[B.materialIndex];if(H&&H.visible){let Z=E(b,H,C,F);b.onBeforeShadow(i,b,p,_,L,Z,B),i.renderBufferDirect(_,null,L,Z,b,B),b.onAfterShadow(i,b,p,_,L,Z,B)}}}else if(P.visible){let N=E(b,P,C,F);b.onBeforeShadow(i,b,p,_,L,N,null),i.renderBufferDirect(_,null,L,N,b,null),b.onAfterShadow(i,b,p,_,L,N,null)}}let A=b.children;for(let L=0,P=A.length;L<P;L++)y(A[L],p,_,C,R,F)}function T(b){b.target.removeEventListener("dispose",T);for(let _ in c){let C=c[_],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Kb(i,e){function t(){let D=!1,J=new ot,ie=null,ae=new ot(0,0,0,0);return{setMask:function(me){ie!==me&&!D&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){D=me},setClear:function(me,xe,Fe,se,qe){qe===!0&&(me*=se,xe*=se,Fe*=se),J.set(me,xe,Fe,se),ae.equals(J)===!1&&(i.clearColor(me,xe,Fe,se),ae.copy(J))},reset:function(){D=!1,ie=null,ae.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,ie=null,ae=null,me=null;return{setReversed:function(xe){if(J!==xe){let Fe=e.get("EXT_clip_control");xe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),J=xe;let se=me;me=null,this.setClear(se)}},getReversed:function(){return J},setTest:function(xe){xe?oe(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!D&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if(J&&(xe=tm[xe]),ae!==xe){switch(xe){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=xe}},setLocked:function(xe){D=xe},setClear:function(xe){me!==xe&&(me=xe,J&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,ie=null,ae=null,me=null,J=!1}}}function s(){let D=!1,J=null,ie=null,ae=null,me=null,xe=null,Fe=null,se=null,qe=null;return{setTest:function(Re){D||(Re?oe(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Re){J!==Re&&!D&&(i.stencilMask(Re),J=Re)},setFunc:function(Re,_e,Ye){(ie!==Re||ae!==_e||me!==Ye)&&(i.stencilFunc(Re,_e,Ye),ie=Re,ae=_e,me=Ye)},setOp:function(Re,_e,Ye){(xe!==Re||Fe!==_e||se!==Ye)&&(i.stencilOp(Re,_e,Ye),xe=Re,Fe=_e,se=Ye)},setLocked:function(Re){D=Re},setClear:function(Re){qe!==Re&&(i.clearStencil(Re),qe=Re)},reset:function(){D=!1,J=null,ie=null,ae=null,me=null,xe=null,Fe=null,se=null,qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],M=null,g=!1,m=null,v=null,E=null,y=null,T=null,b=null,p=null,_=new Je(0,0,0),C=0,R=!1,F=null,O=null,A=null,L=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let H=null,Z={},Q=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),W=new ot().fromArray(Q),te=new ot().fromArray(ge);function re(D,J,ie,ae){let me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ie;Fe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(J+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}let he={};he[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Ir),wt(!1),Wn(du),oe(i.CULL_FACE),vt(Wi);function oe(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ye(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ge(D,J){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[D]===J?!1:(i.bindFramebuffer(D,J),u[D]=J,!0)}function Ce(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Xe(D,J){let ie=x,ae=!1;if(D){ie=f.get(J),ie===void 0&&(ie=[],f.set(J,ie));let me=D.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Fe=me.length;xe<Fe;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=me.length,ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ie)}function tt(D){return M!==D?(i.useProgram(D),M=D,!0):!1}let He={[er]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};He[Ap]=i.MIN,He[Rp]=i.MAX;let Lt={[Cp]:i.ZERO,[tr]:i.ONE,[Ip]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[ko]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(D,J,ie,ae,me,xe,Fe,se,qe,Re){if(D===Wi){g===!0&&(ye(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),D!==Wr){if(D!==m||Re!==R){if((v!==er||T!==er)&&(i.blendEquation(i.FUNC_ADD),v=er,T=er),Re)switch(D){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",D);break}else switch(D){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",D);break}E=null,y=null,b=null,p=null,_.set(0,0,0),C=0,m=D,R=Re}return}me=me||J,xe=xe||ie,Fe=Fe||ae,(J!==v||me!==T)&&(i.blendEquationSeparate(He[J],He[me]),v=J,T=me),(ie!==E||ae!==y||xe!==b||Fe!==p)&&(i.blendFuncSeparate(Lt[ie],Lt[ae],Lt[xe],Lt[Fe]),E=ie,y=ae,b=xe,p=Fe),(se.equals(_)===!1||qe!==C)&&(i.blendColor(se.r,se.g,se.b,qe),_.copy(se),C=qe),m=D,R=!1}function Vt(D,J){D.side===yi?ye(i.CULL_FACE):oe(i.CULL_FACE);let ie=D.side===_n;J&&(ie=!ie),wt(ie),D.blending===Gr&&D.transparent===!1?vt(Wi):vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ae=D.stencilWrite;a.setTest(ae),ae&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),En(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function Wn(D){D!==Mp?(oe(i.CULL_FACE),D!==O&&(D===du?i.cullFace(i.BACK):D===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),O=D}function en(D){D!==A&&(U&&i.lineWidth(D),A=D)}function En(D,J,ie){D?(oe(i.POLYGON_OFFSET_FILL),(L!==J||P!==ie)&&(L=J,P=ie,o.getReversed()&&(J=-J,ie=-ie),i.polygonOffset(J,ie))):ye(i.POLYGON_OFFSET_FILL)}function Un(D){D?oe(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Fn(D){D===void 0&&(D=i.TEXTURE0+N-1),H!==D&&(i.activeTexture(D),H=D)}function V(D,J,ie){ie===void 0&&(H===null?ie=i.TEXTURE0+N-1:ie=H);let ae=Z[ie];ae===void 0&&(ae={type:void 0,texture:void 0},Z[ie]=ae),(ae.type!==D||ae.texture!==J)&&(H!==ie&&(i.activeTexture(ie),H=ie),i.bindTexture(D,J||he[D]),ae.type=D,ae.texture=J)}function On(){let D=Z[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ue(){try{i.texSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ne(){try{i.texImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ee(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function le(D,J){d[D]!==J&&(i.pixelStorei(D,J),d[D]=J)}function de(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function K(D){te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function j(D,J){let ie=c.get(J);ie===void 0&&(ie=new WeakMap,c.set(J,ie));let ae=ie.get(D);ae===void 0&&(ae=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,ae,ae),ie.set(D,ae))}function ce(D,J,ie){let me=c.get(J).get(D);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,Z={},u={},l={},f=new WeakMap,x=[],M=null,g=!1,m=null,v=null,E=null,y=null,T=null,b=null,p=null,_=new Je(0,0,0),C=0,R=!1,F=null,O=null,A=null,L=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ye,bindFramebuffer:Ge,getBoundFramebuffer:Ce,drawBuffers:Xe,useProgram:tt,setBlending:vt,setMaterial:Vt,setFlipSided:wt,setCullFace:Wn,setLineWidth:en,setPolygonOffset:En,setScissorTest:Un,activeTexture:Fn,bindTexture:V,unbindTexture:On,compressedTexImage2D:Et,compressedTexImage3D:Tt,texImage2D:q,texImage3D:ne,pixelStorei:le,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:ce,texStorage2D:I,texStorage3D:S,texSubImage2D:ue,texSubImage3D:Gt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ke,scissor:de,viewport:K,reset:Se}}function jb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,M=new FinalizationRegistry(I=>x.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return g?new OffscreenCanvas(I,S):Pr("canvas")}function v(I,S,q){let ne=1,ee=ke(I);if((ee.width>q||ee.height>q)&&(ne=q/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(ne*ee.width),de=Math.floor(ne*ee.height);u===void 0&&(u=m(le,de));let K=S?m(le,de):u;return K.width=le,K.height=de,K.getContext("2d").drawImage(I,0,0,le,de),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+de+")."),K}else return"data"in I&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function E(I){return I.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,q,ne,ee,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(q===i.FLOAT&&(K=i.R32F),q===i.HALF_FLOAT&&(K=i.R16F),q===i.UNSIGNED_BYTE&&(K=i.R8),q===i.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),q===i.SHORT&&de&&(K=de.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.R8UI),q===i.UNSIGNED_SHORT&&(K=i.R16UI),q===i.UNSIGNED_INT&&(K=i.R32UI),q===i.BYTE&&(K=i.R8I),q===i.SHORT&&(K=i.R16I),q===i.INT&&(K=i.R32I)),S===i.RG&&(q===i.FLOAT&&(K=i.RG32F),q===i.HALF_FLOAT&&(K=i.RG16F),q===i.UNSIGNED_BYTE&&(K=i.RG8),q===i.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),q===i.SHORT&&de&&(K=de.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RG8UI),q===i.UNSIGNED_SHORT&&(K=i.RG16UI),q===i.UNSIGNED_INT&&(K=i.RG32UI),q===i.BYTE&&(K=i.RG8I),q===i.SHORT&&(K=i.RG16I),q===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGB8UI),q===i.UNSIGNED_SHORT&&(K=i.RGB16UI),q===i.UNSIGNED_INT&&(K=i.RGB32UI),q===i.BYTE&&(K=i.RGB8I),q===i.SHORT&&(K=i.RGB16I),q===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),q===i.UNSIGNED_INT&&(K=i.RGBA32UI),q===i.BYTE&&(K=i.RGBA8I),q===i.SHORT&&(K=i.RGBA16I),q===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),q===i.SHORT&&de&&(K=de.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let j=le?wo:Qe.getTransfer(ee);q===i.FLOAT&&(K=i.RGBA32F),q===i.HALF_FLOAT&&(K=i.RGBA16F),q===i.UNSIGNED_BYTE&&(K=j===ht?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),q===i.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(I,S){let q;return I?S===null||S===Ln||S===nr?q=i.DEPTH24_STENCIL8:S===sn?q=i.DEPTH32F_STENCIL8:S===qr&&(q=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ln||S===nr?q=i.DEPTH_COMPONENT24:S===sn?q=i.DEPTH_COMPONENT32F:S===qr&&(q=i.DEPTH_COMPONENT16),q}function _(I,S){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==ut&&I.minFilter!==Nt?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=new WeakRef(I);n.get(I).__ref=S,x.add(S),M.register(I,S,S)}function R(I){let S=n.get(I).__ref;S!==void 0&&(x.delete(S),M.unregister(S))}function F(I){A(I.target)}function O(I){L(I.target)}function A(I){I.removeEventListener("dispose",F),R(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",O),R(I),G(I)}function P(){for(let I of x){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):A(S))}x.clear(),d.clear()}function N(I){let S=n.get(I);if(S.__webglInit===void 0)return;let q=I.source,ne=f.get(q);if(ne){let ee=ne[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(I),Object.keys(ne).length===0&&f.delete(q)}n.remove(I)}function U(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let q=I.source,ne=f.get(q);delete ne[S.__cacheKey],o.memory.textures--}function G(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&A(q),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let le=0;le<S.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(S.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ne=I.textures;for(let ee=0,le=ne.length;ee<le;ee++){let de=n.get(ne[ee]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ne[ee])}n.remove(I)}let B=0;function H(){B=0}function Z(){return B}function Q(I){B=I}function ge(){let I=B;return I>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function W(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function te(I,S){let q=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let ne=I.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,I,S);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function re(I,S){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,S);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function he(I,S){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,S);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function oe(I,S){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Vt(q,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let ye={[Vi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[qs]:i.MIRRORED_REPEAT},Ge={[ut]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[Eu]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Gp]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Ce={[Yp]:i.NEVER,[Uu]:i.ALWAYS,[Zp]:i.LESS,[Du]:i.LEQUAL,[$p]:i.EQUAL,[Nu]:i.GEQUAL,[Jp]:i.GREATER,[Kp]:i.NOTEQUAL};function Xe(I,S){let q=S.magFilter,ne=S.minFilter;if(S.type===sn&&S.format!==mi&&S.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((q!==ut||ne!==ut&&ne!==Wl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=ut,ne=ne!==ut&&ne!==Nt&&S.mipmaps.length>0?Wl:ut),i.texParameteri(I,i.TEXTURE_WRAP_S,ye[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ye[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ye[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ge[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ge[ne]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ut||S.minFilter!==Eu&&S.minFilter!==kn||S.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(I,S){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",F),C(S));let ne=S.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let le=W(S);if(le!==I.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ee[le].usedTimes++;let de=ee[I.__cacheKey];de!==void 0&&(ee[I.__cacheKey].usedTimes--,de.usedTimes===0&&U(S)),I.__cacheKey=le,I.__webglTexture=ee[le].texture}return q}function He(I,S,q){return Math.floor(Math.floor(I/q)/S)}function Lt(I,S,q,ne){let le=I.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ne,S.data);else{le.sort((Se,D)=>Se.start-D.start);let de=0;for(let Se=1;Se<le.length;Se++){let D=le[de],J=le[Se],ie=D.start+D.count,ae=He(J.start,S.width,4),me=He(D.start,S.width,4);J.start<=ie+1&&ae===me&&He(J.start+J.count-1,S.width,4)===ae?D.count=Math.max(D.count,J.start+J.count-D.start):(++de,le[de]=J)}le.length=de+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Se=0,D=le.length;Se<D;Se++){let J=le[Se],ie=Math.floor(J.start/4),ae=Math.ceil(J.count/4),me=ie%S.width,xe=Math.floor(ie/S.width),Fe=ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,me,xe,Fe,se,q,ne,S.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function vt(I,S,q){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=tt(I,S),le=S.source;t.bindTexture(ne,I.__webglTexture,i.TEXTURE0+q);let de=n.get(le);if(le.version!==de.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let se=Qe.getPrimaries(Qe.workingColorSpace),qe=S.colorSpace===si?null:Qe.getPrimaries(S.colorSpace),Re=S.colorSpace===si||se===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=v(S.image,!1,s.maxTextureSize);j=Ue(S,j);let ce=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),D=b(S.internalFormat,ce,Se,S.normalized,S.colorSpace,S.isVideoTexture);Xe(ne,S);let J,ie=S.mipmaps,ae=S.isVideoTexture!==!0,me=de.__version===void 0||ee===!0,xe=le.dataReady,Fe=_(S,j);if(S.isDepthTexture)D=p(S.format===Mi,S.type),me&&(ae?t.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ce,Se,null));else if(S.isDataTexture)if(ie.length>0){ae&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)J=ie[se],ae?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,Se,J.data):t.texImage2D(i.TEXTURE_2D,se,D,J.width,J.height,0,ce,Se,J.data);S.generateMipmaps=!1}else ae?(me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,j.width,j.height),xe&&Lt(S,j,ce,Se)):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,ce,Se,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,ie[0].width,ie[0].height,j.depth);for(let se=0,qe=ie.length;se<qe;se++)if(J=ie[se],S.format!==ii)if(ce!==null)if(ae){if(xe)if(S.layerUpdates.size>0){let Re=Vu(J.width,J.height,S.format,S.type);for(let _e of S.layerUpdates){let Ye=J.data.subarray(_e*Re/J.data.BYTES_PER_ELEMENT,(_e+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,_e,J.width,J.height,1,ce,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,ce,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,D,J.width,J.height,j.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,ce,Se,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,D,J.width,J.height,j.depth,0,ce,Se,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,ie[0].width,ie[0].height);for(let se=0,qe=ie.length;se<qe;se++)J=ie[se],S.format!==ii?ce!==null?ae?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,J.data):t.compressedTexImage2D(i.TEXTURE_2D,se,D,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,Se,J.data):t.texImage2D(i.TEXTURE_2D,se,D,J.width,J.height,0,ce,Se,J.data)}else if(S.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,j.width,j.height,j.depth),xe)if(S.layerUpdates.size>0){let se=Vu(j.width,j.height,S.format,S.type);for(let qe of S.layerUpdates){let Re=j.data.subarray(qe*se/j.data.BYTES_PER_ELEMENT,(qe+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,j.width,j.height,1,ce,Se,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,Se,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ce,Se,j.data);else if(S.isData3DTexture)ae?(me&&t.texStorage3D(i.TEXTURE_3D,Fe,D,j.width,j.height,j.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,Se,j.data)):t.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ce,Se,j.data);else if(S.isFramebufferTexture){if(me)if(ae)t.texStorage2D(i.TEXTURE_2D,Fe,D,j.width,j.height);else{let se=j.width,qe=j.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,D,se,qe,0,ce,Se,null),se>>=1,qe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),d.add(S),se.onpaint=Ye=>{let Bt=Ye.changedElements;for(let qn of d)Bt.includes(qn.image)&&(qn.needsUpdate=!0)},se.requestPaint();return}let qe;try{qe=se.getElementImageDefaultSize(j)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;se.requestPaint();return}let Re=Math.ceil(qe.width),_e=Math.ceil(qe.height);if(Re===0||_e===0)return;(me||I.__width!==Re||I.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Re,I.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Re,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&me){let se=ke(ie[0]);t.texStorage2D(i.TEXTURE_2D,Fe,D,se.width,se.height)}for(let se=0,qe=ie.length;se<qe;se++)J=ie[se],ae?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Se,J):t.texImage2D(i.TEXTURE_2D,se,D,ce,Se,J);S.generateMipmaps=!1}else if(ae){if(me){let se=ke(j);t.texStorage2D(i.TEXTURE_2D,Fe,D,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Se,j)}else t.texImage2D(i.TEXTURE_2D,0,D,ce,Se,j);E(S)&&S.mipmapsAutoUpdate===!0&&y(ne),de.__version=le.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Vt(I,S,q){if(S.image.length!==6)return;let ne=tt(I,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let le=n.get(ee);if(ee.version!==le.__version||ne===!0){t.activeTexture(i.TEXTURE0+q);let de=Qe.getPrimaries(Qe.workingColorSpace),K=S.colorSpace===si?null:Qe.getPrimaries(S.colorSpace),j=S.colorSpace===si||de===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,Se=S.image[0]&&S.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!ce&&!Se?D[_e]=v(S.image[_e],!0,s.maxCubemapSize):D[_e]=Se?S.image[_e].image:S.image[_e],D[_e]=Ue(S,D[_e]);let J=D[0],ie=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),me=b(S.internalFormat,ie,ae,S.normalized,S.colorSpace),xe=S.isVideoTexture!==!0,Fe=le.__version===void 0||ne===!0,se=ee.dataReady,qe=_(S,J);Xe(i.TEXTURE_CUBE_MAP,S);let Re;if(S.isDepthTexture){if(me=p(S.format===Mi,S.type),Fe)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,J.width,J.height,0,ie,ae,null)}else if(ce){xe&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,me,J.width,J.height);for(let _e=0;_e<6;_e++){Re=D[_e].mipmaps;for(let Ye=0;Ye<Re.length;Ye++){let Bt=Re[Ye];S.format!==ii?ie!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Bt.width,Bt.height,ie,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,me,Bt.width,Bt.height,0,Bt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,0,0,Bt.width,Bt.height,ie,ae,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye,me,Bt.width,Bt.height,0,ie,ae,Bt.data)}}}else{if(Re=S.mipmaps,xe&&Fe){Re.length>0&&qe++;let _e=ke(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,me,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Se){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,ie,ae,D[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,D[_e].width,D[_e].height,0,ie,ae,D[_e].data);for(let Ye=0;Ye<Re.length;Ye++){let qn=Re[Ye].image[_e].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,qn.width,qn.height,ie,ae,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,me,qn.width,qn.height,0,ie,ae,qn.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,ae,D[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,ie,ae,D[_e]);for(let Ye=0;Ye<Re.length;Ye++){let Bt=Re[Ye];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,0,0,ie,ae,Bt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ye+1,me,ie,ae,Bt.image[_e])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),le.__version=ee.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function wt(I,S,q,ne,ee,le){let de=r.convert(q.format,q.colorSpace),K=r.convert(q.type),j=b(q.internalFormat,de,K,q.normalized,q.colorSpace),ce=n.get(S),Se=n.get(q);if(Se.__renderTarget=S,!ce.__hasExternalTextures){let D=Math.max(1,S.width>>le),J=Math.max(1,S.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,j,D,J,S.depth,0,de,K,null):t.texImage2D(ee,le,j,D,J,0,de,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Se.__webglTexture,0,Tt(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(I,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let ne=S.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,le=p(S.stencilBuffer,ee),de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),le,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,I)}else{let ne=S.textures;for(let ee=0;ee<ne.length;ee++){let le=ne[ee],de=r.convert(le.format,le.colorSpace),K=r.convert(le.type),j=b(le.internalFormat,de,K,le.normalized,le.colorSpace);ue(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),j,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(I,S,q){let ne=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(S.depthTexture);ee.__renderTarget=S;let le=ne?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||le.width!==S.width||le.height!==S.height)&&(le.width=S.width,le.height=S.height,S.depthTexture.needsUpdate=!0),ne?oe(S.depthTexture,0):te(S.depthTexture,0);let de=ee.__webglTexture,K=Tt(S),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ce=S.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,de,0);else if(S.depthTexture.format===Mi)ue(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,j,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(I){let S=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ne}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ne=0;ne<6;ne++)en(S.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?en(S.__webglFramebuffer[0],I,0):en(S.__webglFramebuffer,I,0);else if(q){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),Wn(S.__webglDepthbuffer[ne],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Wn(S.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(I,S,q){let ne=n.get(I);S!==void 0&&wt(ne.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&En(I)}function Fn(I){let S=I.texture,q=n.get(I),ne=n.get(S);I.addEventListener("dispose",O),C(I);let ee=I.textures,le=I.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,o.memory.textures++),le){q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){q.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)q.__webglFramebuffer[K][j]=i.createFramebuffer()}else q.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)q.__webglFramebuffer[K]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(de)for(let K=0,j=ee.length;K<j;K++){let ce=n.get(ee[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ue(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];q.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[K]);let ce=r.convert(j.format,j.colorSpace),Se=r.convert(j.type),D=b(j.internalFormat,ce,Se,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),J=Tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,q.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)wt(q.__webglFramebuffer[K][j],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else wt(q.__webglFramebuffer[K],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,j=ee.length;K<j;K++){let ce=ee[K],Se=n.get(ce),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Se.__webglTexture),Xe(D,ce),wt(q.__webglFramebuffer,I,ce,i.COLOR_ATTACHMENT0+K,D,0),E(ce)&&y(D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),Xe(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)wt(q.__webglFramebuffer[j],I,S,i.COLOR_ATTACHMENT0,K,j);else wt(q.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,K,0);E(S)?y(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&En(I)}function V(I){let S=I.textures;for(let q=0,ne=S.length;q<ne;q++){let ee=S[q];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let le=T(I),de=n.get(ee).__webglTexture;t.bindTexture(le,de),y(le),t.unbindTexture()}}}let On=[];function Et(I){if(I.samples>0){if(ue(I)===!1){let S=I.textures,q=I.width,ne=I.height,ee=i.COLOR_BUFFER_BIT,le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(I),K=S.length>1;if(K)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let Se=n.get(S[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,q,ne,0,0,q,ne,ee,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&On.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let Se=n.get(S[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(I){return Math.min(s.maxSamples,I.samples)}function ue(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ue(I,S){let q=I.colorSpace,ne=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Xs&&q!==si&&(Qe.getTransfer(q)===ht?(ne!==ii||ee!==Pn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",q)),S}function ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=Q,this.setTexture2D=te,this.setTexture2DArray=re,this.setTexture3D=he,this.setTextureCube=oe,this.rebindTextures=Un,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ue,this.dispose=P}function Qb(i,e){function t(n,s=si){let r,o=Qe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Ht)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===ii)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===Wo||n===qo||n===Xo||n===Yo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===Zo||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Mc||n===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ec||n===$o||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function i1(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,zu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,y=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,e,t,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(x(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let T=E.program;n.updateUBOMapping(v,T);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,p=y.length;b<p;b++){let _=y[b];if(Array.isArray(_))for(let C=0,R=_.length;C<R;C++)h(_[C],b,C,T);else h(_,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,T){if(u(v,E,y,T)===!0){let b=v.__offset,p=v.value;if(Array.isArray(p)){let _=0;for(let C=0;C<p.length;C++){let R=p[C],F=M(R,!0);d(R,v.__data,_),_+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function u(v,E,y,T){let b=v.value,p=E+"_"+y;if(Array.isArray(b)){T[p]===void 0&&(T[p]=[]);let _=T[p],C=!1;for(let R=0;R<b.length;R++)f(b[R],_,R)===!0&&(C=!0);return C}return f(b,T,p)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let T=E[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let E=v.uniforms,y=0,T=16;for(let p=0,_=E.length;p<_;p++){let C=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,F=C.length;R<F;R++){let O=C[R],A=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(E[p])||Array.isArray(O.value),P=y;for(let U=0,G=A.length;U<G;U++){let B=A[U],H=M(B,L),Z=y%T,Q=Z%H.boundary,ge=Z+Q;y+=Q,ge!==0&&T-ge<H.storage&&(y+=T-ge),U===0&&(P=y),y+=H.storage}let N=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new N((y-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}let b=y%T;return b>0&&(y+=T-b),v.__size=y,v.__cache={},this}function M(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}function o1(){return wi===null&&(wi=new ds(r1,16,16,Si,Ht),wi.name="DFG_LUT",wi.minFilter=Nt,wi.magFilter=Nt,wi.wrapS=fi,wi.wrapT=fi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var yx,bx,Mx,Sx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Vx,Gx,Wx,qx,Xx,Yx,Zx,$x,Jx,Kx,jx,Qx,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,b_,M_,S_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,V_,G_,W_,q_,X_,Y_,Z_,$_,J_,K_,j_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,_v,vv,yv,bv,Mv,Sv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Hv,Vv,Gv,Wv,qv,Xv,Yv,Zv,$v,Jv,Kv,jv,Ze,Qo,Pc,Qv,cm,ey,Xu,ve,Ei,Cc,ny,Cm,hm,ly,cy,Im,Pm,hy,uy,dy,Dc,Sy,Lm,Dm,Nm,Um,Fm,Om,um,dm,fm,pm,mm,Yu,Zu,$u,Wu,Xr,db,fb,_m,xb,Ic,Sb,Eb,Ab,Cb,Pb,Nb,Ku,ju,Vb,Xb,Yb,Zb,$b,Am,Ko,qu,e1,t1,Qu,ed,n1,Bm,r1,wi,Nc,vn=ts(()=>{Gu();Gu();yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ANISOTROPY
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,x_=`uniform sampler2D dfgLUT;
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
}`,__=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:yx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:kx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:qx,displacementmap_vertex:Xx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:$x,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:e_,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:a_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:__,lights_fragment_maps:v_,lights_fragment_end:y_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:U_,morphtarget_vertex:F_,normal_fragment_begin:O_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:k_,normal_vertex:H_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:$_,project_vertex:J_,dithering_fragment:K_,dithering_pars_fragment:j_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:_v,background_vert:vv,background_frag:yv,backgroundCube_vert:bv,backgroundCube_frag:Mv,cube_vert:Sv,cube_frag:wv,depth_vert:Ev,depth_frag:Tv,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Fv,meshmatcap_vert:Ov,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:qv,meshtoon_frag:Xv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Jv,sprite_vert:Kv,sprite_frag:jv},Qo=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zr(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Wi});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=Nt),new Hr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new It(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Qv=256,cm=256,ey=512,Xu=class{constructor(e){this._cubeMapGenerator=new Pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ac(6/r),16),Qv),a=Math.min(2*o,cm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lc(o,!1,!1),n.texture.minFilter=Nt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ty());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ac(s),cm),ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ve={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Ei={basic:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:un([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:un([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:un([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:un([ve.common,ve.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:un([ve.lights,ve.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ei.physical={uniforms:un([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};Cc={r:0,b:0,g:0},ny=new rt,Cm=new Le;Cm.set(-1,0,0,0,1,0,0,0,1);hm=256,ly=3,cy=20,Im=256,Pm=16,hy=3,uy=new k,dy=new Je,Dc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(dy));let g=new Hr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,Ac(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===_s?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),n=Math.log2(e)-ly;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fy(),this._integrationMaterial=py());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=my());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};Sy={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};Lm=new xn,Dm=new ni(1,1),Nm=new Po(1),Um=new Ao,Fm=new Tl,Om=new Io,um=[],dm=[],fm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ub(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};db=37297,fb=0;_m=new Le;xb={[xu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[yu]:"ACESFilmic",[Mu]:"AgX",[Su]:"Neutral",[bu]:"Custom"};Ic=new k;Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;Eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ab={[zo]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};Cb={[_s]:"ENVMAP_MODE_REFRACTION"};Pb={[gu]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};Nb=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ju(e),t.set(e,n)),n}},ju=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};Vb=0;Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],$b=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Am=new rt,Ko=new k,qu=new k;e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,M=typeof XRWebGLBinding<"u",g=new Qu,m={},v=t.getContextAttributes(),E=null,y=null,T=[],b=[],p=new Pe,_=null,C=null,R=new qt;R.viewport=new ot;let F=new qt;F.viewport=new ot;let O=[R,F],A=new Gl,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=T[W];return te===void 0&&(te=new Ur,T[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=T[W];return te===void 0&&(te=new Ur,T[W]=te),te.getGripSpace()},this.getHand=function(W){let te=T[W];return te===void 0&&(te=new Ur,T[W]=te),te.getHandSpace()};function N(W){let te=b.indexOf(W.inputSource);if(te===-1)return;let re=T[te];re!==void 0&&(re.update(W.inputSource,W.frame,c||o),re.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let W=0;W<T.length;W++){let te=b[W];te!==null&&(b[W]=null,T[W].disconnect(te))}L=null,P=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,he=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Mi:mi,he=v.stencil?nr:Ln);let ye={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Mt(u.textureWidth,u.textureHeight,{format:ii,type:Pn,depthTexture:new ni(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mt(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(W){for(let te=0;te<W.removed.length;te++){let re=W.removed[te],he=b.indexOf(re);he>=0&&(b[he]=null,T[he].disconnect(re))}for(let te=0;te<W.added.length;te++){let re=W.added[te],he=b.indexOf(re);if(he===-1){for(let ye=0;ye<T.length;ye++)if(ye>=b.length){b.push(re),he=ye;break}else if(b[ye]===null){b[ye]=re,he=ye;break}if(he===-1)break}let oe=T[he];oe&&oe.connect(re)}}function B(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,re=W.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(re=g.depthFar)),A.near=F.near=R.near=te,A.far=F.far=R.far=re,(L!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,P=A.far),A.layers.mask=W.layers.mask|6,R.layers.mask=A.layers.mask&-5,F.layers.mask=A.layers.mask&-3;let he=W.parent,oe=A.cameras;B(A,he);for(let ye=0;ye<oe.length;ye++)B(oe[ye],he);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),H(W,A,he)};function H(W,te,re){re===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(W){return m[W]};let Z=null;function Q(W,te){if(h=te.getViewerPose(c||o),x=te,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;re.length!==A.cameras.length&&(A.cameras.length=0,he=!0);for(let Ce=0;Ce<re.length;Ce++){let Xe=re[Ce],tt=null;if(f!==null)tt=f.getViewport(Xe);else{let Lt=d.getViewSubImage(u,Xe);tt=Lt.viewport,Ce===0&&(e.setRenderTargetTextures(y,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(y))}let He=O[Ce];He===void 0&&(He=new qt,He.layers.enable(Ce),He.viewport=new ot,O[Ce]=He),He.matrix.fromArray(Xe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Xe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(tt.x,tt.y,tt.width,tt.height),Ce===0&&(A.matrix.copy(He.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),he===!0&&A.cameras.push(He)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Ce=d.getDepthInformation(re[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(oe&&oe.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<re.length;Ce++){let Xe=re[Ce].camera;if(Xe){let tt=m[Xe];tt||(tt=new Lo,m[Xe]=tt);let He=d.getCameraImage(Xe);tt.sourceTexture=He}}}}for(let re=0;re<T.length;re++){let he=b[re],oe=T[re];he!==null&&oe!==void 0&&oe.update(he,te,c||o)}Z&&Z(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let ge=new Rm;ge.setAnimationLoop(Q),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},n1=new rt,Bm=new Le;Bm.set(-1,0,0,0,1,0,0,0,1);r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;Nc=class{constructor(e={}){let{canvas:t=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=f,g=new Set([Jl,$l,Zl]),m=new Set([Pn,Ln,qr,nr,Xl,Yl]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,p=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,A=null,L=null,P=null;this._outputColorSpace=Cn;let N=0,U=0,G=null,B=-1,H=null,Z=new ot,Q=new ot,ge=null,W=new Je(0),te=0,re=t.width,he=t.height,oe=1,ye=null,Ge=null,Ce=new ot(0,0,re,he),Xe=new ot(0,0,re,he),tt=!1,He=new Ks,Lt=new Al,vt=!1,Vt=!1,wt=new rt,Wn=new k,en=new ot,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function Fn(){return G===null?oe:1}let V=n;function On(w,z){return t.getContext(w,z)}let Et,Tt,ue,Gt,Ue,ke,I,S,q,ne,ee,le,de,K,j,ce,Se,D,J,ie,ae,me,xe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",_e,!1),V===null){let z="webgl2";if(V=On(z,w),V===null)throw On(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ne("WebGLRenderer: "+w.message),w}function Fe(){Et=new xy(V),Et.init(),ae=new Qb(V,Et),Tt=new oy(V,Et,e,ae),ue=new Kb(V,Et),Tt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),A=V.createFramebuffer(),L=V.createFramebuffer(),P=V.createFramebuffer(),Gt=new yy(V),Ue=new Ob,ke=new jb(V,Et,ue,Ue,Tt,ae,Gt),I=new gy(R),S=new vx(V),me=new sy(V,S),q=new _y(V,S,Gt,me),ne=new My(V,q,S,me,Gt),D=new by(V,Tt,ke),j=new ay(Ue),ee=new Fb(R,I,Et,Tt,me,j),le=new i1(R,Ue),de=new zb,K=new qb(Et),Se=new iy(R,I,ue,ne,x,l),ce=new Jb(R,ne,Tt),xe=new s1(V,Gt,Tt,ue),J=new ry(V,Et,Gt),ie=new vy(V,Et,Gt),Gt.programs=ee.programs,R.capabilities=Tt,R.extensions=Et,R.properties=Ue,R.renderLists=de,R.shadowMap=ce,R.state=ue,R.info=Gt}M!==Pn&&(C=new wy(M,t.width,t.height,a,s,r));let se=new ed(R,V);this.xr=se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=Et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(w){w===void 0||w===oe||(oe=w,this.setSize(re,he,!1))},this.getSize=function(w){return w.set(re,he)},this.setSize=function(w,z,$=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}re=w,he=z,t.width=Math.floor(w*oe),t.height=Math.floor(z*oe),$===!0&&(t.style.width=w+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(re*oe,he*oe).floor()},this.setDrawingBufferSize=function(w,z,$){re=w,he=z,oe=$,t.width=Math.floor(w*$),t.height=Math.floor(z*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(M===Pn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,z,$,X){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,z,$,X),ue.viewport(Z.copy(Ce).multiplyScalar(Fn()).round())},this.getScissor=function(w){return w.copy(Xe)},this.setScissor=function(w,z,$,X){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,z,$,X),ue.scissor(Q.copy(Xe).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){ue.setScissorTest(tt=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){Ge=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,$=!0){let X=0;if(w){let Y=!1;if(G!==null){let fe=G.texture.format;Y=g.has(fe)}if(Y){let fe=G.texture.type,we=m.has(fe),pe=Se.getClearColor(),be=Se.getClearAlpha(),Ie=pe.r,Oe=pe.g,je=pe.b;we?(v[0]=Ie,v[1]=Oe,v[2]=je,v[3]=be,V.clearBufferuiv(V.COLOR,0,v)):(E[0]=Ie,E[1]=Oe,E[2]=je,E[3]=be,V.clearBufferiv(V.COLOR,0,E))}else X|=V.COLOR_BUFFER_BIT}z&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),C!==null&&C.dispose(),Se.dispose(),de.dispose(),K.dispose(),ke.dispose(),Ue.dispose(),I.dispose(),ne.dispose(),q.dispose(),me.dispose(),xe.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Yd),se.removeEventListener("sessionend",Zd),Ps.stop()};function qe(w){w.preventDefault(),To("WebGLRenderer: Context Lost."),F=!0}function Re(){To("WebGLRenderer: Context Restored."),F=!1;let w=Gt.autoReset,z=ce.enabled,$=ce.autoUpdate,X=ce.needsUpdate,Y=ce.type;Fe(),Gt.autoReset=w,ce.enabled=z,ce.autoUpdate=$,ce.needsUpdate=X,ce.type=Y}function _e(w){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ye(w){let z=w.target;z.removeEventListener("dispose",Ye),Bt(z)}function Bt(w){qn(w),Ue.remove(w)}function qn(w){let z=Ue.get(w).programs;z!==void 0&&(z.forEach(function($){ee.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,$,X,Y,fe){z===null&&(z=En);let we=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,pe=ag(w,z,$,X,Y);ue.setMaterial(X,we);let be=$.index,Ie=1;if(X.wireframe===!0){if(be=q.getWireframeAttribute($),be===void 0)return;Ie=2}let Oe=$.drawRange,je=$.attributes.position,Ae=Oe.start*Ie,Ke=(Oe.start+Oe.count)*Ie;fe!==null&&(Ae=Math.max(Ae,fe.start*Ie),Ke=Math.min(Ke,(fe.start+fe.count)*Ie)),be!==null?(Ae=Math.max(Ae,0),Ke=Math.min(Ke,be.count)):je!=null&&(Ae=Math.max(Ae,0),Ke=Math.min(Ke,je.count));let Rt=Ke-Ae;if(Rt<0||Rt===1/0)return;me.setup(Y,X,pe,$,be);let xt,gt=J;if(be!==null&&(xt=S.get(be),gt=ie,gt.setIndex(xt)),Y.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*Fn()),gt.setMode(V.LINES)):gt.setMode(V.TRIANGLES);else if(Y.isLine){let on=X.linewidth;on===void 0&&(on=1),ue.setLineWidth(on*Fn()),Y.isLineSegments?gt.setMode(V.LINES):Y.isLineLoop?gt.setMode(V.LINE_LOOP):gt.setMode(V.LINE_STRIP)}else Y.isPoints?gt.setMode(V.POINTS):Y.isSprite&&gt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let on=Y._multiDrawStarts,Ee=Y._multiDrawCounts,pn=Y._multiDrawCount,ct=be?S.get(be).bytesPerElement:1,Ls=Ue.get(X).currentProgram.getUniforms();for(let an=0;an<pn;an++)Ls.setValue(V,"_gl_DrawID",an),gt.render(on[an]/ct,Ee[an])}else if(Y.isInstancedMesh)gt.renderInstances(Ae,Rt,Y.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,on);gt.renderInstances(Ae,Rt,Ee)}else gt.render(Ae,Rt)};function Xd(w,z,$,X){O!==null&&w.isNodeMaterial&&O.setObject(X,w),vt===!0&&j.setState(w,$,!1),w.transparent===!0&&w.side===yi&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,ho(w,z,X),w.side=xs,w.needsUpdate=!0,ho(w,z,X),w.side=yi):ho(w,z,X)}this.compile=function(w,z,$=null){$===null&&($=w),O!==null&&O.renderStart(w,z,$),b=K.get($),b.init(z),_.push(b),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==$&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Vt),vt===!0&&j.setGlobalState(this.clippingPlanes,z),O!==null&&ce.render(b.state.shadowsArray,$,z);let X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let fe=Y.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let pe=fe[we];Xd(pe,$,z,Y),X.add(pe)}else Xd(fe,$,z,Y),X.add(fe)}),b=_.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(w,z,$=null){let X=this.compile(w,z,$);return new Promise(Y=>{function fe(){if(X.forEach(function(we){let be=Ue.get(we).currentProgram;(be===void 0||be.isReady())&&X.delete(we)}),X.size===0){Y(w);return}setTimeout(fe,10)}Et.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ch=null;function rg(w){ch&&ch(w)}function Yd(){Ps.stop()}function Zd(){Ps.start()}let Ps=new Rm;Ps.setAnimationLoop(rg),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(w){ch=w,se.setAnimationLoop(w),w===null?Ps.stop():Ps.start()},se.addEventListener("sessionstart",Yd),se.addEventListener("sessionend",Zd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(w,z);let $=se.enabled===!0&&se.isPresenting===!0,X=C!==null&&(G===null||$)&&C.begin(R,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,G),b=K.get(w,_.length),b.init(z),b.state.textureUnits=ke.getTextureUnits(),_.push(b),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Lt.setFromArrayCamera(z):He.setFromProjectionMatrix(wt,zn,z.reversedDepth),Vt=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Vt),T=de.get(w,p.length),T.init(),p.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&hh(we,z,-1/0,R.sortObjects)}hh(w,z,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&T.sort(ye,Ge),Un=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Un&&Se.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&j.beginShadows();let Y=b.state.shadowsArray;if(ce.render(Y,w,z),vt===!0&&j.endShadows(),(X&&C.hasRenderPass())===!1){let we=T.opaque,pe=T.transmissive;if(b.setupLights(),z.isArrayCamera){let be=z.cameras;if(pe.length>0)for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){let je=be[Ie];Jd(we,pe,w,je)}Un&&Se.render(w);for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){let je=be[Ie];$d(T,w,je,je.viewport)}}else pe.length>0&&Jd(we,pe,w,z),Un&&Se.render(w),$d(T,w,z)}G!==null&&U===0&&(ke.updateMultisampleRenderTarget(G),ke.updateRenderTargetMipmap(G)),X&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),me.resetDefaultState(),B=-1,H=null,_.pop(),_.length>0?(b=_[_.length-1],ke.setTextureUnits(b.state.textureUnits),vt===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,O!==null&&O.renderEnd()};function hh(w,z,$,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let we=z.isArrayCamera?Lt:He;if(!w.frustumCulled||w.intersectsFrustum(we)){X&&en.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);let pe=ne.update(w),be=w.material;be.visible&&T.push(w,pe,be,$,en.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let we=z.isArrayCamera?Lt:He;if(!w.frustumCulled||w.intersectsFrustum(we)){let pe=ne.update(w),be=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),en.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),en.copy(pe.boundingSphere.center)),en.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(be)){let Ie=pe.groups;for(let Oe=0,je=Ie.length;Oe<je;Oe++){let Ae=Ie[Oe],Ke=be[Ae.materialIndex];Ke&&Ke.visible&&T.push(w,pe,Ke,$,en.z,Ae,z)}}else be.visible&&T.push(w,pe,be,$,en.z,null,z)}}}let fe=w.children;for(let we=0,pe=fe.length;we<pe;we++)hh(fe[we],z,$,X)}function $d(w,z,$,X){let{opaque:Y,transmissive:fe,transparent:we}=w;b.setupLightsView($),vt===!0&&j.setGlobalState(R.clippingPlanes,$),X&&ue.viewport(Z.copy(X)),Y.length>0&&Sa(Y,z,$),fe.length>0&&Sa(fe,z,$),we.length>0&&Sa(we,z,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Jd(w,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Ae=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Mt(1,1,{generateMipmaps:!0,type:Ae?Ht:Pn,minFilter:kn,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let fe=b.state.transmissionRenderTarget[X.id],we=X.viewport||Z;fe.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),be=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(W),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),Un&&Se.render($);let Oe=R.toneMapping;R.toneMapping=bi;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),vt===!0&&j.setGlobalState(R.clippingPlanes,X),Sa(w,$,X),ke.updateMultisampleRenderTarget(fe),ke.updateRenderTargetMipmap(fe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ke=0,Rt=z.length;Ke<Rt;Ke++){let xt=z[Ke],{object:gt,geometry:on,material:Ee,group:pn}=xt;if(Ee.side===yi&&gt.layers.test(X.layers)){let ct=Ee.side;Ee.side=_n,Ee.needsUpdate=!0,Kd(gt,$,X,on,Ee,pn),Ee.side=ct,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(fe),ke.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,be,Ie),R.setClearColor(W,te),je!==void 0&&(X.viewport=je),R.toneMapping=Oe}function Sa(w,z,$){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,fe=w.length;Y<fe;Y++){let we=w[Y],{object:pe,geometry:be,group:Ie}=we,Oe=we.material;Oe.allowOverride===!0&&X!==null&&(Oe=X),pe.layers.test($.layers)&&Kd(pe,z,$,be,Oe,Ie)}}function Kd(w,z,$,X,Y,fe){O!==null&&Y.isNodeMaterial&&O.setObject(w,Y),w.onBeforeRender(R,z,$,X,Y,fe),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,z,$,X,w,fe),Y.transparent===!0&&Y.side===yi&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,R.renderBufferDirect($,z,X,Y,w,fe),Y.side=xs,Y.needsUpdate=!0,R.renderBufferDirect($,z,X,Y,w,fe),Y.side=yi):R.renderBufferDirect($,z,X,Y,w,fe),w.onAfterRender(R,z,$,X,Y,fe)}function jd(w){let z=0;for(let $ of w)$.texture!==null&&z++;return z}function ho(w,z,$){z.isScene!==!0&&(z=En);let X=Ue.get(w),Y=b.state.lights,fe=b.state.shadowsArray,we=Y.state.version,pe=ee.getParameters(w,Y.state,fe,z,$,b.state.lightProbeGridArray),be=ee.getProgramCacheKey(pe),Ie=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=I.get(w.envMap||X.environment,Oe),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",Ye),Ie=new Map,X.programs=Ie,X.programVariants=new Map);let je=Ie.get(be);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===we)return ef(w,pe),je}else pe.uniforms=ee.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,$,pe),w.onBeforeCompile(pe,R),je=ee.acquireProgram(pe,be),Ie.set(be,je),X.uniforms=pe.uniforms;let Ae=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=j.uniform),ef(w,pe),X.needsLights=cg(w),X.lightsStateVersion=we,X.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.sunLights.value=Y.state.sun,Ae.sunLightShadows.value=Y.state.sunShadow,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ae.sunShadowCascade.value=Y.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=jd(b.state.lightProbeGridArray),X.currentProgram=je,X.uniformsList=null,je}function og(w,z,$,X,Y){let fe=Ue.get(w),we=fe.currentProgram.id+","+X+","+Y,pe=fe.programVariants.get(we);return pe===void 0?(pe=ho(w,z,$),fe.programVariants.set(we,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=X,fe.toneMapping=Y),pe}function Qd(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function ef(w,z){let $=Ue.get(w);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function ag(w,z,$,X,Y){z.isScene!==!0&&(z=En),ke.resetTextureUnits();let fe=z.fog,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Qe.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ie=I.get(X.envMap||we,be),Oe=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ae=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,Rt=!!$.morphAttributes.color,xt=bi;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xt=R.toneMapping);let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=gt!==void 0?gt.length:0,Ee=Ue.get(X),pn=b.state.lights;if(vt===!0&&(Vt===!0||w!==H)){let yt=w===H&&X.id===B;j.setState(X,w,yt)}let ct=!1,Ls=!1;X.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==pn.state.version||Y.isBatchedMesh&&Ee.batching===!1||!Y.isBatchedMesh&&Ee.batching===!0||Y.isBatchedMesh&&Ee.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ee.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ee.instancing===!1||!Y.isInstancedMesh&&Ee.instancing===!0||Y.isSkinnedMesh&&Ee.skinning===!1||!Y.isSkinnedMesh&&Ee.skinning===!0||Y.isInstancedMesh&&Ee.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ee.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ee.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ee.instancingMorph===!1&&Y.morphTexture!==null||Ee.envMap!==Ie||X.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==j.numPlanes||Ee.numIntersection!==j.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==je||Ee.morphTargets!==Ae||Ee.morphNormals!==Ke||Ee.morphColors!==Rt||Ee.morphTargetsCount!==on||Ee.numLightProbeGrids!==jd(b.state.lightProbeGridArray)?ct=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==xt)&&(Ls=!0):(ct=!0,Ee.__version=X.version);let an=Ee.currentProgram;(ct===!0||Ls===!0)&&(an=Ls===!0?og(X,z,Y,pe,xt):ho(X,z,Y),O&&X.isNodeMaterial&&O.onUpdateProgram(X,an,Ee));let wa=!1,es=!1,Ds=!1,it=an.getUniforms(),Jt=Ee.uniforms;if(ue.useProgram(an.program)&&(wa=!0,es=!0,Ds=!0),X.id!==B&&(B=X.id,es=!0),wa||H!==w){ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(V,"projectionMatrix",w.projectionMatrix),it.setValue(V,"viewMatrix",w.matrixWorldInverse);let Wt=it.map.cameraPosition;Wt!==void 0&&Wt.setValue(V,Wn.setFromMatrixPosition(w.matrixWorld)),Tt.logarithmicDepthBuffer&&it.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&it.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),H!==w&&(H=w,es=!0,Ds=!0)}if(Ee.needsLights&&(pn.state.sunShadowMap.length>0&&it.setValue(V,"sunShadowMap",pn.state.sunShadowMap,ke),pn.state.directionalShadowMap.length>0&&it.setValue(V,"directionalShadowMap",pn.state.directionalShadowMap,ke),pn.state.spotShadowMap.length>0&&it.setValue(V,"spotShadowMap",pn.state.spotShadowMap,ke),pn.state.pointShadowMap.length>0&&it.setValue(V,"pointShadowMap",pn.state.pointShadowMap,ke)),Y.isSkinnedMesh){it.setOptional(V,Y,"bindMatrix"),it.setOptional(V,Y,"bindMatrixInverse");let yt=Y.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),it.setValue(V,"boneTexture",yt.boneTexture,ke))}Y.isBatchedMesh&&(it.setOptional(V,Y,"batchingTexture"),it.setValue(V,"batchingTexture",Y._matricesTexture,ke),it.setOptional(V,Y,"batchingIdTexture"),it.setValue(V,"batchingIdTexture",Y._indirectTexture,ke),it.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&it.setValue(V,"batchingColorTexture",Y._colorsTexture,ke));let Xn=$.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&D.update(Y,$,an),(es||Ee.receiveShadow!==Y.receiveShadow)&&(Ee.receiveShadow=Y.receiveShadow,it.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Jt.envMapIntensity.value=z.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=o1()),es){if(it.setValue(V,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&lg(Jt,Ds),fe&&X.fog===!0&&le.refreshFogUniforms(Jt,fe),le.refreshMaterialUniforms(Jt,X,oe,he,b.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let yt=y,Wt=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(yt.textures[Wt]=li.texture,yt.min[Wt]=li.boundingBox.min,yt.max[Wt]=li.boundingBox.max,yt.resolution[Wt]=li.resolution,yt.intensity[Wt]=li.intensity,Wt++);for(let li in yt)yt[li].length=Wt;Jt.probesSH.value=yt.textures,Jt.probesMin.value=yt.min,Jt.probesMax.value=yt.max,Jt.probesResolution.value=yt.resolution,Jt.probesIntensity.value=yt.intensity}Xr.upload(V,Qd(Ee),Jt,ke)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xr.upload(V,Qd(Ee),Jt,ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&it.setValue(V,"center",Y.center),it.setValue(V,"modelViewMatrix",Y.modelViewMatrix),it.setValue(V,"normalMatrix",Y.normalMatrix),it.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let yt=X.uniformsGroups;for(let Wt=0,li=yt.length;Wt<li;Wt++){let nf=yt[Wt];xe.update(nf,an),xe.bind(nf,an)}}return an}function lg(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function cg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,z,$){let X=Ue.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=z,Ue.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let $=Ue.get(w);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,$=0){G=w,N=z,U=$;let X=null,Y=!1,fe=!1;if(w){let pe=Ue.get(w);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),Z.copy(w.viewport),Q.copy(w.scissor),ge=w.scissorTest,ue.viewport(Z),ue.scissor(Q),ue.setScissorTest(ge),B=-1;return}else if(pe.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(pe.__hasExternalTextures)ke.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(pe.__boundDepthTexture!==Oe){if(Oe!==null&&Ue.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let be=w.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Ie=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ie[z])?X=Ie[z][$]:X=Ie[z],Y=!0):w.samples>0&&ke.useMultisampledRTT(w)===!1?X=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?X=Ie[$]:X=Ie,Z.copy(w.viewport),Q.copy(w.scissor),ge=w.scissorTest}else Z.copy(Ce).multiplyScalar(oe).round(),Q.copy(Xe).multiplyScalar(oe).round(),ge=tt;if($!==0&&(X=A),ue.bindFramebuffer(V.FRAMEBUFFER,X)&&ue.drawBuffers(w,X),ue.viewport(Z),ue.scissor(Q),ue.setScissorTest(ge),Y){let pe=Ue.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,$)}else if(fe){let pe=z;for(let be=0;be<w.textures.length;be++){let Ie=Ue.get(w.textures[be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+be,Ie.__webglTexture,$,pe)}}else if(w!==null&&$!==0){let pe=Ue.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,$)}B=-1};function tf(w){let z=Ue.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=Tt.textureFormatReadable(w.format),z.__typeReadable=Tt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,$,X,Y,fe,we,pe=0){if(!(w&&w.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we]),Array.isArray(be)&&(be=be[0]),be){let Ie=ue.getBoundFramebuffer(V.READ_FRAMEBUFFER);ue.bindFramebuffer(V.READ_FRAMEBUFFER,be);try{let Oe=w.textures[pe],je=Oe.format,Ae=Oe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Ke=tf(Oe);if(Ke.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&$>=0&&$<=w.height-Y&&V.readPixels(z,$,X,Y,ae.convert(je),ae.convert(Ae),fe)}finally{ue.bindFramebuffer(V.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(w,z,$,X,Y,fe,we,pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we]),Array.isArray(be)&&(be=be[0]),be)if(z>=0&&z<=w.width-X&&$>=0&&$<=w.height-Y){let Ie=ue.getBoundFramebuffer(V.READ_FRAMEBUFFER);ue.bindFramebuffer(V.READ_FRAMEBUFFER,be);let Oe=w.textures[pe],je=Oe.format,Ae=Oe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Ke=tf(Oe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.bufferData(V.PIXEL_PACK_BUFFER,fe.byteLength,V.STREAM_READ),V.readPixels(z,$,X,Y,ae.convert(je),ae.convert(Ae),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(V.READ_FRAMEBUFFER,Ie);let xt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await em(V,xt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Rt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,fe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Rt),V.deleteSync(xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(w.image.width*X),fe=Math.floor(w.image.height*X),we=z!==null?z.x:0,pe=z!==null?z.y:0;ke.setTexture2D(w,0),ue.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,we,pe,Y,fe),ue.unbindTexture()},this.copyTextureToTexture=function(w,z,$=null,X=null,Y=0,fe=0){let we,pe,be,Ie,Oe,je,Ae,Ke,Rt,xt=w.isCompressedTexture?w.mipmaps[fe]:w.image;if($!==null)we=$.max.x-$.min.x,pe=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ie=$.min.x,Oe=$.min.y,je=$.isBox3?$.min.z:0;else{let it=Math.pow(2,-Y);we=Math.floor(w.width*it),pe=Math.floor(w.height*it),w.isDataArrayTexture?be=xt.depth:w.isData3DTexture?be=Math.floor(xt.depth*it):be=1,Ie=0,Oe=0,je=0}X!==null?(Ae=X.x,Ke=X.y,Rt=X.z):(Ae=0,Ke=0,Rt=0);let gt=ae.convert(z.format),on=ae.convert(z.type),Ee;z.isData3DTexture?(ke.setTexture3D(z,0),Ee=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ke.setTexture2DArray(z,0),Ee=V.TEXTURE_2D_ARRAY):(ke.setTexture2D(z,0),Ee=V.TEXTURE_2D),ue.activeTexture(V.TEXTURE0),ue.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),ue.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ue.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let pn=ue.getParameter(V.UNPACK_ROW_LENGTH),ct=ue.getParameter(V.UNPACK_IMAGE_HEIGHT),Ls=ue.getParameter(V.UNPACK_SKIP_PIXELS),an=ue.getParameter(V.UNPACK_SKIP_ROWS),wa=ue.getParameter(V.UNPACK_SKIP_IMAGES);ue.pixelStorei(V.UNPACK_ROW_LENGTH,xt.width),ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xt.height),ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),ue.pixelStorei(V.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(V.UNPACK_SKIP_IMAGES,je);let es=w.isDataArrayTexture||w.isData3DTexture,Ds=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let it=Ue.get(w),Jt=Ue.get(z),Xn=Ue.get(it.__renderTarget),yt=Ue.get(Jt.__renderTarget);ue.bindFramebuffer(V.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)es&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,Y,je+Wt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,fe,Rt+Wt)),V.blitFramebuffer(Ie,Oe,Ie+we,Oe+pe,Ae,Ke,Ae+we,Ke+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Ue.has(w)){let it=Ue.get(w),Jt=Ue.get(z);ue.bindFramebuffer(V.READ_FRAMEBUFFER,L),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let Xn=0;Xn<be;Xn++)es?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.__webglTexture,Y,je+Xn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,it.__webglTexture,Y),Ds?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jt.__webglTexture,fe,Rt+Xn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Jt.__webglTexture,fe),Y!==0?V.blitFramebuffer(Ie,Oe,Ie+we,Oe+pe,Ae,Ke,Ae+we,Ke+pe,V.COLOR_BUFFER_BIT,V.NEAREST):Ds?V.copyTexSubImage3D(Ee,fe,Ae,Ke,Rt+Xn,Ie,Oe,we,pe):V.copyTexSubImage2D(Ee,fe,Ae,Ke,Ie,Oe,we,pe);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ds?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Ee,fe,Ae,Ke,Rt,we,pe,be,gt,on,xt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ee,fe,Ae,Ke,Rt,xt.width,xt.height,be,gt,xt.data):V.texSubImage3D(Ee,fe,Ae,Ke,Rt,we,pe,be,gt,on,xt):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,fe,Ae,Ke,we,pe,gt,on,xt.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,fe,Ae,Ke,xt.width,xt.height,gt,xt.data):V.texSubImage2D(V.TEXTURE_2D,fe,Ae,Ke,we,pe,gt,on,xt);ue.pixelStorei(V.UNPACK_ROW_LENGTH,pn),ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ct),ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Ls),ue.pixelStorei(V.UNPACK_SKIP_ROWS,an),ue.pixelStorei(V.UNPACK_SKIP_IMAGES,wa),fe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ke.setTextureCube(w,0):w.isData3DTexture?ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ke.setTexture2DArray(w,0):ke.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}});function Dn(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Km(i){let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i),o=new Float32Array(i).fill(1),a=new Uint8Array(i).fill(99),l=new Uint8Array(i),c=new Uint8Array(i),h=new Int32Array(4096*40),d=new Int32Array(i),u=Dn(5);for(let y=0;y<i;y++){r[y]=.4+.16*u();let T=[0,1,2,3].map(()=>u()-.5),b=Math.hypot(...T)||1;T.forEach((p,_)=>s[y*4+_]=p/b)}let f=[],x=new Int32Array(65536),M=(y,T,b)=>{let p=Math.min(63,Math.max(0,Math.floor(y/1.16+32))),_=Math.min(39,Math.max(0,Math.floor((T- -2)/1.16))),C=Math.min(63,Math.max(0,Math.floor(b/1.16+64/2)));return p+64*(_+40*C)};function g(){h.fill(-1);for(let y=0;y<i;y++){if(!l[y])continue;let T=M(e[y*3],e[y*3+1],e[y*3+2]);d[y]=h[T],h[T]=y}}let m=new Int32Array(i);function v(){let y=0;for(let T=0;T<f.length;T++){let b=f[T],p=b*3,_=e[p],C=e[p+1],R=e[p+2],F=r[b]+.3,O=Math.floor(_/1.16+64/2),A=Math.floor((C- -2)/1.16),L=Math.floor(R/1.16+64/2),[P,N,U,G,B,H]=[Math.max(0,O-1),Math.min(63,O+1),Math.max(0,A-1),Math.min(39,A+1),Math.max(0,L-1),Math.min(63,L+1)];for(let Z=B;Z<=H;Z++)for(let Q=U;Q<=G;Q++)for(let ge=P;ge<=N;ge++)for(let W=h[ge+64*(Q+40*Z)];W>=0;W=d[W]){if(W===b||c[W]||W<b&&a[W]<14)continue;let te=_-e[W*3],re=C-e[W*3+1],he=R-e[W*3+2],oe=F+r[W];if(!(te*te+re*re+he*he>=oe*oe)){if(y===x.length){let ye=new Int32Array(y*2);ye.set(x),x=ye}x[y++]=W}}m[T]=y}}let E={at:e,turn:s,size:r,open:o,still:a,isIn:l,isHeld:c,count:i,hand:{x:0,y:0,z:0,r:0},knocks:0,energy:0,changed:[],get moving(){return f.length},put(y,T,b,p,_=0,C=0,R=0){l[y]=1,e[y*3]=T,e[y*3+1]=b,e[y*3+2]=p,n[y*3]=_,n[y*3+1]=C,n[y*3+2]=R,a[y]=0},lay(y,T,b,p){E.put(y,T,b,p),a[y]=99},wake(y){l[y]&&!c[y]&&(a[y]=Math.min(a[y],4))},top(y,T,b=.9){let p=-1,_=(y*y+T*T)/(2*56.25);for(let C=0;C<i;C++){if(!l[C]||c[C])continue;Math.hypot(e[C*3]-y,e[C*3+2]-T)<b&&e[C*3+1]+r[C]>_&&(_=e[C*3+1]+r[C],p=C)}return{grain:p,y:_}},openUp(y){for(let T of y){let[b,p,_]=[e[T*3],e[T*3+1],e[T*3+2]],C=0,[R,F,O]=[Math.floor(b/1.16+64/2),Math.floor((p- -2)/1.16),Math.floor(_/1.16+64/2)];for(let A=O-1;A<=O+1;A++)for(let L=F;L<=F+1;L++)for(let P=R-1;P<=R+1;P++)if(!(P<0||L<0||A<0||P>=64||L>=40||A>=64))for(let N=h[P+64*(L+40*A)];N>=0;N=d[N]){if(N===T)continue;let U=e[N*3]-b,G=e[N*3+1]-p,B=e[N*3+2]-_,H=U*U+G*G+B*B;if(G<=0||H>=2.89)continue;let Z=Math.sqrt(H);C+=G/Z*(1.7-Z)}o[T]=1/(1+C*.85)}},step(y){let T=E.hand;if(E.knocks=E.energy=0,g(),T.r>0)for(let _=0;_<i;_++)l[_]&&a[_]>4&&Math.hypot(e[_*3]-T.x,e[_*3+1]-T.y,e[_*3+2]-T.z)<T.r+.6&&E.wake(_);f=[];for(let _=0;_<i;_++)l[_]&&!c[_]&&a[_]<14&&f.push(_);if(E.changed=f,!f.length)return;let b=2,p=y/b;for(let _=0;_<b;_++){_&&g();for(let C of f){let R=C*3;n[R+1]-=150*p;for(let F=0;F<3;F++)t[R+F]=e[R+F],e[R+F]+=n[R+F]*p}v();for(let C=0;C<3;C++)for(let R=0,F=0;R<f.length;R++){let O=f[R],A=O*3,L=r[O];for(;F<m[R];F++){let G=x[F],B=a[G]<14,H=G*3,Z=e[A]-e[H],Q=e[A+1]-e[H+1],ge=e[A+2]-e[H+2],W=Z*Z+Q*Q+ge*ge,te=L+r[G];if(W>=te*te||W<1e-9)continue;let re=Math.sqrt(W),he=te-re,oe=Z/re,ye=Q/re,Ge=ge/re,Ce=B?.5:1,Xe=e[A]-t[A],tt=e[A+1]-t[A+1],He=e[A+2]-t[A+2];B&&(Xe-=e[H]-t[H],tt-=e[H+1]-t[H+1],He-=e[H+2]-t[H+2]);let Lt=Xe*oe+tt*ye+He*Ge;Xe-=Lt*oe,tt-=Lt*ye,He-=Lt*Ge;let vt=Math.sqrt(Xe*Xe+tt*tt+He*He),Vt=vt>1e-6?Math.min(1,.16*he/vt):0;e[A]+=(oe*he-Xe*Vt)*Ce,e[A+1]+=(ye*he-tt*Vt)*Ce,e[A+2]+=(Ge*he-He*Vt)*Ce,B?(e[H]-=(oe*he-Xe*Vt)*.5,e[H+1]-=(ye*he-tt*Vt)*.5,e[H+2]-=(Ge*he-He*Vt)*.5):he>.09&&(a[G]=6),C===0&&he>.05&&E.knocks++}let P=e[A],N=e[A+2],U=(P*P+N*N)/(2*56.25)+L*.93;if(e[A+1]<U){let G=U-e[A+1],B=Math.hypot(P/56.25,1,N/56.25),H=e[A]-t[A],Z=e[A+2]-t[A+2],Q=Math.hypot(H,Z),ge=Q>1e-6?Math.min(1,.75*G/Q):0;e[A]+=-P/56.25/B*G-H*ge,e[A+1]+=G,e[A+2]+=-N/56.25/B*G-Z*ge}if(T.r>0){let G=e[A]-T.x,B=e[A+1]-T.y,H=e[A+2]-T.z,Z=Math.hypot(G,B,H),Q=T.r+L;if(Z<Q&&Z>1e-4){let ge=Math.min(.5,Q-Z)/Z;e[A]+=G*ge,e[A+1]+=Math.abs(B)*ge*.8,e[A+2]+=H*ge}}}for(let C of f){let R=C*3,F=r[C],O=0;for(let N=0;N<3;N++){let U=(e[R+N]-t[R+N])/p*.992;n[R+N]=Math.max(-60,Math.min(60,U)),O+=n[R+N]**2}O=Math.sqrt(O),E.energy+=Math.min(20,O),O<1?(_&&a[C]++,n[R]*=.8,n[R+2]*=.8):a[C]=0;let[A,L]=[n[R],n[R+2]],P=Math.hypot(A,L);if(P>.6){let N=Math.min(.5,P*p*.55/F)/2,U=Math.sin(N),G=Math.cos(N),[B,H]=[L/P*U,-A/P*U],Z=C*4,[Q,ge,W,te]=[s[Z],s[Z+1],s[Z+2],s[Z+3]];s[Z]=G*Q+B*te-H*ge,s[Z+1]=G*ge+H*Q-B*W,s[Z+2]=G*W+H*te+B*ge,s[Z+3]=G*te-B*Q-H*W}}}E.openUp(f)}};return E}var Jr=ts(()=>{});var zc,l1,id,c1,kc,jm=ts(()=>{vn();zc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l1=new vi(-1,1,1,-1,0,1),id=class extends Xt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},c1=new id,kc=class{constructor(e){this._mesh=new It(c1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Hc,Qm=ts(()=>{Hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var e0,t0=ts(()=>{vn();e0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Kr,n0=ts(()=>{vn();jm();Qm();t0();Kr=class i extends zc{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(r,o,{type:Ht,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Mt(r,o,{type:Ht,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Mt(r,o,{type:Ht,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=e0;this.highPassUniforms=Jo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jo.clone(Hc.uniforms),this.blendMaterial=new nt({uniforms:this.copyUniforms,vertexShader:Hc.vertexShader,fragmentShader:Hc.fragmentShader,premultipliedAlpha:!0,blending:Qs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new Br,this._fsQuad=new kc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new nt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Kr.BlurDirectionX=new Pe(1,0);Kr.BlurDirectionY=new Pe(0,1)});var o0={};ug(o0,{GLSL:()=>bn,SUN:()=>Gc,VERTEX:()=>ri,begin:()=>ad,bloom:()=>rd,camera:()=>Ve,canvas:()=>i0,fill:()=>Vn,finish:()=>cd,fit:()=>od,isSmall:()=>_t,layer:()=>Gn,lens:()=>St,look:()=>qc,raw:()=>eo,renderer:()=>pt,soften:()=>ld,stand:()=>Ai,tile:()=>Qr,wash:()=>sa,world:()=>Ft});function Vn(i,e,t=!0){ta.material=i,pt.setRenderTarget(e),t&&pt.clear(),pt.render(ta,s0)}function sa(i){ta.material=i,pt.render(ta,s0)}function od({W:i,H:e,ratio:t}){pt.setPixelRatio(t),pt.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];eo.setSize(n,s),Vc.setSize(n,s),jr.setSize(n,s),Wc.setSize(n,s),ea.value=Math.ceil(sd*s)+1;for(let o of na)o.setSize(Math.ceil(n/ea.value),Math.ceil(s/ea.value));rd.setSize(n,s),Ft.high.value=s,St.shape.value=i/e,Ve.aspect=i/e;let r=Math.tan(34*Math.PI/360);Ve.fov=Math.atan(i<e?r/Math.max(.62,i/e):r)*360/Math.PI,Ve.setViewOffset(i,e,0,e*.08,i,e),St.middle.value.set(.5,.58)}function Ai(i,e,t,n=0,s=0){Ve.up.set(Math.sin(n),Math.cos(n),0).lerp(_1,s),Ve.near=t*.02,Ve.far=t*400,Ve.position.copy(e).addScaledVector(i,t),Ve.lookAt(e),Ve.updateProjectionMatrix(),Ve.updateMatrixWorld()}function ad(i=!0){let e=i?eo:Vc;St.picture.value=e.texture,pt.setRenderTarget(e),pt.clear()}function ld(){St.picture.value=eo.texture,Vn(r0,Vc),St.picture.value=Vc.texture}function Gn(i,e=!0){e&&pt.clearDepth(),pt.render(i,Ve)}function cd(i){St.rush.value>.004?Vn(d1,jr):St.open.value>5e-4?(Vn(f1,Wc),Vn(p1,na[0]),Vn(m1,na[1]),Vn(g1,jr)):Vn(r0,jr),rd.render(pt,null,jr,i,!1),Vn(x1,null)}var i0,pt,_t,Ve,Gc,h1,u1,Qr,Ft,bn,ta,s0,ri,ia,eo,Vc,jr,Wc,na,St,to,sd,ea,d1,f1,r0,p1,m1,g1,rd,qc,x1,_1,Ri=ts(()=>{vn();n0();Jr();i0=document.querySelector("#picture"),pt=new Nc({canvas:i0,powerPreference:"high-performance",antialias:!1});pt.outputColorSpace=Xs;pt.setClearColor(0,1);pt.autoClear=!1;_t=Math.min(innerWidth,innerHeight)<600,Ve=new qt(34,1,.01,100),Gc=new k(-.8,.36,-.48).normalize(),h1=(()=>{let e=Dn(12),t=new Uint8Array(256*256*4);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.52){let h=Float32Array.from({length:l*l},e);for(let d=0;d<256;d++)for(let u=0;u<256;u++){let[f,x]=[u/256*l,d/256*l],[M,g]=[Math.floor(f),Math.floor(x)],[m,v]=[f-M,x-g].map(y=>y*y*(3-2*y)),E=(y,T)=>h[T%l*l+y%l];r[d*256+u]+=c*((E(M,g)*(1-m)+E(M+1,g)*m)*(1-v)+(E(M,g+1)*(1-m)+E(M+1,g+1)*m)*v)}}let[o,a]=[9,-9];for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let n=new ds(t,256,256);return n.wrapS=n.wrapT=Vi,n.magFilter=Nt,n.minFilter=kn,n.generateMipmaps=!0,n.needsUpdate=!0,n})(),u1=new js,Qr=i=>{let e=u1.load(i);return e.wrapS=e.wrapT=Vi,e.colorSpace=si,e.anisotropy=8,{value:e}},Ft={time:{value:0},noise:{value:h1},dunes:Qr("dunes.webp"),ripples:Qr("ripples.webp"),grains:Qr("grains.webp"),sun:{value:Gc},high:{value:800}},bn=`
uniform float time, high;
uniform sampler2D noise, dunes, ripples, grains;
uniform vec3 sun;
float n2(vec2 p){ return texture(noise, p).r; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
const vec3 LIGHT = vec3(1., .885, .70);
`,ta=new It(new Gi(2,2));ta.frustumCulled=!1;s0=new vi(-1,1,1,-1,0,1),ri="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",ia=i=>new Mt(4,4,{type:Ht,...i}),eo=ia({samples:_t?2:4,depthTexture:new ni(4,4,Ln)}),Vc=ia(),jr=ia({depthBuffer:!1}),Wc=ia({depthBuffer:!1}),na=[0,1].map(()=>ia({depthBuffer:!1,minFilter:ut,magFilter:ut}));St={picture:{value:eo.texture},depth:{value:eo.depthTexture},time:Ft.time,near:{value:.1},far:{value:100},sharp:{value:1},open:{value:0},rush:{value:0},middle:{value:new Pe(.5,.58)},shape:{value:1}},to=(i,e,t={})=>new nt({depthTest:!1,depthWrite:!1,blending:Wi,uniforms:i,defines:t,vertexShader:ri,fragmentShader:e}),sd=.034,ea={value:16},d1=to(St,`varying vec2 uv_;
uniform sampler2D picture; uniform float rush, time; uniform vec2 middle;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.);
  vec3 sum = vec3(0.); float all = 0.;
  vec2 v = uv_ - middle;
  for (int i = 0; i < 18; i++) {
    float t = (float(i) + j) / 18.;
    float w = 1. - t * .75;
    vec3 c = texture2D(picture, middle + v * (1. - rush * t)).rgb;
    sum += min(c, vec3(6.)) * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`),f1=to(St,`varying vec2 uv_;
uniform sampler2D picture, depth; uniform float near, far, sharp, open;
void main(){
  float z = texture2D(depth, uv_).r * 2. - 1.;
  float d = 2. * near * far / (far + near - z * (far - near));
  gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(9.)), clamp(abs(1. - sharp / d) * open, 0., ${sd}));
}`),r0=to(St,"varying vec2 uv_; uniform sampler2D picture; void main(){ gl_FragColor = vec4(texture2D(picture, uv_).rgb, 1.); }"),p1=to({from:{value:Wc.texture},block:ea},`uniform sampler2D from; uniform int block;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy) * block, end = min(at + block, textureSize(from, 0));
  float m = 0.;
  for (int y = at.y; y < end.y; y++) for (int x = at.x; x < end.x; x++) m = max(m, texelFetch(from, ivec2(x, y), 0).a);
  gl_FragColor = vec4(m);
}`),m1=to({from:{value:na[0].texture}},`uniform sampler2D from;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy), end = textureSize(from, 0) - 1;
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m = max(m, texelFetch(from, clamp(at + ivec2(x, y), ivec2(0), end), 0).r);
  gl_FragColor = vec4(m);
}`),g1=to({from:{value:Wc.texture},most:{value:na[1].texture},block:ea,shape:St.shape,time:Ft.time},`varying vec2 uv_;
uniform sampler2D from, most; uniform int block; uniform float shape, time;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec4 c = texture2D(from, uv_);
  float reach = texelFetch(most, ivec2(gl_FragCoord.xy) / block, 0).r + .0022;
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.) * 6.283;
  vec3 sum = c.rgb; float all = 1.;
  vec2 way = vec2(cos(j), sin(j));
  const mat2 on = mat2(-.737369, .675490, -.675490, -.737369); // a golden angle further
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)) * ${sd};
    if (r > reach) break;
    vec4 s = texture2D(from, uv_ + way * vec2(r / shape, r));
    // What lies in front spills over, what lies behind does not.
    float w = smoothstep(r - .0022, r + .0022, max(s.a, min(c.a, s.a + .004)));
    sum += s.rgb * w; all += w;
    way = on * way;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`,{TAPS:_t?32:64}),rd=new Kr(new Pe(256,256),.4,.62,.85),qc={picture:{value:jr.texture},time:Ft.time,light:{value:1},shape:St.shape},x1=new nt({depthTest:!1,depthWrite:!1,uniforms:qc,vertexShader:ri,fragmentShader:`varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
  c *= 1. - smoothstep(.12, .8, r) * .6;
  c = film(c * light * 1.1);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02 * (1. - c.g * .6), 1.);
}`});_1=new k(.156,.515,-.843)});function uo(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function ci(i,e=""){if(!Number.isSafeInteger(i)||i<0){let t=e&&`"${e}" `;throw new Error(`${t}expected integer >= 0, got ${i}`)}}function st(i,e,t=""){let n=uo(i),s=i?.length,r=e!==void 0;if(!n||r&&s!==e){let o=t&&`"${t}" `,a=r?` of length ${e}`:"",l=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return i}function Ea(i){if(typeof i!="function"||typeof i.create!="function")throw new Error("Hash must wrapped by utils.createHasher");ci(i.outputLen),ci(i.blockLen)}function ur(i,e=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(e&&i.finished)throw new Error("Hash#digest() has already been called")}function rf(i,e){st(i,void 0,"digestInto() output");let t=e.outputLen;if(i.length<t)throw new Error('"digestInto() output" expected to be of length >='+t)}function Ns(...i){for(let e=0;e<i.length;e++)i[e].fill(0)}function Ta(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Yn(i,e){return i<<32-e|i>>>e}var of=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",dg=Array.from({length:256},(i,e)=>e.toString(16).padStart(2,"0"));function hi(i){if(st(i),of)return i.toHex();let e="";for(let t=0;t<i.length;t++)e+=dg[i[t]];return e}var Di={_0:48,_9:57,A:65,F:70,a:97,f:102};function sf(i){if(i>=Di._0&&i<=Di._9)return i-Di._0;if(i>=Di.A&&i<=Di.F)return i-(Di.A-10);if(i>=Di.a&&i<=Di.f)return i-(Di.a-10)}function Us(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(of)return Uint8Array.fromHex(i);let e=i.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(t);for(let s=0,r=0;s<t;s++,r+=2){let o=sf(i.charCodeAt(r)),a=sf(i.charCodeAt(r+1));if(o===void 0||a===void 0){let l=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+l+'" at index '+r)}n[s]=o*16+a}return n}function tn(...i){let e=0;for(let n=0;n<i.length;n++){let s=i[n];st(s),e+=s.length}let t=new Uint8Array(e);for(let n=0,s=0;n<i.length;n++){let r=i[n];t.set(r,s),s+=r.length}return t}function af(i,e={}){let t=(s,r)=>i(r).update(s).digest(),n=i(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=s=>i(s),Object.assign(t,e),Object.freeze(t)}function Fs(i=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(i))}var lf=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function cf(i,e,t){return i&e^~i&t}function hf(i,e,t){return i&e^i&t^e&t}var Aa=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,s){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(e),this.view=Ta(this.buffer)}update(e){ur(this),st(e);let{view:t,buffer:n,blockLen:s}=this,r=e.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=Ta(e);for(;s<=r-o;o+=s)this.process(l,o);continue}n.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){ur(this),rf(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;t[o++]=128,Ns(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let d=o;d<s;d++)t[d]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Ta(e),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,h=this.get();if(c>h.length)throw new Error("_sha2: outputLen bigger than state");for(let d=0;d<c;d++)a.setUint32(4*d,h[d],r)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:t,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=r,e.length=s,e.pos=a,s%t&&e.buffer.set(n),e}clone(){return this._cloneInto()}},Ni=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var fg=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ns=new Uint32Array(64),uh=class extends Aa{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:n,D:s,E:r,F:o,G:a,H:l}=this;return[e,t,n,s,r,o,a,l]}set(e,t,n,s,r,o,a,l){this.A=e|0,this.B=t|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(e,t){for(let d=0;d<16;d++,t+=4)ns[d]=e.getUint32(t,!1);for(let d=16;d<64;d++){let u=ns[d-15],f=ns[d-2],x=Yn(u,7)^Yn(u,18)^u>>>3,M=Yn(f,17)^Yn(f,19)^f>>>10;ns[d]=M+ns[d-7]+x+ns[d-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:l,G:c,H:h}=this;for(let d=0;d<64;d++){let u=Yn(a,6)^Yn(a,11)^Yn(a,25),f=h+u+cf(a,l,c)+fg[d]+ns[d]|0,M=(Yn(n,2)^Yn(n,13)^Yn(n,22))+hf(n,s,r)|0;h=c,c=l,l=a,a=o+f|0,o=r,r=s,s=n,n=f+M|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,l,c,h)}roundClean(){Ns(ns)}destroy(){this.set(0,0,0,0,0,0,0,0),Ns(this.buffer)}},dh=class extends uh{A=Ni[0]|0;B=Ni[1]|0;C=Ni[2]|0;D=Ni[3]|0;E=Ni[4]|0;F=Ni[5]|0;G=Ni[6]|0;H=Ni[7]|0;constructor(){super(32)}};var is=af(()=>new dh,lf(1));var ph=BigInt(0),fh=BigInt(1);function fo(i,e=""){if(typeof i!="boolean"){let t=e&&`"${e}" `;throw new Error(t+"expected boolean, got type="+typeof i)}return i}function uf(i){if(typeof i=="bigint"){if(!Ra(i))throw new Error("positive bigint expected, got "+i)}else ci(i);return i}function po(i){let e=uf(i).toString(16);return e.length&1?"0"+e:e}function df(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?ph:BigInt("0x"+i)}function ss(i){return df(hi(i))}function mh(i){return df(hi(pg(st(i)).reverse()))}function Ca(i,e){ci(e),i=uf(i);let t=Us(i.toString(16).padStart(e*2,"0"));if(t.length!==e)throw new Error("number too large");return t}function gh(i,e){return Ca(i,e).reverse()}function pg(i){return Uint8Array.from(i)}function ff(i){return Uint8Array.from(i,(e,t)=>{let n=e.charCodeAt(0);if(e.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[t]}" with code ${n} at position ${t}`);return n})}var Ra=i=>typeof i=="bigint"&&ph<=i;function mg(i,e,t){return Ra(i)&&Ra(e)&&Ra(t)&&e<=i&&i<t}function pf(i,e,t,n){if(!mg(e,t,n))throw new Error("expected valid "+i+": "+t+" <= n < "+n+", got "+e)}function xh(i){let e;for(e=0;i>ph;i>>=fh,e+=1);return e}var mo=i=>(fh<<BigInt(i))-fh;function mf(i,e,t){if(ci(i,"hashLen"),ci(e,"qByteLen"),typeof t!="function")throw new Error("hmacFn must be a function");let n=g=>new Uint8Array(g),s=Uint8Array.of(),r=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3,l=n(i),c=n(i),h=0,d=()=>{l.fill(1),c.fill(0),h=0},u=(...g)=>t(c,tn(l,...g)),f=(g=s)=>{c=u(r,g),l=u(),g.length!==0&&(c=u(o,g),l=u())},x=()=>{if(h++>=a)throw new Error("drbg: tried max amount of iterations");let g=0,m=[];for(;g<e;){l=u();let v=l.slice();m.push(v),g+=l.length}return tn(...m)};return(g,m)=>{d(),f(g);let v;for(;!(v=m(x()));)f();return d(),v}}function go(i,e={},t={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let l=i[r];if(a&&l===void 0)return;let c=typeof l;if(c!==o||l===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${c}`)}let s=(r,o)=>Object.entries(r).forEach(([a,l])=>n(a,l,o));s(e,!1),s(t,!0)}function _h(i){let e=new WeakMap;return(t,...n)=>{let s=e.get(t);if(s!==void 0)return s;let r=i(t,...n);return e.set(t,r),r}}var mn=BigInt(0),ln=BigInt(1),Os=BigInt(2),_f=BigInt(3),vf=BigInt(4),yf=BigInt(5),gg=BigInt(7),bf=BigInt(8),xg=BigInt(9),Mf=BigInt(16);function Zn(i,e){let t=i%e;return t>=mn?t:e+t}function Tn(i,e,t){let n=i;for(;e-- >mn;)n*=n,n%=t;return n}function gf(i,e){if(i===mn)throw new Error("invert: expected non-zero number");if(e<=mn)throw new Error("invert: expected positive modulus, got "+e);let t=Zn(i,e),n=e,s=mn,r=ln,o=ln,a=mn;for(;t!==mn;){let c=n/t,h=n%t,d=s-o*c,u=r-a*c;n=t,t=h,s=o,r=a,o=d,a=u}if(n!==ln)throw new Error("invert: does not exist");return Zn(s,e)}function yh(i,e,t){if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function Sf(i,e){let t=(i.ORDER+ln)/vf,n=i.pow(e,t);return yh(i,n,e),n}function _g(i,e){let t=(i.ORDER-yf)/bf,n=i.mul(e,Os),s=i.pow(n,t),r=i.mul(e,s),o=i.mul(i.mul(r,Os),s),a=i.mul(r,i.sub(o,i.ONE));return yh(i,a,e),a}function vg(i){let e=dr(i),t=wf(i),n=t(e,e.neg(e.ONE)),s=t(e,n),r=t(e,e.neg(n)),o=(i+gg)/Mf;return(a,l)=>{let c=a.pow(l,o),h=a.mul(c,n),d=a.mul(c,s),u=a.mul(c,r),f=a.eql(a.sqr(h),l),x=a.eql(a.sqr(d),l);c=a.cmov(c,h,f),h=a.cmov(u,d,x);let M=a.eql(a.sqr(h),l),g=a.cmov(c,h,M);return yh(a,g,l),g}}function wf(i){if(i<_f)throw new Error("sqrt is not defined for small field");let e=i-ln,t=0;for(;e%Os===mn;)e/=Os,t++;let n=Os,s=dr(i);for(;xf(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return Sf;let r=s.pow(n,e),o=(e+ln)/Os;return function(l,c){if(l.is0(c))return c;if(xf(l,c)!==1)throw new Error("Cannot find square root");let h=t,d=l.mul(l.ONE,r),u=l.pow(c,e),f=l.pow(c,o);for(;!l.eql(u,l.ONE);){if(l.is0(u))return l.ZERO;let x=1,M=l.sqr(u);for(;!l.eql(M,l.ONE);)if(x++,M=l.sqr(M),x===h)throw new Error("Cannot find square root");let g=ln<<BigInt(h-x-1),m=l.pow(d,g);h=x,d=l.sqr(m),u=l.mul(u,d),f=l.mul(f,m)}return f}}function yg(i){return i%vf===_f?Sf:i%bf===yf?_g:i%Mf===xg?vg(i):wf(i)}var bg=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function bh(i){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},t=bg.reduce((n,s)=>(n[s]="function",n),e);return go(i,t),i}function Mg(i,e,t){if(t<mn)throw new Error("invalid exponent, negatives unsupported");if(t===mn)return i.ONE;if(t===ln)return e;let n=i.ONE,s=e;for(;t>mn;)t&ln&&(n=i.mul(n,s)),s=i.sqr(s),t>>=ln;return n}function Ia(i,e,t=!1){let n=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,a,l)=>i.is0(a)?o:(n[l]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return e.reduceRight((o,a,l)=>i.is0(a)?o:(n[l]=i.mul(o,n[l]),i.mul(o,a)),r),n}function xf(i,e){let t=(i.ORDER-ln)/Os,n=i.pow(e,t),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function Sg(i,e){e!==void 0&&ci(e);let t=e!==void 0?e:i.toString(2).length,n=Math.ceil(t/8);return{nBitLength:t,nByteLength:n}}var vh=class{ORDER;BITS;BYTES;isLE;ZERO=mn;ONE=ln;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=mn)throw new Error("invalid field: expected ORDER > 0, got "+e);let n;this.isLE=!1,t!=null&&typeof t=="object"&&(typeof t.BITS=="number"&&(n=t.BITS),typeof t.sqrt=="function"&&(this.sqrt=t.sqrt),typeof t.isLE=="boolean"&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes=="boolean"&&(this._mod=t.modFromBytes));let{nBitLength:s,nByteLength:r}=Sg(e,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return Zn(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return mn<=e&&e<this.ORDER}is0(e){return e===mn}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&ln)===ln}neg(e){return Zn(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return Zn(e*e,this.ORDER)}add(e,t){return Zn(e+t,this.ORDER)}sub(e,t){return Zn(e-t,this.ORDER)}mul(e,t){return Zn(e*t,this.ORDER)}pow(e,t){return Mg(this,e,t)}div(e,t){return Zn(e*gf(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return gf(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=yg(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?gh(e,this.BYTES):Ca(e,this.BYTES)}fromBytes(e,t=!1){st(e);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(e.length)||e.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let c=new Uint8Array(s);c.set(e,r?0:c.length-e.length),e=c}if(e.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+e.length);let l=r?mh(e):ss(e);if(a&&(l=Zn(l,o)),!t&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return Ia(this,e)}cmov(e,t,n){return n?t:e}};function dr(i,e={}){return new vh(i,e)}function Ef(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let e=i.toString(2).length;return Math.ceil(e/8)}function Mh(i){let e=Ef(i);return e+Math.ceil(e/2)}function Pa(i,e,t=!1){st(i);let n=i.length,s=Ef(e),r=Mh(e);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=t?mh(i):ss(i),a=Zn(o,e-ln)+ln;return t?gh(a,s):Ca(a,s)}var fr=BigInt(0),Bs=BigInt(1);function xo(i,e){let t=e.negate();return i?t:e}function Th(i,e){let t=Ia(i.Fp,e.map(n=>n.Z));return e.map((n,s)=>i.fromAffine(n.toAffine(t[s])))}function Cf(i,e){if(!Number.isSafeInteger(i)||i<=0||i>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+i)}function Sh(i,e){Cf(i,e);let t=Math.ceil(e/i)+1,n=2**(i-1),s=2**i,r=mo(i),o=BigInt(i);return{windows:t,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Tf(i,e,t){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=t,a=Number(i&s),l=i>>o;a>n&&(a-=r,l+=Bs);let c=e*n,h=c+Math.abs(a)-1,d=a===0,u=a<0,f=e%2!==0;return{nextN:l,offset:h,isZero:d,isNeg:u,isNegF:f,offsetF:c}}var wh=new WeakMap,If=new WeakMap;function Eh(i){return If.get(i)||1}function Af(i){if(i!==fr)throw new Error("invalid wNAF")}var La=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,n=this.ZERO){let s=e;for(;t>fr;)t&Bs&&(n=n.add(s)),s=s.double(),t>>=Bs;return n}precomputeWindow(e,t){let{windows:n,windowSize:s}=Sh(t,this.bits),r=[],o=e,a=o;for(let l=0;l<n;l++){a=o,r.push(a);for(let c=1;c<s;c++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(e,t,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=Sh(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:l,offset:c,isZero:h,isNeg:d,isNegF:u,offsetF:f}=Tf(n,a,o);n=l,h?r=r.add(xo(u,t[f])):s=s.add(xo(d,t[c]))}return Af(n),{p:s,f:r}}wNAFUnsafe(e,t,n,s=this.ZERO){let r=Sh(e,this.bits);for(let o=0;o<r.windows&&n!==fr;o++){let{nextN:a,offset:l,isZero:c,isNeg:h}=Tf(n,o,r);if(n=a,!c){let d=t[l];s=s.add(h?d.negate():d)}}return Af(n),s}getPrecomputes(e,t,n){let s=wh.get(t);return s||(s=this.precomputeWindow(t,e),e!==1&&(typeof n=="function"&&(s=n(s)),wh.set(t,s))),s}cached(e,t,n){let s=Eh(e);return this.wNAF(s,this.getPrecomputes(s,e,n),t)}unsafe(e,t,n,s){let r=Eh(e);return r===1?this._unsafeLadder(e,t,s):this.wNAFUnsafe(r,this.getPrecomputes(r,e,n),t,s)}createCache(e,t){Cf(t,this.bits),If.set(e,t),wh.delete(e)}hasCache(e){return Eh(e)!==1}};function Pf(i,e,t,n){let s=e,r=i.ZERO,o=i.ZERO;for(;t>fr||n>fr;)t&Bs&&(r=r.add(s)),n&Bs&&(o=o.add(s)),s=s.double(),t>>=Bs,n>>=Bs;return{p1:r,p2:o}}function Rf(i,e,t){if(e){if(e.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return bh(e),e}else return dr(i,{isLE:t})}function Lf(i,e,t={},n){if(n===void 0&&(n=i==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${i} CURVE object`);for(let l of["p","n","h"]){let c=e[l];if(!(typeof c=="bigint"&&c>fr))throw new Error(`CURVE.${l} must be positive bigint`)}let s=Rf(e.p,t.Fp,n),r=Rf(e.n,t.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let l of a)if(!s.isValid(e[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:s,Fn:r}}function Da(i,e){return function(n){let s=i(n);return{secretKey:s,publicKey:e(s)}}}var Na=class{oHash;iHash;blockLen;outputLen;finished=!1;destroyed=!1;constructor(e,t){if(Ea(e),st(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,s=new Uint8Array(n);s.set(t.length>n?e.create().update(t).digest():t);for(let r=0;r<s.length;r++)s[r]^=54;this.iHash.update(s),this.oHash=e.create();for(let r=0;r<s.length;r++)s[r]^=106;this.oHash.update(s),Ns(s)}update(e){return ur(this),this.iHash.update(e),this}digestInto(e){ur(this),st(e,this.outputLen,"output"),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:t,iHash:n,finished:s,destroyed:r,blockLen:o,outputLen:a}=this;return e=e,e.finished=s,e.destroyed=r,e.blockLen=o,e.outputLen=a,e.oHash=t._cloneInto(e.oHash),e.iHash=n._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Ah=(i,e,t)=>new Na(i,e).update(t).digest();Ah.create=(i,e)=>new Na(i,e);var Df=(i,e)=>(i+(i>=0?e:-e)/Nf)/e;function wg(i,e,t){let[[n,s],[r,o]]=e,a=Df(o*i,t),l=Df(-s*i,t),c=i-a*n-l*r,h=-a*s-l*o,d=c<Ui,u=h<Ui;d&&(c=-c),u&&(h=-h);let f=mo(Math.ceil(xh(t)/2))+pr;if(c<Ui||c>=f||h<Ui||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:d,k1:c,k2neg:u,k2:h}}function Ch(i){if(!["compact","recovered","der"].includes(i))throw new Error('Signature format must be "compact", "recovered", or "der"');return i}function Rh(i,e){let t={};for(let n of Object.keys(e))t[n]=i[n]===void 0?e[n]:i[n];return fo(t.lowS,"lowS"),fo(t.prehash,"prehash"),t.format!==void 0&&Ch(t.format),t}var Ih=class extends Error{constructor(e=""){super(e)}},rs={Err:Ih,_tlv:{encode:(i,e)=>{let{Err:t}=rs;if(i<0||i>256)throw new t("tlv.encode: wrong tag");if(e.length&1)throw new t("tlv.encode: unpadded data");let n=e.length/2,s=po(n);if(s.length/2&128)throw new t("tlv.encode: long form length too big");let r=n>127?po(s.length/2|128):"";return po(i)+r+s+e},decode(i,e){let{Err:t}=rs,n=0;if(i<0||i>256)throw new t("tlv.encode: wrong tag");if(e.length<2||e[n++]!==i)throw new t("tlv.decode: wrong tlv");let s=e[n++],r=!!(s&128),o=0;if(!r)o=s;else{let l=s&127;if(!l)throw new t("tlv.decode(long): indefinite length not supported");if(l>4)throw new t("tlv.decode(long): byte length is too big");let c=e.subarray(n,n+l);if(c.length!==l)throw new t("tlv.decode: length bytes not complete");if(c[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(let h of c)o=o<<8|h;if(n+=l,o<128)throw new t("tlv.decode(long): not minimal encoding")}let a=e.subarray(n,n+o);if(a.length!==o)throw new t("tlv.decode: wrong value length");return{v:a,l:e.subarray(n+o)}}},_int:{encode(i){let{Err:e}=rs;if(i<Ui)throw new e("integer: negative integers are not allowed");let t=po(i);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(i){let{Err:e}=rs;if(i[0]&128)throw new e("invalid signature integer: negative");if(i[0]===0&&!(i[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return ss(i)}},toSig(i){let{Err:e,_int:t,_tlv:n}=rs,s=st(i,void 0,"signature"),{v:r,l:o}=n.decode(48,s);if(o.length)throw new e("invalid signature: left bytes after parsing");let{v:a,l}=n.decode(2,r),{v:c,l:h}=n.decode(2,l);if(h.length)throw new e("invalid signature: left bytes after parsing");return{r:t.decode(a),s:t.decode(c)}},hexFromSig(i){let{_tlv:e,_int:t}=rs,n=e.encode(2,t.encode(i.r)),s=e.encode(2,t.encode(i.s)),r=n+s;return e.encode(48,r)}},Ui=BigInt(0),pr=BigInt(1),Nf=BigInt(2),Ua=BigInt(3),Eg=BigInt(4);function Uf(i,e={}){let t=Lf("weierstrass",i,e),{Fp:n,Fn:s}=t,r=t.CURVE,{h:o,n:a}=r;go(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:l}=e;if(l&&(!n.is0(r.a)||typeof l.beta!="bigint"||!Array.isArray(l.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let c=Of(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function d(O,A,L){let{x:P,y:N}=A.toAffine(),U=n.toBytes(P);if(fo(L,"isCompressed"),L){h();let G=!n.isOdd(N);return tn(Ff(G),U)}else return tn(Uint8Array.of(4),U,n.toBytes(N))}function u(O){st(O,void 0,"Point");let{publicKey:A,publicKeyUncompressed:L}=c,P=O.length,N=O[0],U=O.subarray(1);if(P===A&&(N===2||N===3)){let G=n.fromBytes(U);if(!n.isValid(G))throw new Error("bad point: is not on curve, wrong x");let B=M(G),H;try{H=n.sqrt(B)}catch(ge){let W=ge instanceof Error?": "+ge.message:"";throw new Error("bad point: is not on curve, sqrt error"+W)}h();let Z=n.isOdd(H);return(N&1)===1!==Z&&(H=n.neg(H)),{x:G,y:H}}else if(P===L&&N===4){let G=n.BYTES,B=n.fromBytes(U.subarray(0,G)),H=n.fromBytes(U.subarray(G,G*2));if(!g(B,H))throw new Error("bad point: is not on curve");return{x:B,y:H}}else throw new Error(`bad point: got length ${P}, expected compressed=${A} or uncompressed=${L}`)}let f=e.toBytes||d,x=e.fromBytes||u;function M(O){let A=n.sqr(O),L=n.mul(A,O);return n.add(n.add(L,n.mul(O,r.a)),r.b)}function g(O,A){let L=n.sqr(A),P=M(O);return n.eql(L,P)}if(!g(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let m=n.mul(n.pow(r.a,Ua),Eg),v=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(m,v)))throw new Error("bad curve params: a or b");function E(O,A,L=!1){if(!n.isValid(A)||L&&n.is0(A))throw new Error(`bad point coordinate ${O}`);return A}function y(O){if(!(O instanceof C))throw new Error("Weierstrass Point expected")}function T(O){if(!l||!l.basises)throw new Error("no endo");return wg(O,l.basises,s.ORDER)}let b=_h((O,A)=>{let{X:L,Y:P,Z:N}=O;if(n.eql(N,n.ONE))return{x:L,y:P};let U=O.is0();A==null&&(A=U?n.ONE:n.inv(N));let G=n.mul(L,A),B=n.mul(P,A),H=n.mul(N,A);if(U)return{x:n.ZERO,y:n.ZERO};if(!n.eql(H,n.ONE))throw new Error("invZ was invalid");return{x:G,y:B}}),p=_h(O=>{if(O.is0()){if(e.allowInfinityPoint&&!n.is0(O.Y))return;throw new Error("bad point: ZERO")}let{x:A,y:L}=O.toAffine();if(!n.isValid(A)||!n.isValid(L))throw new Error("bad point: x or y not field elements");if(!g(A,L))throw new Error("bad point: equation left != right");if(!O.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function _(O,A,L,P,N){return L=new C(n.mul(L.X,O),L.Y,L.Z),A=xo(P,A),L=xo(N,L),A.add(L)}class C{static BASE=new C(r.Gx,r.Gy,n.ONE);static ZERO=new C(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(A,L,P){this.X=E("x",A),this.Y=E("y",L,!0),this.Z=E("z",P),Object.freeze(this)}static CURVE(){return r}static fromAffine(A){let{x:L,y:P}=A||{};if(!A||!n.isValid(L)||!n.isValid(P))throw new Error("invalid affine point");if(A instanceof C)throw new Error("projective point not allowed");return n.is0(L)&&n.is0(P)?C.ZERO:new C(L,P,n.ONE)}static fromBytes(A){let L=C.fromAffine(x(st(A,void 0,"point")));return L.assertValidity(),L}static fromHex(A){return C.fromBytes(Us(A))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(A=8,L=!0){return F.createCache(this,A),L||this.multiply(Ua),this}assertValidity(){p(this)}hasEvenY(){let{y:A}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(A)}equals(A){y(A);let{X:L,Y:P,Z:N}=this,{X:U,Y:G,Z:B}=A,H=n.eql(n.mul(L,B),n.mul(U,N)),Z=n.eql(n.mul(P,B),n.mul(G,N));return H&&Z}negate(){return new C(this.X,n.neg(this.Y),this.Z)}double(){let{a:A,b:L}=r,P=n.mul(L,Ua),{X:N,Y:U,Z:G}=this,B=n.ZERO,H=n.ZERO,Z=n.ZERO,Q=n.mul(N,N),ge=n.mul(U,U),W=n.mul(G,G),te=n.mul(N,U);return te=n.add(te,te),Z=n.mul(N,G),Z=n.add(Z,Z),B=n.mul(A,Z),H=n.mul(P,W),H=n.add(B,H),B=n.sub(ge,H),H=n.add(ge,H),H=n.mul(B,H),B=n.mul(te,B),Z=n.mul(P,Z),W=n.mul(A,W),te=n.sub(Q,W),te=n.mul(A,te),te=n.add(te,Z),Z=n.add(Q,Q),Q=n.add(Z,Q),Q=n.add(Q,W),Q=n.mul(Q,te),H=n.add(H,Q),W=n.mul(U,G),W=n.add(W,W),Q=n.mul(W,te),B=n.sub(B,Q),Z=n.mul(W,ge),Z=n.add(Z,Z),Z=n.add(Z,Z),new C(B,H,Z)}add(A){y(A);let{X:L,Y:P,Z:N}=this,{X:U,Y:G,Z:B}=A,H=n.ZERO,Z=n.ZERO,Q=n.ZERO,ge=r.a,W=n.mul(r.b,Ua),te=n.mul(L,U),re=n.mul(P,G),he=n.mul(N,B),oe=n.add(L,P),ye=n.add(U,G);oe=n.mul(oe,ye),ye=n.add(te,re),oe=n.sub(oe,ye),ye=n.add(L,N);let Ge=n.add(U,B);return ye=n.mul(ye,Ge),Ge=n.add(te,he),ye=n.sub(ye,Ge),Ge=n.add(P,N),H=n.add(G,B),Ge=n.mul(Ge,H),H=n.add(re,he),Ge=n.sub(Ge,H),Q=n.mul(ge,ye),H=n.mul(W,he),Q=n.add(H,Q),H=n.sub(re,Q),Q=n.add(re,Q),Z=n.mul(H,Q),re=n.add(te,te),re=n.add(re,te),he=n.mul(ge,he),ye=n.mul(W,ye),re=n.add(re,he),he=n.sub(te,he),he=n.mul(ge,he),ye=n.add(ye,he),te=n.mul(re,ye),Z=n.add(Z,te),te=n.mul(Ge,ye),H=n.mul(oe,H),H=n.sub(H,te),te=n.mul(oe,re),Q=n.mul(Ge,Q),Q=n.add(Q,te),new C(H,Z,Q)}subtract(A){return this.add(A.negate())}is0(){return this.equals(C.ZERO)}multiply(A){let{endo:L}=e;if(!s.isValidNot0(A))throw new Error("invalid scalar: out of range");let P,N,U=G=>F.cached(this,G,B=>Th(C,B));if(L){let{k1neg:G,k1:B,k2neg:H,k2:Z}=T(A),{p:Q,f:ge}=U(B),{p:W,f:te}=U(Z);N=ge.add(te),P=_(L.beta,Q,W,G,H)}else{let{p:G,f:B}=U(A);P=G,N=B}return Th(C,[P,N])[0]}multiplyUnsafe(A){let{endo:L}=e,P=this;if(!s.isValid(A))throw new Error("invalid scalar: out of range");if(A===Ui||P.is0())return C.ZERO;if(A===pr)return P;if(F.hasCache(this))return this.multiply(A);if(L){let{k1neg:N,k1:U,k2neg:G,k2:B}=T(A),{p1:H,p2:Z}=Pf(C,P,U,B);return _(L.beta,H,Z,N,G)}else return F.unsafe(P,A)}toAffine(A){return b(this,A)}isTorsionFree(){let{isTorsionFree:A}=e;return o===pr?!0:A?A(C,this):F.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:A}=e;return o===pr?this:A?A(C,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(A=!0){return fo(A,"isCompressed"),this.assertValidity(),f(C,this,A)}toHex(A=!0){return hi(this.toBytes(A))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let R=s.BITS,F=new La(C,e.endo?Math.ceil(R/2):R);return C.BASE.precompute(8),C}function Ff(i){return Uint8Array.of(i?2:3)}function Of(i,e){return{secretKey:e.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function Tg(i,e={}){let{Fn:t}=i,n=e.randomBytes||Fs,s=Object.assign(Of(i.Fp,t),{seed:Mh(t.ORDER)});function r(f){try{let x=t.fromBytes(f);return t.isValidNot0(x)}catch{return!1}}function o(f,x){let{publicKey:M,publicKeyUncompressed:g}=s;try{let m=f.length;return x===!0&&m!==M||x===!1&&m!==g?!1:!!i.fromBytes(f)}catch{return!1}}function a(f=n(s.seed)){return Pa(st(f,s.seed,"seed"),t.ORDER)}function l(f,x=!0){return i.BASE.multiply(t.fromBytes(f)).toBytes(x)}function c(f){let{secretKey:x,publicKey:M,publicKeyUncompressed:g}=s;if(!uo(f)||"_lengths"in t&&t._lengths||x===M)return;let m=st(f,void 0,"key").length;return m===M||m===g}function h(f,x,M=!0){if(c(f)===!0)throw new Error("first arg must be private key");if(c(x)===!1)throw new Error("second arg must be public key");let g=t.fromBytes(f);return i.fromBytes(x).multiply(g).toBytes(M)}let d={isValidSecretKey:r,isValidPublicKey:o,randomSecretKey:a},u=Da(a,l);return Object.freeze({getPublicKey:l,getSharedSecret:h,keygen:u,Point:i,utils:d,lengths:s})}function Bf(i,e,t={}){Ea(e),go(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"}),t=Object.assign({},t);let n=t.randomBytes||Fs,s=t.hmac||((L,P)=>Ah(e,L,P)),{Fp:r,Fn:o}=i,{ORDER:a,BITS:l}=o,{keygen:c,getPublicKey:h,getSharedSecret:d,utils:u,lengths:f}=Tg(i,t),x={prehash:!0,lowS:typeof t.lowS=="boolean"?t.lowS:!0,format:"compact",extraEntropy:!1},M=a*Nf<r.ORDER;function g(L){let P=a>>pr;return L>P}function m(L,P){if(!o.isValidNot0(P))throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);return P}function v(){if(M)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function E(L,P){Ch(P);let N=f.signature,U=P==="compact"?N:P==="recovered"?N+1:void 0;return st(L,U)}class y{r;s;recovery;constructor(P,N,U){if(this.r=m("r",P),this.s=m("s",N),U!=null){if(v(),![0,1,2,3].includes(U))throw new Error("invalid recovery id");this.recovery=U}Object.freeze(this)}static fromBytes(P,N=x.format){E(P,N);let U;if(N==="der"){let{r:Z,s:Q}=rs.toSig(st(P));return new y(Z,Q)}N==="recovered"&&(U=P[0],N="compact",P=P.subarray(1));let G=f.signature/2,B=P.subarray(0,G),H=P.subarray(G,G*2);return new y(o.fromBytes(B),o.fromBytes(H),U)}static fromHex(P,N){return this.fromBytes(Us(P),N)}assertRecovery(){let{recovery:P}=this;if(P==null)throw new Error("invalid recovery id: must be present");return P}addRecoveryBit(P){return new y(this.r,this.s,P)}recoverPublicKey(P){let{r:N,s:U}=this,G=this.assertRecovery(),B=G===2||G===3?N+a:N;if(!r.isValid(B))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let H=r.toBytes(B),Z=i.fromBytes(tn(Ff((G&1)===0),H)),Q=o.inv(B),ge=b(st(P,void 0,"msgHash")),W=o.create(-ge*Q),te=o.create(U*Q),re=i.BASE.multiplyUnsafe(W).add(Z.multiplyUnsafe(te));if(re.is0())throw new Error("invalid recovery: point at infinify");return re.assertValidity(),re}hasHighS(){return g(this.s)}toBytes(P=x.format){if(Ch(P),P==="der")return Us(rs.hexFromSig(this));let{r:N,s:U}=this,G=o.toBytes(N),B=o.toBytes(U);return P==="recovered"?(v(),tn(Uint8Array.of(this.assertRecovery()),G,B)):tn(G,B)}toHex(P){return hi(this.toBytes(P))}}let T=t.bits2int||function(P){if(P.length>8192)throw new Error("input is too large");let N=ss(P),U=P.length*8-l;return U>0?N>>BigInt(U):N},b=t.bits2int_modN||function(P){return o.create(T(P))},p=mo(l);function _(L){return pf("num < 2^"+l,L,Ui,p),o.toBytes(L)}function C(L,P){return st(L,void 0,"message"),P?st(e(L),void 0,"prehashed message"):L}function R(L,P,N){let{lowS:U,prehash:G,extraEntropy:B}=Rh(N,x);L=C(L,G);let H=b(L),Z=o.fromBytes(P);if(!o.isValidNot0(Z))throw new Error("invalid private key");let Q=[_(Z),_(H)];if(B!=null&&B!==!1){let re=B===!0?n(f.secretKey):B;Q.push(st(re,void 0,"extraEntropy"))}let ge=tn(...Q),W=H;function te(re){let he=T(re);if(!o.isValidNot0(he))return;let oe=o.inv(he),ye=i.BASE.multiply(he).toAffine(),Ge=o.create(ye.x);if(Ge===Ui)return;let Ce=o.create(oe*o.create(W+Ge*Z));if(Ce===Ui)return;let Xe=(ye.x===Ge?0:2)|Number(ye.y&pr),tt=Ce;return U&&g(Ce)&&(tt=o.neg(Ce),Xe^=1),new y(Ge,tt,M?void 0:Xe)}return{seed:ge,k2sig:te}}function F(L,P,N={}){let{seed:U,k2sig:G}=R(L,P,N);return mf(e.outputLen,o.BYTES,s)(U,G).toBytes(N.format)}function O(L,P,N,U={}){let{lowS:G,prehash:B,format:H}=Rh(U,x);if(N=st(N,void 0,"publicKey"),P=C(P,B),!uo(L)){let Z=L instanceof y?", use sig.toBytes()":"";throw new Error("verify expects Uint8Array signature"+Z)}E(L,H);try{let Z=y.fromBytes(L,H),Q=i.fromBytes(N);if(G&&Z.hasHighS())return!1;let{r:ge,s:W}=Z,te=b(P),re=o.inv(W),he=o.create(te*re),oe=o.create(ge*re),ye=i.BASE.multiplyUnsafe(he).add(Q.multiplyUnsafe(oe));return ye.is0()?!1:o.create(ye.x)===ge}catch{return!1}}function A(L,P,N={}){let{prehash:U}=Rh(N,x);return P=C(P,U),y.fromBytes(L,"recovered").recoverPublicKey(P).toBytes()}return Object.freeze({keygen:c,getPublicKey:h,getSharedSecret:d,utils:u,lengths:f,Point:i,sign:F,verify:O,recoverPublicKey:A,Signature:y,hash:e})}var Ba={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Ag={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Rg=BigInt(0),Ph=BigInt(2);function Cg(i){let e=Ba.p,t=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),l=BigInt(88),c=i*i*i%e,h=c*c*i%e,d=Tn(h,t,e)*h%e,u=Tn(d,t,e)*h%e,f=Tn(u,Ph,e)*c%e,x=Tn(f,s,e)*f%e,M=Tn(x,r,e)*x%e,g=Tn(M,a,e)*M%e,m=Tn(g,l,e)*g%e,v=Tn(m,a,e)*M%e,E=Tn(v,t,e)*h%e,y=Tn(E,o,e)*x%e,T=Tn(y,n,e)*c%e,b=Tn(T,Ph,e);if(!Fa.eql(Fa.sqr(b),i))throw new Error("Cannot find square root");return b}var Fa=dr(Ba.p,{sqrt:Cg}),zs=Uf(Ba,{Fp:Fa,endo:Ag}),Hf=Bf(zs,is),zf={};function Oa(i,...e){let t=zf[i];if(t===void 0){let n=is(ff(i));t=tn(n,n),zf[i]=t}return is(tn(t,...e))}var Dh=i=>i.toBytes(!0).slice(1),Nh=i=>i%Ph===Rg;function Lh(i){let{Fn:e,BASE:t}=zs,n=e.fromBytes(i),s=t.multiply(n);return{scalar:Nh(s.y)?n:e.neg(n),bytes:Dh(s)}}function Vf(i){let e=Fa;if(!e.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let t=e.create(i*i),n=e.create(t*i+BigInt(7)),s=e.sqrt(n);Nh(s)||(s=e.neg(s));let r=zs.fromAffine({x:i,y:s});return r.assertValidity(),r}var _o=ss;function Gf(...i){return zs.Fn.create(_o(Oa("BIP0340/challenge",...i)))}function kf(i){return Lh(i).bytes}function Ig(i,e,t=Fs(32)){let{Fn:n}=zs,s=st(i,void 0,"message"),{bytes:r,scalar:o}=Lh(e),a=st(t,32,"auxRand"),l=n.toBytes(o^_o(Oa("BIP0340/aux",a))),c=Oa("BIP0340/nonce",l,r,s),{bytes:h,scalar:d}=Lh(c),u=Gf(h,r,s),f=new Uint8Array(64);if(f.set(h,0),f.set(n.toBytes(n.create(d+u*o)),32),!Wf(f,s,r))throw new Error("sign: Invalid signature produced");return f}function Wf(i,e,t){let{Fp:n,Fn:s,BASE:r}=zs,o=st(i,64,"signature"),a=st(e,void 0,"message"),l=st(t,32,"publicKey");try{let c=Vf(_o(l)),h=_o(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let d=_o(o.subarray(32,64));if(!s.isValidNot0(d))return!1;let u=Gf(s.toBytes(h),Dh(c),a),f=r.multiplyUnsafe(d).add(c.multiplyUnsafe(s.neg(u))),{x,y:M}=f.toAffine();return!(f.is0()||!Nh(M)||x!==h)}catch{return!1}}var qf=(()=>{let t=(n=Fs(48))=>Pa(n,Ba.n);return{keygen:Da(t,kf),getPublicKey:kf,sign:Ig,verify:Wf,Point:zs,utils:{randomSecretKey:t,taggedHash:Oa,lift_x:Vf,pointToBytes:Dh},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();vn();var Ut=matchMedia("(prefers-reduced-motion: reduce)").matches,rn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Hn=(i,e,t)=>i+(e-i)*t,$e=i=>(i=rn(i))*i*(3-2*i),yn=i=>(i=rn(i))*i*i*(i*(i*6-15)+10),Oc=i=>1-(1-rn(i))**3;var vs=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),td=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function a1(){td>=3||(location.replace(`#gently-${td+1}`),location.reload())}function zm({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**td),o=[],a=!1,l,c=[],h=0,d,u={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){u.idle=0},during(m,v=()=>{}){return new Promise(E=>o.push({t:0,seconds:m,fn:v,done:E}))},wait:m=>u.during(m),until(m,v=1/0){return new Promise(E=>o.push({t:0,seconds:v,test:m,done:E}))},async run(m,v=1/30){for(let E=0;E<m;E+=v){x(v);for(let y=0;y<4;y++)await null}e(v)},sharpen(m=2){a=!0,r=m,f()},start(){f(),addEventListener("resize",f),addEventListener("webglcontextlost",a1,{capture:!0});for(let m of["pointerdown","pointermove","keydown","wheel"])addEventListener(m,v=>(m!=="pointermove"||v.buttons||v.pointerType==="mouse")&&u.touched(),{capture:!0,passive:!0});requestAnimationFrame(g)}};function f(){u.W=innerWidth,u.H=innerHeight,u.isTall=innerWidth<innerHeight*.95,u.ratio=r,t({W:u.W,H:u.H,ratio:r})}function x(m){u.time+=m,u.idle+=m;let v=o;o=[];for(let E of v){if(E.t+=m,E.test){let y=!!E.test();y||E.t>=E.seconds?E.done(y):o.push(E);continue}E.fn(E.seconds>0?rn(E.t/E.seconds):1,E.t),E.t>=E.seconds?E.done():o.push(E)}i(m,u.time)}function M(m){if(a||m>.4||(h+=m,c.push(m)<30&&(c.length<9||h<.8)))return;let v=c.sort((E,y)=>E-y)[c.length>>1];c=[],h=0,d&&v>d.usual*.9?(d.isAgain||r<=s?(r=d.ratio,a=!0):(d.isAgain=!0,r=Math.max(s,r*.65)),f()):v>.026&&r>s?(d={ratio:r,usual:v},r=Math.max(s,r*rn(Math.sqrt(.018/v),.5,.85)),f()):d=void 0}function g(m){let v=l===void 0?0:(m-l)/1e3;l=m,v>0&&M(v),x(Math.min(.05,v)),e(Math.min(.05,v)),requestAnimationFrame(g)}return u}var $r=Object.assign(document.createElement("div"),{id:"together-night"}),Bc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append($r,Bc);var Ti=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),nd=document.querySelector("#together-wait");function km(){let i=nd;nd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Yi={...Ti(),light:0,turn:0};function Zi(i){Yi={...Yi,...i},Bc.style.transform=`translate(${Yi.x}px, ${Yi.y}px) rotate(${Yi.turn}rad) scale(${Math.max(1e-4,Yi.size/86)})`,Bc.style.opacity=Yi.light,Bc.style.visibility=Yi.light>.003?"visible":"hidden",nd&&Yi.light>.97&&km()}Zi({});var Hm=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Hn(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Hn(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function Vm(i,{to:e=Ti,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>Zi({...Ti(),light:a,turn:0,size:Ti().size*Hn(.86,1,yn(a))})),await i.during(t,a=>Zi({...Ti(),light:1,size:Ti().size*(1+Math.sin(a*Math.PI)*(Ut?0:.05))})),await i.during(Ut?.9:n,a=>{let l=yn(a);Zi({...Hm(Ti(),o(),Ut?a<.5?0:1:l,s),light:Ut?Math.abs(a*2-1):1,turn:Ut?0:l*Math.PI*.5}),$r.style.opacity=1-yn(rn((a-.25)/.75))}),$r.style.opacity=0,r||await i.during(.5,a=>Zi({...o(),light:1-a}))}async function Gm(i,{from:e=Ti,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>Zi({...s,light:yn(r),turn:0})),await i.during(Ut?1:t,r=>{let o=yn(r);Zi({...Hm(s,Ti(),Ut?r<.5?0:1:o,n),light:Ut?Math.abs(r*2-1):1,turn:Ut?0:o*Math.PI*.5}),$r.style.opacity=yn(rn(r/.8))}),Zi({...Ti(),light:1,turn:0}),$r.style.opacity=1}function Wm(){km(),$r.style.opacity=0,Zi({light:0})}var qm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},rr=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function Xm(i,e,t,n=()=>{}){let s=rr("p","together-line");s.setAttribute("aria-live","polite");let r=rr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...qm.en,...t.en},l,c=0,h=!0,d=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))};r.onclick=()=>{e.wake(),h=e.toggle(),d()};function u(x){let[M]=x.map(g=>g.slice(0,2).toLowerCase()).filter(g=>t[g]);o=M??"en",a={...qm[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](f.fill):a[l]),d(),n(o,a)}let f={fill:{},get language(){return o},of:x=>a[x],async say(x,{seconds:M,at:g="low",fill:m={}}={}){let v=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),v!==c))return;if(!(x in a))throw new Error(`No line is called ${x}`);l=x,f.fill=m;let E=typeof a[x]=="function"?a[x](m):a[x];s.dataset.at=g,s.textContent=E,s.classList.add("shown");let y=M??Math.max(3.2,1.6+E.length*.062);y!==1/0&&(await i.wait(y),v===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:x,again:M=()=>location.reload()}={}){f.hush(),e.rest?.(),await Gm(i,{from:x});let g=rr("div","together-end"),m=rr("button","together-ask",{type:"button",textContent:a.truth}),v=rr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),E=rr("dialog","together-truth"),y=rr("button","together-back",{type:"button",textContent:a.back}),T=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});E.append(T,...a.truth_.map(p=>Object.assign(document.createElement("p"),{textContent:p})),y),E.setAttribute("aria-label",a.truth),g.append(m,v),document.body.append(g,E),requestAnimationFrame(()=>g.classList.add("shown"));let b=!0;m.onclick=()=>{b=!1,E.showModal(),T.focus({preventScroll:!0}),E.scrollTop=0},y.onclick=()=>E.close(),E.oncancel=p=>p.stopPropagation(),E.addEventListener("keydown",p=>p.key==="Escape"&&(p.preventDefault(),E.close())),E.onclose=()=>b=!0,v.onclick=M,await i.wait(6.5),await i.until(()=>b),f.isOver=!0,globalThis.ascent?.finished().catch(p=>console.warn(p.message)),v.hidden=!1}};for(let x of Object.values(t))x.truth_??=x.truth,delete x.truth;return globalThis.ascent?ascent.onLanguages(u):u(navigator.languages),f}vn();vn();vn();var $m=new Float64Array(1),Ym=new Int32Array($m.buffer);function Jm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,h=new Float64Array(r*s),d=0;for(let b of n){let p=b.itemSize;for(let _=0;_<r;_++)for(let C=0;C<p;C++){let R=Math.trunc(b.getComponent(_,C)*l+c)+0;h[_*s+d+C]=R===R?R:.5}d+=p}let u=1;for(;u<r*2;)u<<=1;let f=u-1,x=new Uint32Array(u).fill(4294967295),M=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),m=new Uint32Array(o),v=0;for(let b=0;b<o;b++){let p=t?t.getX(b):b,_=M[p];if(_===4294967295){let C=p*s,R=-2128831035;for(let O=0;O<s;O++)$m[0]=h[C+O],R^=Ym[0]^Ym[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let F=R&f;for(;;){let O=x[F];if(O===4294967295){g[v]=p,_=v++,x[F]=p;break}let A=O*s,L=!0;for(let P=0;P<s;P++)if(h[A+P]!==h[C+P]){L=!1;break}if(L){_=M[O];break}F=F+1&f}M[p]=_}m[b]=_}let E=g.subarray(0,v),y=new Map,T=i.clone();for(let b in i.attributes)T.setAttribute(b,Zm(i.attributes[b],E,y));for(let b in i.morphAttributes)T.morphAttributes[b]=i.morphAttributes[b].map(p=>Zm(p,E,y));return T.setIndex(v>65535?new Zs(m.buffer,1):new Ys(m,1)),T}function Zm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}Jr();Ri();var l0=16,ud=[3,8,21].map(i=>{let e=Dn(i),t=Array.from({length:l0},()=>new ot(...new k(e()-.5,e()-.5,e()-.5).normalize().toArray(),.62+e()*.25)),n=new Map;return{cuts:t,shape:r=>{if(n.has(r))return n.get(r);let o=new Do(1,r);o.deleteAttribute("normal"),o.deleteAttribute("uv");let{index:a,attributes:{position:l}}=Jm(o,1e-5),c=new k;for(let h=0;h<l.count;h++){c.fromBufferAttribute(l,h);let d=1;for(let u of t){let f=c.x*u.x+c.y*u.y+c.z*u.z;f>0&&(d=Math.min(d,u.w/f))}c.multiplyScalar(d*1.12),l.setXYZ(h,c.x,c.y,c.z)}return n.set(r,{index:a,places:l}),n.get(r)}}}),c0="vec3 spin(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }",dd=`
attribute vec3 at; attribute vec4 turn; attribute vec4 about; attribute float glow;
uniform float thin;
varying vec3 place, stone, eyed; varying vec4 mine, turned; varying float lit;
${c0}
void main(){
  // about: size, seed, how open to the sky, how flat
  vec3 form = vec3(1., mix(1., .72, about.w), mix(1.12, .92, about.w));
  // On the last beach the painted grains take over from these, the farthest first.
  float left_ = 1. - smoothstep(0., .25, thin * 1.3 - fract(about.y * 7.3 + about.w * 3.1));
  vec3 own = position * form * about.x * (thin > 0. ? left_ : 1.);
  vec3 p = at + spin(turn, own);
  place = p; stone = position; mine = about; lit = glow; turned = turn;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  eyed = v.xyz;
  gl_Position = projectionMatrix * v;
}`,mt={...Ft,shadow:{value:null},shadowFrom:{value:new rt},hasShadow:{value:0},thin:{value:0},key:{value:1},fill_:{value:1},flame:{value:new ot(0,0,0,0)},within:{value:0},deep:{value:null},eye:{value:new k}},fd=`
uniform sampler2D shadow; uniform mat4 shadowFrom; uniform float hasShadow;
float shaded(vec3 p, float soft){
  if (hasShadow < .5) return 1.;
  vec4 s = shadowFrom * vec4(p, 1.); vec3 q = s.xyz * .5 + .5;
  if (q.z > 1. || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.;
  float a = hash(gl_FragCoord.xy) * 6.283, sum = 0.;
  for (int i = 0; i < 6; i++) {
    float r = sqrt((float(i) + .5) / 6.) * soft; float t = a + float(i) * 2.4;
    float d = texture(shadow, q.xy + vec2(cos(t), sin(t)) * r).r;
    sum += smoothstep(.0, .008, q.z - d - .003);
  }
  return 1. - sum / 6.;
}`,h0=`
${bn}
${fd}
uniform float key, fill_, within; uniform vec4 flame; uniform vec3 eye; uniform sampler2D deep;
varying vec3 place, stone, eyed; varying vec4 mine, turned; varying float lit;
${c0}
uniform vec4 cuts[CUTS];
// A dark room with one low, hard lamp and a long, dim window behind.
vec3 room(vec3 d){
  float a = max(dot(d, sun), 0.);
  vec3 c = LIGHT * (pow(a, 90.) * 16. + pow(a, 9.) * 1.1);
  c += vec3(.42, .55, .85) * smoothstep(.55, .95, d.x) * .10;
  c += vec3(.10, .11, .14) * (.3 + .7 * max(d.y, 0.)) * .5;
  return c;
}
void main(){
  vec3 v = normalize(eye - place);
  // On which of its planes is this place? Asked for every pixel, so the edges are sharp however close one comes.
  vec3 round_ = normalize(stone); float most = 0., second = 0.; vec3 flat_ = round_, other = round_;
  for (int i = 0; i < CUTS; i++) { float k = dot(round_, cuts[i].xyz) / cuts[i].w; if (k > most) { second = most; other = flat_; most = k; flat_ = cuts[i].xyz; } else if (k > second) { second = k; other = cuts[i].xyz; } }
  if (most < 1.) { second = most; other = flat_; most = 1.; flat_ = round_; }
  flat_ = normalize(mix(flat_, flat_ + other, .5 * smoothstep(.035, 0., most - second)));
  vec3 face = spin(turned, flat_);
  if (dot(face, v) < 0.) face = normalize(face - 1.05 * v * dot(face, v));
  float seed = mine.y;
  // Worn a little: not every place on a plane looks the same way.
  vec2 rub = vec2(n2(stone.xy * .31 + seed * 7.), n2(stone.yz * .33 + seed * 3.)) - .5;
  vec3 n = normalize(face + (vec3(rub, rub.x - rub.y)) * .34);
  float facing = max(dot(n, v), 0.);
  float fresnel = .045 + .955 * pow(1. - facing, 5.);
  float s = shaded(place + face * .12, .006) ;
  float open = mine.z;
  // Clear, honey, amber, milk and a few dark ones.
  vec3 tint = vec3(1., .93, .80); float milk = .16;
  if (seed > .46) { tint = vec3(1., .80, .50); milk = .22; }
  if (seed > .70) { tint = vec3(.98, .62, .28); milk = .2; }
  if (seed > .82) { tint = vec3(1., .96, .90); milk = .7; }
  if (seed > .95) { tint = vec3(.42, .20, .15); milk = .25; }
  float direct = max(dot(n, sun), 0.) * s;
  float through = pow(max(dot(-v, sun) * .5 + .5, 0.), 3.) * (.25 + .75 * s);
  vec3 c = tint * LIGHT * key * (direct * (.22 + milk * 1.2) + through * .42 * open);
  c += tint * vec3(.10, .115, .15) * fill_ * .22 * open * (.5 + .5 * n.y);
  // In, bent, against the back of the stone, out again.
  vec3 in_ = refract(-v, n, .66);
  vec3 back = normalize(-stone + (vec3(hash(seed * 91.), hash(seed * 47.), hash(seed * 13.)) - .5) * 1.3);
  vec3 out_ = refract(in_, back, 1.5);
  if (dot(out_, out_) < .01) out_ = reflect(in_, back);
  float sees = .25 + .75 * s;
  c += room(out_) * tint * tint * key * sees * (1. - fresnel) * (1. - milk) * (.35 + .65 * open);
  c += room(reflect(-v, n)) * fresnel * key * sees * (.3 + .7 * open);
  // Another grain that shines, close by.
  if (flame.w > .001) {
    vec3 to = flame.xyz - place; float d = dot(to, to);
    vec3 l = to / sqrt(d + .01);
    c += vec3(1., .54, .22) * flame.w * (max(dot(n, l), 0.) * .9 + .22 + pow(max(dot(-v, l) * .5 + .5, 0.), 4.) * .6) * tint / (1.0 + d * .55) * (.4 + .6 * open);
  }
  if (within > .001) {
    vec3 at_ = in_ * (1.4 + .4 * facing);
    vec2 uv = vec2(hash(seed * 311.), hash(seed * 173.)) + (stone.xy + at_.xy * .8) * .085;
    vec3 stars = texture(deep, uv).rgb * 1.5 + texture(deep, uv * 1.9 + at_.yz * .09 + .37).rgb * 1.1;
    vec3 hue = mix(vec3(1.35, .80, .42), vec3(.36, .66, 1.55), step(.42, hash(seed * 77.))); hue = mix(hue, vec3(1.05, .42, 1.35), step(.86, hash(seed * 29.)));
    float bright = .16 + 4.2 * pow(hash(seed * 53.), 6.);
    vec3 u = stars * hue * bright * (.35 + .9 * facing) * (.3 + .7 * open);
    u += hue * .022 * open * bright + room(reflect(-v, n)) * fresnel * key * .8 * sees + LIGHT * direct * .055 * key;
    c = mix(c, u * key, within);
  }
  if (lit > .001) {
    float core = pow(facing, 1.6);
    vec3 inner = vec3(1., .50, .15) * (.55 + 1.3 * core) + vec3(1., .78, .46) * pow(max(dot(normalize(in_), normalize(-stone)), 0.), 7.) * 4.2 + room(out_) * vec3(.9, .5, .2) * .5;
    c = c * (1. - lit * .5) + inner * lit * max(key, .85) * 1.25 * (.9 + .1 * sin(time * 2.1 + seed * 9.));
  }
  gl_FragColor = vec4(c, 1.);
}`,u0={CUTS:l0},v1=ud.map(({cuts:i})=>new nt({defines:u0,uniforms:{...mt,cuts:{value:i}},vertexShader:dd,fragmentShader:h0})),Xc=12,Yc=64,y1=[3.5,14,45,1/0];function io(i,{finest:e=_t?2:3,isOne:t=!1,isShading:n=!1}={}){let s=new Float32Array(i*3),r=new Float32Array(i*4),o=new Float32Array(i*4),a=new Float32Array(i),l=Dn(i);for(let b=0;b<i;b++)o.set([.5,l(),1,l()],b*4),r[b*4+3]=1;let c=t?[e]:Array.from({length:e+1},(b,p)=>p),h=b=>{let p=new ei,_=b.map(C=>ud.map(({shape:R},F)=>{let{index:O,places:A}=R(C),L=new gs;L.setIndex(O),L.setAttribute("position",A);let P=new Oo(new Float32Array((Math.floor(i*(F+1)/3)-Math.floor(i*F/3))*Xc),Xc);P.setUsage(Ou);for(let[U,G,B]of[["at",3,0],["turn",4,3],["about",4,7],["glow",1,11]])L.setAttribute(U,new Fr(P,G,B));L.instanceCount=0;let N=new It(L,v1[F]);return N.frustumCulled=!1,p.add(N),{geometry:L,data:P,count:0}}));return{group:p,parts:_}},d=h(c),[u,f]=[Math.floor(i/3),Math.floor(i*2/3)],x=(b,p)=>{let _=b.count++*Xc,C=b.data.array;C[_]=s[p*3],C[_+1]=s[p*3+1],C[_+2]=s[p*3+2];let R=p*4;C[_+3]=r[R],C[_+4]=r[R+1],C[_+5]=r[R+2],C[_+6]=r[R+3],C[_+7]=o[R],C[_+8]=o[R+1],C[_+9]=o[R+2],C[_+10]=o[R+3],C[_+11]=a[p]},M=b=>{for(let p of b.flat())p.geometry.instanceCount=p.count,p.count&&(p.data.clearUpdateRanges(),p.data.addUpdateRange(0,p.count*Xc),p.data.needsUpdate=!0)},g=b=>{for(let p of b.flat())p.count=0},m=new Int32Array(i),v=new Uint8Array(i),E=new Float32Array(i),y=new Int32Array(Yc),T=n?h([1]):void 0;return{group:d.group,at:s,turn:r,about:o,glow:a,count:i,sort(b,p){let _=b.matrixWorldInverse.elements,C=b.projectionMatrix.elements,[R,F]=[Math.hypot(C[0],1),Math.hypot(C[5],1)],[O,A]=[1/0,0];for(let P=0;P<i;P++){let N=s[P*3],U=s[P*3+1],G=s[P*3+2],B=o[P*4]*1.3;if(E[P]=-1,U<-900||B<=0)continue;let H=-(_[2]*N+_[6]*U+_[10]*G+_[14]);if(H<b.near-B)continue;let Z=C[0]*(_[0]*N+_[4]*U+_[8]*G+_[12])-C[8]*H,Q=C[5]*(_[1]*N+_[5]*U+_[9]*G+_[13])-C[9]*H;if(Math.abs(Z)>H+B*R||Math.abs(Q)>H+B*F)continue;E[P]=Math.max(0,H),H<O&&(O=H),H>A&&(A=H);let ge=B*C[5]*p*.5/Math.max(H,.001),W=0;for(;W<c.length-1&&ge>y1[W];)W++;v[P]=W}y.fill(-1);let L=(Yc-.01)/Math.max(1e-6,A-O);for(let P=i-1;P>=0;P--){if(E[P]<0)continue;let N=Math.max(0,Math.min(Yc-1,Math.floor((E[P]-O)*L)));m[P]=y[N],y[N]=P}g(d.parts);for(let P=0;P<Yc;P++)for(let N=y[P];N>=0;N=m[N])x(d.parts[v[N]][N<u?0:N<f?1:2],N);M(d.parts)},shade(){g(T.parts);for(let b=0;b<i;b++)s[b*3+1]>-900&&x(T.parts[0][b<u?0:b<f?1:2],b);return M(T.parts),T.group}}}function d0(i){let e={...mt,shine:{value:1}},t=s=>new nt({defines:u0,uniforms:{...e,cuts:{value:s}},vertexShader:dd,transparent:!0,depthWrite:!1,blending:Qs,fragmentShader:h0.replace("gl_FragColor = vec4(c, 1.);",`vec3 rim = vec3(.55, .70, 1.2) * pow(1. - facing, 3.) * .55 + room(reflect(-v, n)) * fresnel * .9;
  gl_FragColor = vec4(rim * shine, 1.);`).replace("uniform float key,","uniform float shine, key,")}),n=i.group.clone(!0);return n.children.forEach((s,r)=>s.material=t(ud[r%3].cuts)),{group:n,uniforms:e}}var Zc=27,no=new vi(-Zc,Zc,Zc,-Zc,1,101);no.position.copy(Gc).multiplyScalar(50);no.lookAt(0,2,0);var a0=new Mt(_t?1024:2048,_t?1024:2048,{type:sn,format:Go,minFilter:ut,magFilter:ut}),b1=new nt({vertexShader:dd,fragmentShader:"void main(){ gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }"}),hd=new kt;hd.overrideMaterial=b1;function f0(i){let e=i.shade();e.parent||hd.add(e),no.updateMatrixWorld(),mt.shadowFrom.value.multiplyMatrices(no.projectionMatrix,no.matrixWorldInverse),mt.shadow.value=null,pt.setRenderTarget(a0),pt.setClearColor(16777215,1),pt.clear(),pt.render(hd,no),pt.setClearColor(0,1),mt.shadow.value=a0.texture,mt.hasShadow.value=1}Ri();async function p0(i,e){let t=await(await fetch(i)).arrayBuffer(),[n,s]=new Uint32Array(t,0,2),r=new Js(new Uint8Array(t,8,n*12),12),[o,a]=[new Int16Array(t,8,n*6),new Int8Array(t,8,n*12)],[l,c]=[new Float32Array(n*3),new Float32Array(n*3)];for(let u=0;u<n;u++)for(let f=0;f<3;f++)l[u*3+f]=o[u*6+f]/e,c[u*3+f]=a[u*12+6+f]/127;let h=new Xt;h.setAttribute("position",new Dt(l,3)),h.setAttribute("normal",new Dt(c,3));let d=new Uint8Array(n*4);for(let u=0;u<n;u++)for(let f=0;f<3;f++)d[u*4+f]=r.array[u*12+9+f];return h.setAttribute("light",new Dt(d,4,!0)),h.setIndex(new Dt(new Uint16Array(t.slice(8+n*12,8+n*12+s*2)),1)),h}var ra={...mt,there:{value:0},warm:{value:new ot(0,.4,0,0)},isPerson:{value:0}},m0=i=>new nt({uniforms:{...ra,isPerson:{value:i}},vertexShader:`attribute vec4 light; varying vec3 place, n_; varying vec4 baked;
void main(){ place = position; n_ = normal; baked = light; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`${bn}
${fd}
uniform float key, fill_, there, isPerson; uniform vec4 warm; uniform vec3 eye;
varying vec3 place, n_; varying vec4 baked;
void main(){
  vec3 v = normalize(eye * .08 - place);
  vec3 n = normalize(n_);
  vec3 base; float rough = 1., soft = 0.;
  if (isPerson < .5) {
    // Skin: fine lines that cross, a little shine where it is moist, red where light goes through.
    vec2 p = place.xz;
    vec2 g = vec2(n2(p * .55) - n2(p * .55 + vec2(.008, 0.)), n2(p * .55) - n2(p * .55 + vec2(0., .008))) * 2.2;
    g += vec2(n2(p * vec2(.21, .9)) - n2(p * vec2(.21, .9) + vec2(.01, 0.)), n2(p * vec2(.9, .21)) - n2(p * vec2(.9, .21) + vec2(0., .01))) * .9;
    n = normalize(n + vec3(g.x, 0., g.y));
    float mottled = n2(p * .06 + .2) * .6 + n2(p * .19 + .7) * .4;
    base = mix(vec3(.50, .30, .20), vec3(.72, .47, .34), mottled);
    base = mix(base, vec3(.80, .40, .30), .35 * smoothstep(.2, 1.2, place.y)); // the tips are a little redder
    base *= 1. - (warm.w > .001 ? .24 : .34) * smoothstep(.1, 1., baked.z) * (1. - .75 * smoothstep(3.6, 5.5, place.z));
    soft = 1.;
  } else {
    float kind = baked.z * 255. / 40.;
    base = kind < .5 ? vec3(.062, .070, .092) : kind < 1.5 ? vec3(.36, .27, .17) : kind < 2.5 ? vec3(.36, .14, .075) : kind < 3.5 ? vec3(.62, .37, .26) : vec3(.10, .07, .05);
    float weave = n2(place.xy * .9) * .5 + n2(place.zy * 1.1) * .5;
    base *= .62 + .76 * weave;
  }
  float sunny = baked.x * (isPerson < .5 ? shaded(place / .08, .01) : 1.);
  float open = baked.y * baked.y * .85 + .15 * baked.y;
  float facing = dot(n, sun);
  float wrap = soft * .22;
  float direct = max((facing + wrap) / (1. + wrap), 0.);
  vec3 red = mix(vec3(1.), vec3(1.25, .80, .62), soft * smoothstep(.45, .0, facing));
  vec3 c = base * LIGHT * red * direct * sunny * key * .86;
  c += base * vec3(.10, .115, .155) * fill_ * open * (.5 + .5 * n.y) * 1.5;
  c += base * vec3(.42, .27, .15) * open * max(-n.y * .6 + .25, 0.) * .5 * key * step(.5, isPerson); // the sand gives light back
  vec3 h = normalize(sun + v);
  float edge = pow(1. - max(dot(n, v), 0.), 4.);
  c += LIGHT * pow(max(dot(n, h), 0.), 26.) * sunny * .22 * key * soft;
  c += LIGHT * edge * smoothstep(-.2, .8, facing) * baked.x * .55 * key;
  if (warm.w > .001) {
    vec3 to = warm.xyz - place; float d = dot(to, to); vec3 l = to / sqrt(d);
    float w = max((dot(n, l) + .35) / 1.35, 0.);
    c += base * vec3(1., .56, .24) * warm.w * w / (.30 + d * .62) * (.35 + .65 * open) * 1.05;
    c += vec3(1., .20, .05) * warm.w * soft * .10 / (.6 + d * .4) * (1. - w * .6);
  }
  gl_FragColor = vec4(c * there, 1.);
}`}),pd=new kt,ys=new ei,g0=Promise.all([p0("hand.bin",1e3),p0("person.bin",300),fetch("shadow.bin").then(i=>i.arrayBuffer())]).then(([i,e,t])=>{ys.add(new It(i,m0(0)));let n=new It(e,m0(1));ys.add(n),ys.one=n,pd.add(ys);let s=new ds(new Uint8Array(t),256,256,Si);return s.minFilter=s.magFilter=Nt,s.needsUpdate=!0,s});vn();Jr();Ri();var ws="115792089237316195423570985008687907852837564279074904382605163141518161494336",$i=17,md=25,Ss=_t?330:470,bs=_t?5:9,x0;async function S1(){await document.fonts.load("600 200px 'Plex Mono'","0123456789");let e=Object.assign(document.createElement("canvas"),{width:200,height:260}).getContext("2d",{willReadFrequently:!0}),t=Dn(4);x0=Array.from({length:10},(n,s)=>{e.fillStyle="#000",e.fillRect(0,0,200,260),e.fillStyle=e.strokeStyle="#fff",e.font="600 262px 'Plex Mono'",e.textAlign="center",e.lineWidth=7,e.fillText(s,100,223),e.strokeText(s,100,223);let{data:r}=e.getImageData(0,0,200,260),o=(l,c)=>r[(Math.floor(c)*200+Math.floor(l))*4]>128,a=[];for(let l=8.6;a.length<Ss&&l>3;l*=.94)for(let c=0;c<9e3&&a.length<Ss;c++){let[h,d]=[t()*199,t()*259];o(h,d)&&a.every(([u,f])=>(u-h)**2+(f-d)**2>l*l)&&a.push([h,d])}for(;a.length<Ss;)a.push(a[Math.floor(t()*a.length)]);return new Float32Array(a.flatMap(([l,c])=>[(l-100)/260*md*1.1,(130-c)/260*md*1.1,(t()-.5)*2.4]))})}var dt={scene:new kt,at:-3,fallen:0,isShown:!1,prepare:S1},so=io(Ss*bs);dt.scene.add(so.group);var Ms=Float32Array.from({length:Ss*bs*4},Dn(8));for(let i=0;i<Ss*bs;i++)new nn(Ms[i*4]-.5,Ms[i*4+1]-.5,Ms[i*4+2]-.5,Ms[i*4+3]-.5).normalize().toArray(so.turn,i*4),so.about[i*4]=.56+.2*Ms[i*4+1],so.about[i*4+2]=1;dt.grains=so;function _0({right:i,up:e,back:t,middle:n,half:s},r){let{at:o,glow:a}=so,l=Math.round(dt.at)-(bs>>1);for(let c=0;c<bs;c++){let h=l+((c-l)%bs+bs)%bs,d=(h-dt.at)*$i,u=h>=0&&h<ws.length,f=x0[u?Number(ws[h]):0],x=1-rn(Math.abs(h-dt.at)*.9);for(let M=0;M<Ss;M++){let g=c*Ss+M,m=Ms[g*4],v=Ms[g*4+1],E=Ms[g*4+2];if(!u){o[g*3+1]=-9999;continue}let y=d+f[M*3],T=f[M*3+1],b=f[M*3+2],p=s+$i*.25,_=Oc(rn((p-y-m*$i*.55)/($i*.85))),C=$e((-y-p+$i*.95-v*$i*.5)/($i*.7)),R=1-_;y+=-R*(y-0)*.35*m+C*(m-.5)*6,T+=-R*R*(34+20*m)-C*C*(30+34*E),b+=R*(v-.5)*16+C*(E-.5)*9;let F=Math.max(0,dt.fallen-.5*m-(T+md)*.011);T-=46*F*F,y+=(v-.5)*14*F,b+=(E-.5)*14*F;let O=Math.sin(r*.9+m*40+y*.12)*.12;T+=O,o[g*3]=n.x+i.x*y+e.x*T+t.x*b,o[g*3+1]=n.y+i.y*y+e.y*T+t.y*b,o[g*3+2]=n.z+i.z*y+e.z*T+t.z*b,a[g]=x*.42*(.4+.6*E)*(dt.fallen?0:1)}}}vn();Ri();var gd=6371e3,w1=.3,ro=new js().load("earth.webp");ro.wrapS=Vi;ro.generateMipmaps=!1;ro.minFilter=Nt;var xd=`
uniform sampler2D earth;
vec4 land(vec3 e){ return textureLod(earth, vec2(atan(e.y, e.x) / 6.2831853 + .5, .5 + asin(clamp(e.z, -1., 1.)) / 3.14159265), 0.); }
/** Metres to the coast, inland is positive. */
float coastal(float red){ float k = red * 2. - 1.; return sign(k) * k * k * 1.2e6; }`;var Mn={...Ft,eye:{value:new k},back:{value:new rt},turned:{value:new Le},there:{value:1},key:{value:1},dry:{value:0},person:{value:null},alone:{value:1},lamps:{value:1},valleys:Qr("valleys.webp"),earth:{value:ro},small:{value:.001}},v0=new nt({depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:Wr,blendSrc:tr,blendDst:ko,uniforms:Mn,vertexShader:ri,fragmentShader:`precision highp float;
varying vec2 uv_;
${bn}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned;
uniform float there, key, dry, alone, small, lamps; uniform sampler2D person, valleys;
${xd}
const float R = ${gd.toExponential()};
const mat3 HOME_ = mat3(vec3(-0.56614, 0.80943, 0.15593), vec3(0.74596, 0.42258, 0.51476), vec3(0.35077, 0.40774, -0.84304));
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/** Slope and light of one kind of sand. wide: how many metres one picture covers. */
void add(sampler2D kind, vec2 p, float wide, float turn, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide + off;
  // Two pieces of the same picture take turns, so that the eye finds no repetition.
  vec2 far = q * .37 + .21;
  float k = smoothstep(.40, .60, n2(q * .23 + off));
  vec3 a = texture(kind, q).rgb, b = texture(kind, q * .83 + .47).rgb;
  vec3 c = mix(a, b, k);
  slope += (c.rg * 2. - 1.) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Long dunes: the same sand, drawn out by a wind that does not turn. */
void draw_(sampler2D kind, vec2 p, float wide, float turn, float long_, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide; q.y /= long_;
  vec3 a = texture(kind, q + off).rgb, b = texture(kind, q * .71 + off.yx).rgb;
  vec3 c = mix(a, b, smoothstep(.40, .60, n2(q * .31 + off)));
  slope += ((c.rg * 2. - 1.) * vec2(1., 1. / long_)) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Noise that stays smooth however close one looks. */
float soft(vec2 p){
  vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
/** Noise that has the same strength at every size: rows of it, only as fine as the pixel allows. */
float fractal(vec2 p, float from, float to, float pixel){
  float sum = 0., all = 0., wide = to;
  for (int i = 0; i < 11; i++) {
    if (wide < from) break;
    float w = smoothstep(pixel * 1.5, pixel * 8., wide);
    if (w <= 0.) break;
    vec2 q = p / wide;
    sum += (soft(q * 3. + float(i) * 7.317) - soft(vec2(float(i) * 7.317))) * w * wide; // nothing at the place where the hand is
    wide *= .37;
  }
  return sum;
}
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  // The ball, cut so that nothing is lost although it is a billion times as large as what we see of it.
  float b = dot(d, eye) + d.y * R;
  float c0 = dot(eye.xz, eye.xz) + eye.y * eye.y + 2. * eye.y * R;
  float cut = b * b - c0;
  float height = c0 / (R + sqrt(R * R + c0));
  if (b > 0. || cut < 0.) {
    // Past the edge: only a breath of air, lit from the side.
    float miss = b > 0. ? 1e9 : sqrt(max(dot(eye, eye) + 2. * eye.y * R + R * R - b * b, 0.)) - R;
    vec3 edge = normalize(eye + vec3(0., R, 0.) - d * b);
    float glow = b > 0. ? 0. : exp(-max(miss, 0.) / (R * .012)) * smoothstep(-.25, .6, dot(edge, sun));
    glow *= smoothstep(2e4, 3e6, height);
    // From down here the far sky keeps a trace of light where the sun is.
    float low = exp(-max(d.y, 0.) * 9.) * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 3.) * (1. - smoothstep(1e3, 2e5, height));
    gl_FragColor = vec4(((mix(vec3(1., .80, .52) * .42, vec3(.22, .50, 1.3) * 1.15, 1. - dry)) * glow + vec3(1., .70, .40) * low * .30) * key, 0.) * there;
    return;
  }
  float far = c0 / (-b + sqrt(cut));
  vec3 p = eye + d * far;
  vec3 n = normalize(vec3(p.x, p.y + R, p.z));
  float across = length(p.xz);
  vec2 arc = across > 1e3 ? p.xz * (R * atan(across, R + p.y) / across) : p.xz;
  float graze = max(dot(n, -d), .0);
  float pixel = far * small / max(graze, .06);

  // ---- the shape of the sand, from the grain to seas of dunes
  vec2 slope = vec2(0.); float light = 1.;
  float calm = 1. - .75 * smoothstep(9., 0., abs(arc.y + 19. - arc.x * .06)) * step(arc.y, 0.); // the wet edge is smooth
    float away = length(arc);
  #define GONE(from, to) (1. - smoothstep(from, to, pixel))
  float patch_ = smoothstep(.25, .7, soft(arc * .4 + .3));
  float flat_ = smoothstep(5., 60., length(arc - vec2(1., 3.))); // it is flat where somebody sits
  add(grains, arc, .052, 0., vec2(.13, .71), 1.1, GONE(.00025, .0011) * .9, slope, light);
  add(ripples, arc + vec2(.3, 0.) * n2(arc * .07), 2.6, -.12, vec2(.4, .1), .60, GONE(.007, .055) * (.35 + .5 * patch_) * calm, slope, light);
  add(dunes, arc, 15., .34, vec2(.91, .23), .34, GONE(.05, .30) * smoothstep(3., 13., away) * .75 * calm, slope, light);
  add(dunes, arc, 62., -.10, vec2(.11, .52), .40, GONE(.12, .9) * flat_ * .8 * calm, slope, light);
  add(dunes, arc, 330., -.42, vec2(.31, .18), .70, GONE(1.1, 6.) * flat_ * (.3 + .7 * smoothstep(-34., 60., arc.y)), slope, light);
  draw_(dunes, arc, 3100., .62, 4.5, vec2(.71, .28), .85, GONE(7., 45.) * smoothstep(150., 1200., away) * .8, slope, light);
  add(valleys, arc, 34000., .9, vec2(.62, .37), .85, GONE(40., 260.) * smoothstep(1500., 12000., away) * .9, slope, light);
  add(valleys, arc, 2.7e5, 2.3, vec2(.17, .83), .70, GONE(340., 2400.) * smoothstep(2e4, 1.1e5, away) * .8, slope, light);
  add(valleys, arc, 2.2e6, .4, vec2(.83, .55), .42, GONE(4000., 26000.) * .45 * smoothstep(1e5, 6e5, away), slope, light);
  // The steps of the one who came here.
  if (pixel < .05) {
    vec2 q = arc - vec2(-.17, .55);
    float way = q.y; // from behind, out of the dunes
    float line = q.x - .9 * sin(way * .21) - .012 * way * way * .3;
    float step_ = .66, id = floor(way / step_);
    float side = mod(id, 2.) * 2. - 1.;
    vec2 f = vec2(line - side * .10, (fract(way / step_) - .5) * step_);
    f = rot(-side * .16) * f;
    float shoe = length(f * vec2(1. / .055, 1. / .14)) ;
    float on = smoothstep(.55, .9, way) * smoothstep(60., 40., way) * alone * (1. - smoothstep(.012, .05, pixel));
    float dip = smoothstep(1.35, .75, shoe) * on;
    vec2 push = normalize(f * vec2(330., 51.) + 1e-4) * smoothstep(.45, .95, shoe) * smoothstep(1.5, 1.05, shoe) * on;
    slope += push * .75;
    light *= 1. - .62 * smoothstep(1.15, .7, length((f - vec2(-.018, -.012)) * vec2(1. / .055, 1. / .14))) * on;
    slope *= 1. - .4 * dip;
  }
  // ---- the sea
  float shore = arc.y + 19. - arc.x * .06; // below nothing is water
  float bay = fractal(arc, 3., 2.6e5, pixel);
  vec3 e_ = HOME_ * n;
  vec4 map = land(e_);
  float inland = mix(shore + bay * .42, coastal(map.r) + bay * .16, smoothstep(2e4, 1.6e5, away));
  float edge = max(pixel * 1.2, .35);
  float swash = sin(time * .55 + arc.x * .021) * 1.1 + n2(arc * .04 + time * .01) * 2.4;
  float sea = smoothstep(edge, -edge, inland + swash * (1. - smoothstep(4., 60., pixel)));
  // The seas dry out from the dark side on.
  float front = n2(arc * 1.6e-7 + .13) * .8 + n2(arc * 6.1e-7) * .2;
  float isDry = smoothstep(front - .16, front + .16, dry * 1.4 - .2);
  sea *= 1. - isDry;
  float swell = 0.;
  if (sea > .001) {
    // Waves are laid on like dunes, of three sizes that follow the eye.
    vec2 e = vec2(0.); float k = 1.;
    add(ripples, arc + vec2(time * .7, time * .25), 46., .5, vec2(.2), .5, GONE(.12, .9), e, k);
    add(ripples, arc + vec2(time * 1.6, 0.), 520., .15, vec2(.5), .5, GONE(1.4, 9.), e, k);
    add(ripples, arc, 7000., .65, vec2(.8), .42, GONE(18., 130.), e, k);
    add(ripples, arc, 1.1e5, .3, vec2(.1), .34, GONE(300., 2000.), e, k);
    add(ripples, arc, 1.9e6, .5, vec2(.6), .26, GONE(5e3, 4e4), e, k);
    vec3 m = normalize(n - normalize(vec3(n.y, -n.x, 0.)) * e.x - vec3(0., 0., 1.) * e.y);
    swell = pow(max(dot(m, sun), 0.), 2.2) * k;
  }

  vec3 up = n;
  vec3 east = normalize(vec3(n.y, -n.x, 0.)), south = cross(east, n);
  vec3 s = normalize(up - east * slope.x - south * slope.y);
  float day = smoothstep(-.02, .30, dot(n, sun));
  float direct = max(dot(s, sun), 0.) * light * smoothstep(-.06, .12, dot(n, sun));
  // Dark minerals and pale ones lie in bands.
  float bands = fractal(arc + 31., 2., 6e6, pixel) / max(pixel * 600., 1.);
  float tone = clamp(.5 + bands * 1.4, 0., 1.);
  vec3 sand = mix(vec3(.60, .47, .33), vec3(1., .90, .74), .35 + .65 * tone);
  // From far away the planet has dark and pale countries, and long veils of dust.
  float land_ = smoothstep(6e4, 2e6, height);
  float blue = 1. - dry; // the air and the clouds go with the sea
  if (land_ > 0.) {
    float country = soft(arc / 2.3e6 + 3.3) * .5 + soft(arc / 8.1e5 + 1.7) * .3 + soft(arc / 2.4e5) * .2;
    vec3 desert = mix(vec3(.62, .43, .25), vec3(1., .80, .54), smoothstep(.25, .75, country));
    vec3 wood = mix(vec3(.055, .105, .035), vec3(.20, .23, .085), smoothstep(.3, .7, country));
    float grows = smoothstep(.18, .62, map.g + (country - .5) * .34);
    vec3 alive_ = mix(mix(desert, wood, grows), vec3(1.05, 1.08, 1.12), smoothstep(.35, .6, map.b + (country - .5) * .3));
    // When all of it is sand, one still sees where the seas have been.
    vec3 bare = mix(vec3(1., .80, .53), vec3(1., .92, .74), country) * mix(.42, 1., smoothstep(-2.2e5, 2e4, coastal(map.r))) * (.72 + .5 * country);
    sand = mix(sand, mix(bare, alive_, 1. - isDry), land_);
  }
  float grit = 1.;
  if (pixel < .004) grit = mix(1., .72 + .56 * hash(floor(arc / .0009)), GONE(.00025, .0011) * .5);
  float wet = smoothstep(7., 0., inland + swash) * (1. - smoothstep(2., 30., pixel)) * (1. - isDry);
  sand *= 1. - .55 * wet;
  vec3 c = sand * grit * (LIGHT * direct * mix(direct, 1., .45) * mix(3.9, 2.3, land_) + vec3(.075, .088, .125) * (.35 + .65 * s.y) * (.25 + .75 * light) * (.05 + .8 * day));
  // Single grains flash.
  float flash = 0.;
  if (pixel < .02) { vec2 cell = floor(arc / max(pixel * 1.6, .0011)); flash = step(.9985, hash(cell + floor(dot(d, vec3(7., 3., 5.)) * 9.))) * light * (1. - smoothstep(.006, .02, pixel)); }
  c += LIGHT * flash * 1.7;
  vec3 h = normalize(sun - d);
  c += LIGHT * wet * pow(max(dot(normalize(up + vec3(slope.x, 0., slope.y) * .02), h), 0.), 90.) * 1.6;
  if (alone > .5 && pixel < .2) {
    vec2 q = (arc + 1.5) / 5.;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 his = texture(person, q).rg;
      c *= mix(1., his.r, .93) * mix(.35, 1., his.g);
    }
  }
  if (sea > .001) {
    float t = time * .5;
    vec2 w = (vec2(n2(arc * .021 + t * .011), n2(arc * .023 - t * .013 + .4)) - .5) * .16 * (1. - smoothstep(6., 60., pixel));
    w += (vec2(n2(arc * .16 + t * .05), n2(arc * .17 - t * .06 + .7)) - .5) * .22 * (1. - smoothstep(.4, 3., pixel));
    w += (vec2(n2(arc * .0011 + t * .0007), n2(arc * .0013 + .2)) - .5) * .10 * (1. - smoothstep(200., 1500., pixel));
    vec3 m = normalize(n + east * w.x + south * w.y);
    float glitter = pow(max(dot(m, h), 0.), mix(420., 60., smoothstep(.5, 400., pixel)));
    float mirror = .02 + .98 * pow(1. - max(dot(m, -d), 0.), 5.);
    float shelf = smoothstep(-60. - pixel * 14., 0., inland);
    vec3 water = mix(vec3(.003, .018, .044), vec3(.024, .085, .095), shelf * .7) * (.3 + .7 * day);
    water += (LIGHT * .15 * swell + vec3(.03, .10, .17) * swell) * day * (.35 + .9 * soft(arc / max(pixel * 170., 60.)));
    water += LIGHT * glitter * 2.4 * day + vec3(.10, .085, .07) * mirror * day;
    // The surf: a few lines that come in one behind the other.
    float roll = 0.;
    float q = -inland - swash;
    for (int i = 0; i < 4; i++) {
      float line = float(i) * 9. + 2.5 - fract(t * .16) * 9.;
      if (line < 0.) line = 0.;
      float ragged = (n2(vec2(arc.x * .045, float(i) * .3 + t * .012)) - .5) * 7.;
      roll += smoothstep(1.7, .0, abs(q - line - ragged)) * exp(-line * .045) * (.35 + .9 * n2(arc * .31 + float(i)));
    }
    float lace = smoothstep(.45, .75, n2(arc * .12 + t * .01)) * smoothstep(14., 0., q) * .5;
    float white = clamp(roll + lace, 0., 1.) * (1. - smoothstep(2., 26., pixel));
    white += smoothstep(-pixel * 2.2, 0., inland) * smoothstep(1.5, 26., pixel) * .55 * (1. - smoothstep(900., 6000., pixel));
    water = mix(water, vec3(.92, .88, .80) * (.10 + 1.1 * max(dot(n, sun), 0.) * day), clamp(white, 0., .9));
    if (land_ > 0.) {
      vec3 open_ = mix(vec3(.005, .026, .080), vec3(.012, .095, .160), smoothstep(-1.3e5, 0., coastal(map.r)));
      open_ = open_ * (LIGHT * .35 + .65) * day * (2.0 + .9 * swell) + LIGHT * glitter * .3 * day;
      open_ = mix(open_, vec3(1.9, 2., 2.15) * max(dot(n, sun), 0.), smoothstep(.45, .7, map.b));
      water = mix(water, open_, land_);
    }
    c = mix(c, water, sea);
  }
  if (lamps > .001 && pixel > .5 && pixel < 400.) {
    // Two villages with a dark gorge between them.
    for (int i = 0; i < 2; i++) {
      vec2 mid = i == 0 ? vec2(-420., 640.) : vec2(-1010., 1010.);
      vec2 q = (arc - mid) / 210.;
      float in_ = exp(-dot(q, q) * 2.);
      if (in_ < .02) continue;
      float cell = max(26., pixel * 2.);
      vec2 id = floor(arc / cell); vec2 f = fract(arc / cell) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .5;
      float lampLit = step(1. - in_ * .75, hash(id + 3.));
      c += vec3(1., .55, .18) * lampLit * exp(-dot(f, f) * 26. * min(1., cell / 26.)) * 5. * lamps * (1. - smoothstep(60., 400., pixel));
      c += vec3(1., .5, .16) * in_ * .16 * lamps;
    }
  }
  c = c * key * mix(.40, .30, smoothstep(1e6, 1e7, height));
  // Clouds in long bands, turned by the ball under them.
  float over = smoothstep(4e5, 3.5e6, height) * smoothstep(.02, .5, blue);
  if (over > 0.) {
    vec3 w = pow(abs(e_), vec3(4.)); w /= w.x + w.y + w.z;
    vec2 a = e_.yz * vec2(1., 1.5), b_ = e_.xz * vec2(1., 1.5), g = e_.xy;
    #define THREE_(k, o) (n2(a * k + o) * w.x + n2(b_ * k + o) * w.y + n2(g * k + o) * w.z)
    float bend = THREE_(.22, .3), twist = THREE_(.41, .8);
    a += vec2(bend, twist) * .5 - .4; b_ += vec2(bend, twist) * .5 - .4; g += vec2(bend, twist) * .5 - .4;
    float cloud = THREE_(.37, .1 + time * .0006) * .50 + THREE_(.93, .5) * .27 + THREE_(2.3, .2) * .15 + THREE_(5.9, .7) * .08;
    cloud += .10 * exp(-pow(e_.z / .10, 2.)) + .09 * smoothstep(.55, .8, abs(e_.z)) - .11 * exp(-pow((abs(e_.z) - .40) / .13, 2.));
    float white_ = smoothstep(.495, .68, cloud) * over;
    vec3 lit_ = LIGHT * vec3(.92, 1., 1.12) * day * (.35 + .65 * max(dot(n, sun), 0.)) * (.75 + .5 * smoothstep(.55, .8, cloud));
    c = mix(c, lit_ * .62 * key, white_ * .93);
  }
  // The rim of the ball: long light and air, blue as long as there is water.
  float air = pow(1. - graze, 3.) * smoothstep(2e4, 3e6, height);
  float lit = smoothstep(-.25, .45, dot(n, sun));
  c += mix(vec3(1., .78, .50) * .10, vec3(.24, .52, 1.25) * .62, blue) * air * lit * key;
  c += vec3(.03, .075, .19) * .30 * blue * smoothstep(2e5, 4e6, height) * lit * key;
  // From down here the far beach goes into haze.
  float haze = (1. - exp(-far / mix(2600., 60000., smoothstep(10., 3000., height)))) * (1. - smoothstep(6e3, 9e4, height));
  c = mix(c, vec3(.12, .115, .115) * key * (.35 + .9 * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 2.)), haze * .8);
  gl_FragColor = vec4(c, 1.) * there;
}`});function y0(i){Mn.eye.value.copy(Ve.position),Mn.eye.value.y+=w1,Mn.back.value.copy(Ve.projectionMatrixInverse),Mn.turned.value.setFromMatrix4(Ve.matrixWorld),Mn.small.value=2*Math.tan(Ve.fov*Math.PI/360)/i}var Kc=[62,69,71,66],vd=[67,69,64,62],ha=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],E1={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Ji=i=>440*2**((i-69)/12),Te,$c,la,ca,oo,aa=!1,M0=[],oi={chord:"alone",loud:0,open:500},_d=new Map,At=(i,e)=>{let t=new GainNode(Te,{gain:i});return e&&t.connect(e),t};function T1(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(Te,{curve:e});return t.connect(i),At(.5,t)}function A1(){Te=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Te,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(T1(Te.destination)),$c=At(aa?0:.85,i),la=At(1,$c);let e=Math.floor(Te.sampleRate*4.6),t=Te.createBuffer(2,e,Te.sampleRate);oo=Te.createBuffer(1,Te.sampleRate*3,Te.sampleRate);let n=oo.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=t.getChannelData(r),a=0;for(let l=0;l<e;l++){let c=l/Te.sampleRate;c<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-c*1.5)),o[l]=a*Math.exp(-c*1.35)*(1-l/e))}}let s=new ConvolverNode(Te,{buffer:t});ca=At(1,s),s.connect(At(.9,$c));for(let r=0;r<7;r++){let o=At(0,la);o.connect(At(.6,ca));let a=new BiquadFilterNode(Te,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let l=[-6,5].map((c,h)=>{let d=new OscillatorNode(Te,{type:h?"triangle":"sawtooth",frequency:110,detune:c});return d.connect(At(h?.9:.42,a)),d.start(),d});M0.push({loud:o,filter:a,tones:l})}Jc(.05)}function Jc(i){if(!Te)return;let e=Array.isArray(oi.chord)?oi.chord:E1[oi.chord];M0.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:oi.loud*.055/(1+n*.28),Te.currentTime,i),t.filter.frequency.setTargetAtTime(oi.open,Te.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(Ji(s),Te.currentTime,.35)})}function R1(i,e){let t=`${i}:${e}`;if(_d.has(t))return _d.get(t);let n=Te.sampleRate,s=Math.round(n/Ji(i)),r=Te.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return _d.set(t,r),r}var b0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},C1={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},I1={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function oa(i,e,t,n){let s=At(e),r=new StereoPannerNode(Te,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(la),r.connect(At(n,ca)),s}var We={wake(){Te||A1(),Te.state!=="running"&&!document.hidden&&Te.resume()},get isAwake(){return!!Te&&Te.state==="running"},get inside(){return Te?{audio:Te,dry:la,hall:ca,noise:oo,gain:At}:void 0},toggle(){return aa=!aa,$c?.gain.setTargetAtTime(aa?0:.85,Te.currentTime,.08),!aa},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){oi={chord:i,loud:e,open:t},Jc(n)},hush(i=.25){oi={...oi,loud:0},Jc(i)},rest(){oi={...oi,loud:oi.loud*.35},Jc(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Te||Te.state!=="running")return;let l=Te.currentTime+s;if(i in b0){let{partials:c,attack:h}=b0[i],d=oa(l,t,n,o);for(let[u,f,x]of c){let M=Ji(e)*u;if(M>15e3)continue;let g=new OscillatorNode(Te,{frequency:M}),m=At(0,d),v=x*Math.min(1.4,(440/Ji(e))**.35);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(f,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+h+v),g.connect(m),g.start(l),g.stop(l+h+v+.05)}}else if(i==="pluck"||i==="paper"){let c=oa(l,t*1.5,n,o),h=new AudioBufferSourceNode(Te,{buffer:R1(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:d,attack:u,shake:f,air:x}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:C1[i],M=oa(l,t*(c?1.4:1),n,o),g=At(0);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(1,l+u),g.gain.setValueAtTime(1,l+Math.max(u,r-.1)),g.gain.setTargetAtTime(0,l+Math.max(u,r-.1),.18);let m=new BiquadFilterNode(Te,{type:"lowpass",frequency:d,Q:.4});if(c)for(let[E,y,T]of I1[a])m.connect(new BiquadFilterNode(Te,{type:"bandpass",frequency:E,Q:T})).connect(At(y,g));else m.connect(g);g.connect(M);let v=l+r+1.4;for(let[E,y,T]of h){let b=new OscillatorNode(Te,{type:E,frequency:Ji(e)*y});if(b.connect(At(T,m)),f){let p=new OscillatorNode(Te,{frequency:f}),_=At(0,b.detune);_.gain.setValueAtTime(0,l),_.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),p.connect(_),p.start(l),p.stop(v)}b.start(l),b.stop(v)}if(x){let E=new AudioBufferSourceNode(Te,{buffer:oo,loop:!0});E.connect(new BiquadFilterNode(Te,{type:"bandpass",frequency:Ji(e)*2,Q:4})).connect(At(x,g)),E.start(l),E.stop(v)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...Kc,...vd]:Kc,c=l.map((h,d)=>d*e+(d>=4?e*.5:0));return l.forEach((h,d)=>We.note(i,h+s,{loud:t,pan:o,wet:a,late:r+c[d],long:d%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Te||Te.state!=="running")return;let h=Te.currentTime+r,d=At(0,oa(h,1,s,c));d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+a),d.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let u=new BiquadFilterNode(Te,{type:l,frequency:i,Q:o});u.frequency.setValueAtTime(i,h),u.frequency.exponentialRampToValueAtTime(e,h+a+t);let f=new AudioBufferSourceNode(Te,{buffer:oo,loop:!0});f.connect(u).connect(d),f.start(h,Math.random()*2),f.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Te||Te.state!=="running")return;let s=Te.currentTime+n,r=At(0,oa(s,Ut?e*.5:e,0,.3)),o=new OscillatorNode(Te,{frequency:Ji(i)*2.4});o.frequency.setValueAtTime(Ji(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(Ji(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!Te)return;let h=new StereoPannerNode(Te,{pan:o});h.connect(la),h.connect(At(r,ca));let d=At(0,h),u=new BiquadFilterNode(Te,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(Te,{buffer:oo,loop:!0});if(f.connect(u).connect(d),f.start(0,Math.random()*2),s){let x=new OscillatorNode(Te,{frequency:s}),M=At(1,h);d.disconnect(),d.connect(M),x.connect(At(.45,M.gain)),x.start()}l={level:d,filter:u,side:h}};return{set(h,d=.15){a={...a,...h},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Te.currentTime,d),l.filter.frequency.setTargetAtTime(a.frequency,Te.currentTime,d),l.side.pan.setTargetAtTime(a.pan,Te.currentTime,d))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>We.wake(),{capture:!0});document.addEventListener("visibilitychange",()=>Te&&void(document.hidden?Te.suspend():Te.resume()));var S0=We.bed({frequency:5200,q:.7,type:"bandpass",wet:.1}),w0=We.bed({frequency:300,q:.6,wet:.5}),E0=We.bed({frequency:90,q:.9,wet:.2}),P1=We.bed({frequency:620,q:.4,breath:.11,wet:.4}),jc=0,Ci={sand(i,e,t,n=0){for(S0.set({loud:Math.min(.1,e*5e-5),frequency:3800+Math.min(3200,e),pan:n},.06),jc=Math.min(3,jc+Math.min(26,i*.35)*t);jc>1;){jc--;let s=ha[11+Math.floor(Math.random()*10)]+12;We.note("grain",s,{loud:.025+Math.random()*.055,pan:n+(Math.random()-.5)*.7,wet:.35,late:Math.random()*.05})}},spark(i,e=.12,t=0){We.note("grain",ha[Math.min(ha.length-1,8+Math.round(i*12))],{loud:e,pan:t,wet:.8})},fall(i,e){let t=Math.abs(i);w0.set({loud:Math.min(.3,t*.035),frequency:180+Math.min(4200,t*420)},.12),E0.set({loud:Math.min(.4,t*.05),frequency:60+Math.min(120,t*14)},.2),P1.set({loud:.09*Math.max(0,1-Math.abs(e-1.6)/1.5)},.4)},step(i,e){let n=ha[5+[0,2,4,7,5,4,8,6][(i%8+8)%8]+Math.floor(i/8)%2*3],s=Math.min(.15,.05+Math.abs(e)*.02);We.note("grain",n,{loud:s,pan:Math.sin(i*1.7)*.6,wet:1}),i%4===0&&We.note("deep",n-12,{loud:s*.9,wet:.5})},theme(i=.78){[...Kc,...vd].forEach((e,t)=>{let n=t*i+(t>3?i*.6:0),s=t%4===3?26:15;for(let r=0;r<s;r++){let o=r/s;We.note("grain",e+12,{late:n+i*(t%4===3?1.7:.92)*(1-(1-o)**1.7)*.9,loud:.15*Math.sin(Math.PI*Math.min(1,.15+o))**.8,pan:(r%2?1:-1)*.35*(1-o),wet:1})}We.note("grain",e,{late:n,loud:.26,wet:.9}),We.note("glass",e,{late:n,loud:.05,wet:1})})},quiet(){for(let i of[S0,w0,E0])i.set({loud:0},.08)}};vn();Jr();Ri();var Md={transparent:!0,depthTest:!1,depthWrite:!1,blending:Wr,blendSrc:tr,blendDst:tr},bd=new Mt(_t?1024:2048,_t?1024:2048,{type:Ht,depthBuffer:!1,generateMipmaps:!0,minFilter:kn}),L1=new nt({depthTest:!1,depthWrite:!1,uniforms:Ft,vertexShader:ri,fragmentShader:`varying vec2 uv_;
${bn}
float cloud(vec2 p){ return n2(p) * .5 + n2(p * 2.13 + .3) * .27 + n2(p * 4.7 + .7) * .15 + n2(p * 9.7 + .1) * .08; }
void main(){
  vec2 cell = floor(uv_ * 2.); float kind = cell.x + cell.y * 2.;
  vec2 p = (fract(uv_ * 2.) * 2. - 1.) * 1.02;
  float r = length(p), a = atan(p.y, p.x);
  vec2 q = p + kind * 3.7;
  vec2 bend = (vec2(cloud(q * .35), cloud(q * .35 + 5.)) - .5) * .30;
  p += bend * smoothstep(.1, .8, r) * .55; float R = length(p); a = atan(p.y, p.x);
  float arms = kind < .5 ? 2. : kind < 1.5 ? 4. : kind < 2.5 ? 2. : 3.;
  float wind = kind < .5 ? 5.2 : kind < 1.5 ? 6.6 : kind < 2.5 ? 4.0 : 8.5;
  float phase = arms * a - wind * log(R + .035);
  if (kind > 1.5 && kind < 2.5) phase = mix(arms * a, phase, smoothstep(.20, .34, R));
  float fine = cloud(q * .8), rough = n2(q * 1.9 + .2) * .55 + n2(q * 4.3) * .45;
  float wave = .5 + .5 * cos(phase + (fine - .5) * 2.6);
  float arm = pow(wave, 2.4), inner = smoothstep(.05, .20, R), rim = smoothstep(1., .52, r);
  float disc = exp(-R * 3.7);
  // Between two arms there are bridges and feathers.
  float feather = pow(.5 + .5 * cos(phase * 2.5 + R * 40. + rough * 9.), 3.) * .35;
  float gas = arm * (.35 + 1.5 * pow(rough, 2.)) + feather * .3 * wave;
  vec3 c = vec3(1., .72, .42) * (exp(-R * 7.5) * 1.5 + disc * .42 * (.6 + .5 * fine));
  if (kind > 1.5 && kind < 2.5) { float bar = exp(-pow(abs(p.y * cos(.9) - p.x * sin(.9)) * 13., 1.5)) * exp(-pow(abs(p.x * cos(.9) + p.y * sin(.9)) * 3.6, 4.)); c += vec3(1., .74, .45) * bar * .9; }
  c += vec3(.40, .62, 1.10) * gas * inner * disc * 2.6;
  c += vec3(.62, .78, 1.15) * gas * gas * inner * exp(-R * 2.2) * .8;
  // Clouds in which stars are born glow pink, young clusters are blue points.
  float knots = smoothstep(.70, .92, n2(q * 5.1 + .33)) * smoothstep(.3, .75, arm);
  c += vec3(1.25, .30, .46) * knots * inner * exp(-R * 1.7) * 1.5;
  float dots = pow(n2(q * 11. + .6), 9.) * arm; c += vec3(.75, .9, 1.4) * dots * inner * 5. * exp(-R * 1.2);
  float lane = pow(.5 + .5 * cos(phase + 1.15 + (fine - .5) * 3.4), 5.) * (.25 + 1.3 * pow(cloud(q * 1.7 + 2.), 1.5));
  float veins = pow(1. - abs(n2(q * 2.7 + bend) * 2. - 1.), 6.) * .45 * wave;
  float dust = (lane * 1.9 + veins) * smoothstep(.04, .16, R) * exp(-R * 1.5) * 1.6;
  gl_FragColor = vec4(c * rim * rim, dust * rim);
}`}),I0=`
uniform sampler2D maps;
vec4 above(vec2 p, float kind, float blur){
  vec2 cell = vec2(mod(kind, 2.), floor(kind / 2.));
  vec2 q = clamp(p / 1.02 * .5 + .5, .004, .996);
  return length(p) > 1. ? vec4(0.) : textureLod(maps, (q + cell) * .5, blur);
}
vec3 through(vec3 o, vec3 d, float kind, float blur, int layers, float j, float old){
  vec3 c = vec3(0.); float clear = 1.;
  float dy = abs(d.y) < .03 ? (d.y < 0. ? -.03 : .03) : d.y;
  float side = dy < 0. ? 1. : -1.;
  float steep = min(1. / abs(dy), 7.) * smoothstep(.0, .09, abs(d.y));
  // The old stars around the middle: a ball of light, half of it behind the dust.
  float t0 = -dot(o, d); vec3 mid = o + d * max(t0, 0.); mid.y *= 1.5;
  float ball = length(mid);
  vec3 bulge = vec3(1., .74, .45) * (exp(-ball * 17.) * 1.9 + exp(-ball * 6.) * .13) * (t0 > 0. ? 1. : exp(t0 * 6.));
  if (old > .5) return vec3(1., .75, .48) * (exp(-ball * 9.) * 1.4 + exp(-ball * 3.3) * .16) * smoothstep(1., .5, length(mid));
  for (int i = 0; i < layers; i++) {
    float h = 1. - 2. * (float(i) + j) / float(layers);
    float level = side * h * abs(h) * .040;
    float t = (level - o.y) / dy;
    if (t < 0.) continue;
    vec3 p = o + d * t;
    vec4 m = above(p.xz, kind, blur + abs(h) * 3.);
    float r = length(p.xz);
    float part = (abs(h) + .06) * 2. / float(layers);
    float thin = exp(-abs(level) / .009), thick = exp(-abs(level) / .024);
    c += clear * m.rgb * (thin * .75 + thick * .45) * part * steep * .85;
    clear *= exp(-m.a * exp(-abs(level) / .006) * part * steep * 1.7);
    if (i == layers / 2) c += clear * bulge * .55;
  }
  return c + bulge * .45 * clear;
}`,P0={...Ft,maps:{value:bd.texture}};var Sd=new nn().setFromEuler(new xi(.36,.5,-.3)),wd=new k(.23,.001,.12).applyQuaternion(Sd),or={...P0,eye:{value:new k},back:{value:new rt},turned:{value:new Le},there:{value:1}},L0=new nt({...Md,uniforms:or,vertexShader:ri,fragmentShader:`varying vec2 uv_;
${bn}${I0}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float there;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  float b = dot(eye, d); if (dot(eye, eye) - b * b > 1.05 || (b > 0. && dot(eye, eye) > 1.05)) discard;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(through(eye, d, 0., 0., ${_t?10:18}, j, 0.) * there * .62, 0.);
}`}),[T0,D1]=[Sd.clone().invert(),new k];function D0(){or.eye.value.copy(D1.copy(Ve.position).applyQuaternion(T0).multiplyScalar(2)),or.back.value.copy(Ve.projectionMatrixInverse),or.turned.value.setFromMatrix4(new rt().makeRotationFromQuaternion(T0).multiply(Ve.matrixWorld))}var N1=`
attribute vec4 tone; varying vec4 tone_; varying float big;
uniform float high, shine, grow, gain;
void main(){
  vec4 v = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * v;
  float far = length(v.xyz);
  float px = tone.a * grow * high / far;
  big = clamp(px, 1.35, 6.);
  gl_PointSize = big * 2.;
  tone_ = vec4(tone.rgb * min(1., px * px / 1.8) * min(1., 10. / px) * shine * gain, 1.);
}`,U1=`varying vec4 tone_; varying float big;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  float a = exp(-r * 3.4) * (1. - r); gl_FragColor = vec4(tone_.rgb * a, 0.); }`,ua=8;function Ed(i,e,{shine:t=1,grow:n=1,isBehind:s=!1}={}){let[r,o]=[new Float32Array(i*3),new Float32Array(i*4)];{let[h,d]=[new Float32Array(i*3),new Float32Array(i*4)];for(let M=0;M<i;M++)e(M,h,d);let u=0;for(let M of h)u=Math.max(u,Math.abs(M));let f=M=>Math.min(511,Math.floor(M/u*256+256));Float64Array.from({length:i},(M,g)=>{let[m,v,E]=[f(h[g*3]),f(h[g*3+1]),f(h[g*3+2])],y=g%ua;for(let T=8;T>=0;T--)y=y*8+(m>>T&1)*4+(v>>T&1)*2+(E>>T&1);return y*2**18+g}).sort().forEach((M,g)=>{let m=M%262144;r.set(h.subarray(m*3,m*3+3),g*3),o.set(d.subarray(m*4,m*4+4),g*4)})}let a=new Xt;a.setAttribute("position",new Dt(r,3)),a.setAttribute("tone",new Dt(o,4));let l={...Ft,shine:{value:t},grow:{value:n},gain:{value:1}},c=new Co(a,new nt({...Md,depthTest:s,uniforms:l,vertexShader:N1,fragmentShader:U1}));return c.frustumCulled=!1,{points:c,uniforms:l,spread(h){let d=Math.max(1,Math.min(ua,Math.ceil(ua*h*7/i)));a.setDrawRange(0,Math.ceil(i*d/ua)),l.gain.value=ua/d}}}var at=Dn(77),Sn=()=>Math.sqrt(-2*Math.log(1-at()))*Math.cos(6.28318*at()),lo=(i=new k)=>i.set(Sn(),Sn(),Sn()).normalize(),$t=new k,Td=Ed(_t?5e3:9e3,(i,e,t)=>{let n=10**(8.6+5.4*at());lo($t).multiplyScalar(n).toArray(e,i*3);let s=at();t.set([1,.93-s*.28,.84-s*.5,n*.0016*(.5+2.2*at()**6)],i*4)},{isBehind:!0}),Qc=new kt;Qc.add(Td.points);var A0=Math.PI/180,R0=[[8.42,26,-60,1.75,-.55,.42],[9.45,18,-59,1.6,.8,.36],[10.25,17,-63,.7,-1.7,.34]].map(([i,e,t,n,s,r])=>{let o=10**i,[a,l]=[e*A0,t*A0],c=new k(Math.sin(l)*Math.cos(a),Math.sin(a),Math.cos(l)*Math.cos(a)),h=new k(Math.cos(l),0,-Math.sin(l)),d=new k().crossVectors(c,h),u=c.multiplyScalar(o).addScaledVector(h,n*o*r).addScaledVector(d,s*o*r);return new ot(u.x,u.y,u.z,o*r)}),da=_t?110:170,fa,Ad={...Ft,key:{value:1},earth:{value:ro}};{let i=new gs().copy(new No(1,64,44)),[e,t]=[new Float32Array(da*4),new Float32Array(da*4)];for(let n=0;n<da;n++){let s=10**(8.05+4.2*(n+at())/da);lo($t),$t.y*=.7,$t.normalize(),$t.multiplyScalar(s).toArray(e,n*4),e[n*4+3]=s*(.022+.13*at()**3.2),t.set([at(),at(),at(),at()],n*4),n<R0.length&&R0[n].toArray(e,n*4)}i.setAttribute("at",new _i(e,4)),i.setAttribute("about",new _i(t,4)),i.instanceCount=da,fa=new It(i,new nt({uniforms:Ad,transparent:!0,vertexShader:`attribute vec4 at, about; varying vec3 n_, way; varying vec4 mine;
void main(){ n_ = position; mine = about; vec3 p = at.xyz + position * at.w; way = p - cameraPosition; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 n_, way; varying vec4 mine;
${bn}
uniform float key;
${xd}
void main(){
  vec3 n = normalize(n_), d = normalize(way);
  float t = mine.x * 6.28; mat2 m = mat2(cos(t), sin(t), -sin(t), cos(t));
  vec3 q = n; q.yz = m * q.yz;
  // The pictures are laid on from three sides, so that no pole shows.
  vec3 w = pow(abs(q), vec3(5.)); w /= w.x + w.y + w.z;
  float wide = .55 + mine.y * .9; vec2 off = mine.zw * 3.;
  vec3 east = normalize(vec3(n.y + .001, -n.x, 0.)), south = cross(east, n);
  vec2 slope = vec2(0.); float dark = 0.;
  #define LAY(at_, k) { vec3 a = texture(dunes, (at_) * wide + off).rgb, b = texture(dunes, (at_) * wide * 3.3 + off + .3).rgb, e = texture(ripples, (at_) * wide * 5. + off).rgb;     slope += k * ((a.rg * 2. - 1.) * .24 + (b.rg * 2. - 1.) * .34 + (e.rg * 2. - 1.) * .22); dark += k * a.b * b.b; }
  LAY(q.zy, w.x) LAY(q.xz, w.y) LAY(q.xy, w.z)
  // What comes by close has small dunes too, and single grains that flash.
  float near_ = smoothstep(3., .6, length(way) / length(cameraPosition));
  if (near_ > .01) {
    vec2 at_ = w.x > .5 ? q.zy : w.y > .5 ? q.xz : q.xy;
    vec3 g = texture(ripples, at_ * wide * 17. + off).rgb, h = texture(dunes, at_ * wide * 11. + off).rgb, j = texture(grains, at_ * wide * 60.).rgb;
    slope += near_ * ((g.rg * 2. - 1.) * .5 + (h.rg * 2. - 1.) * .5 + (j.rg * 2. - 1.) * .55); dark = mix(dark, dark * h.b, near_ * .7);
  }
  vec3 s = normalize(n - east * slope.x - south * slope.y);
  float facing = dot(n, sun);
  float light = max(dot(s, sun), 0.) * smoothstep(-.05, .15, facing) * mix(1., dark, .5);
  vec3 sand = mix(mix(vec3(1., .84, .60), vec3(1., .70, .40), mine.z), vec3(1., .93, .84), step(.72, mine.w));
  sand *= .62 + .7 * n2(q.xz * .4 + q.y * .3 + off);
  // Each is an Earth full of sand: one still sees where its seas have been.
  float sea = coastal(land(q).r) + (n2(q.xy * 1.7 + q.z) - .5) * 1.8e5;
  sand *= mix(.30, 1.05, smoothstep(-2.0e5, 3e4, sea));
  vec3 c = sand * LIGHT * light * 1.05 + vec3(.0015, .002, .0035);
  c += vec3(1., .78, .5) * pow(1. - max(dot(n, -d), 0.), 4.) * smoothstep(-.2, .5, facing) * .5;
  gl_FragColor = vec4(c, key);
}`})),fa.frustumCulled=!1,Qc.add(fa)}var F1=_t?45e3:13e4,pa,Rd=new kt;function N0(){Vn(L1,bd);let i=256,e=new Mt(i,i,{type:sn,depthBuffer:!1});Vn(new nt({uniforms:{maps:{value:bd.texture}},vertexShader:ri,fragmentShader:"varying vec2 uv_; uniform sampler2D maps; void main(){ gl_FragColor = texture2D(maps, uv_ * .5); }"}),e);let t=new Float32Array(i*i*4);pt.readRenderTargetPixels(e,0,0,i,i,t),e.dispose();let n=new Float32Array(i*i),s=0;for(let r=0;r<n.length;r++)n[r]=s+=(t[r*4+2]*1.1+t[r*4]*.5)*Math.max(.15,1-t[r*4+3]*.6);pa=Ed(F1,(r,o,a)=>{let l=at()*s,[c,h]=[0,n.length-1];for(;c<h;){let v=c+h>>1;n[v]<l?c=v+1:h=v}let[d,u]=[(c%i+at())/i,(Math.floor(c/i)+at())/i],[f,x,M]=[t[c*4],t[c*4+1],t[c*4+2]],g=Math.max(f,x,M,.001);$t.set((d*2-1)*.51,Sn()*.0065,(u*2-1)*.51),$t.applyQuaternion(Sd).toArray(o,r*3);let m=.35+.65*at();a.set([m*(.55+.5*f/g),m*(.5+.45*x/g),m*(.36+.65*M/g),9e-4*(.5+1.6*at()**8)],r*4)}),Rd.add(pa.points)}var ao=_t?2200:4200,Es=1500,ma={...P0,shine:{value:1},eyeAt:{value:new k}},eh=new kt;{let i=new gs().copy(new Gi(2,2)),[e,t,n]=[new Float32Array(ao*4),new Float32Array(ao*4),new Float32Array(ao*4)],s=new nn,r=Array.from({length:260},(a,l)=>{let c=10**(.55+2.75*(l+at())/260);return{mid:lo().multiplyScalar(c),far:c}});for(let a=0;a<ao;a++){let l=r[Math.floor(a/ao*r.length)];at()<.34?lo($t).multiplyScalar(l.far*(.7+.8*at())):$t.set(Sn(),Sn(),Sn()).multiplyScalar(l.far*.13).add(l.mid);let h=$t.length();h<4.6&&$t.multiplyScalar((4.6+at())/h),$t.toArray(e,a*4);let d=(.32+.75*at()**1.7)*Math.max(1,h/9)**.62;e[a*4+3]=d,s.set(Sn(),Sn(),Sn(),Sn()).normalize().toArray(t,a*4);let u=at()<.2?1:0;n.set([Math.floor(at()*4),u,at(),.55+.75*at()**2],a*4)}i.setAttribute("at",new _i(e,4)),i.setAttribute("turn",new _i(t,4)),i.setAttribute("about",new _i(n,4)),i.instanceCount=ao;let o=new It(i,new nt({...Md,uniforms:ma,vertexShader:`attribute vec4 at, turn, about; varying vec3 from, to; varying vec4 mine; varying float px;
uniform float high;
vec3 unspin(vec4 q, vec3 v){ q.xyz = -q.xyz; return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float r = at.w * .5;
  vec3 z = normalize(cameraPosition - at.xyz), x = normalize(cross(vec3(.03, 1., .02), z)), y = cross(z, x);
  float far = length(cameraPosition - at.xyz);
  px = r * high * 1.6 / far;
  float grow = max(1., 1.6 / px); // never smaller than a point
  vec3 p = at.xyz + (x * position.x + y * position.y) * r * 1.04 * grow;
  from = unspin(turn, (cameraPosition - at.xyz) / r); to = unspin(turn, (p - at.xyz) / r);
  mine = vec4(about.xyz, about.w / (grow * grow));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (far < r * 1.3) gl_Position = vec4(2., 2., 2., 1.);
}`,fragmentShader:`varying vec3 from, to; varying vec4 mine; varying float px;
${bn}${I0}
uniform float shine;
void main(){
  vec3 d = normalize(to - from);
  float blur = clamp(log2(${_t?"512.":"1024."} / max(px * 2., 1.)), 0., 7.);
  vec3 c = through(from + d * max(dot(-from, d) - 1.2, 0.), d, mine.x, blur, px > 60. ? 9 : px > 14. ? 5 : 3, .5, mine.y);
  float grey = dot(c, vec3(.4, .4, .2));
  c = mix(vec3(grey), c, 1.35);
  c *= mix(vec3(1.), mix(vec3(1.25, .74, .46), vec3(.72, .92, 1.35), step(.5, mine.z)), .42);
  gl_FragColor = vec4(max(c, 0.) * mine.w * shine * .95, 0.);
}`}));o.frustumCulled=!1,eh.add(o)}var yd=Array.from({length:270},()=>lo().multiplyScalar(Es*.97*Math.cbrt(.004+.996*at()))),C0=yd.flatMap((i,e)=>yd.map((t,n)=>[i.distanceTo(t),n]).sort((t,n)=>t[0]-n[0]).slice(1,4).filter(([,t])=>t>e||at()<.4).map(([,t])=>[i,yd[t],lo()])),th=Ed(_t?4e4:11e4,(i,e,t)=>{let[n,s,r]=C0[Math.floor(at()*C0.length)],o=at()<.26,a=o?0:at(),l=Es*(o?.013:.005+.004*Math.sin(a*Math.PI));$t.lerpVectors(n,s,a).addScaledVector(r,Math.sin(a*Math.PI)*n.distanceTo(s)*.14),$t.x+=Sn()*l,$t.y+=Sn()*l,$t.z+=Sn()*l,$t.length()>Es&&$t.setLength(Es*(.97+.03*at())),$t.toArray(e,i*3);let c=at(),h=o?1:.45,[d,u,f]=o?[1,.72,.42]:c<.55?[.42,.58,1.05]:c<.8?[.8,.42,.95]:[.95,.8,.7];t.set([d*h,u*h,f*h,Es*.0011*(.6+1.6*at()**5)],i*4)}),nh=new kt;nh.add(th.points);var Cd=new Mt(1024,1024,{type:Ht,depthBuffer:!1,generateMipmaps:!0,minFilter:kn,wrapS:qs,wrapT:qs});function U0(){let i=new qt(48,1,.1,5e3);i.position.set(3,14,26),i.lookAt(0,0,0);let e=Ft.high.value;Ft.high.value=1024,ma.shine.value=1.6,pt.setRenderTarget(Cd),pt.clear(),pt.render(eh,i),ma.shine.value=1,Ft.high.value=e}Ri();var Id={en:{title:"Take a Number",handStir:"Stir the sand. Arrow keys move the hand.",handSeek:"Look for the same grain. Arrow keys move, Enter picks one up.",handPull:"Pull. Hold Space or an arrow key.",handRest:"The sand",stir:"Stir it. Nobody else stirs like you.",mine:"This one is yours.",same:"What if somebody else picks the same one? Try it.",more:"There are a few more.",tens:"Every digit makes it ten times as many.",sand:"78 digits. How much sand is that? Pull.",beach:"This beach: 17 digits. Far too little.",earth:"The whole Earth, made of sand: 32 digits.",galaxy:"Every star a sun of sand: 49 digits.",field:"All the stars there are: about 61.",universes:"One such universe for every grain on this coast.",enough:"78. Now it is enough.",nobody:"Somewhere in there is yours. Nobody finds it by searching.",hand:"You have it in your hand. This is called a key.",gave:"Nobody gave it to you. So nobody can take it back.",truth:["","The number with 78 digits is exactly how many of these keys there are. That is about as many as there are atoms in a billion galaxies like ours. So nobody hands them out, and nobody keeps a list.","The sand is counted at half a millimetre a grain, ten billion to a cubic metre, and every star is taken to be as large as the Sun. The dunes and the galaxies are drawn, and the emptiness between them is left out.","Nobody can prove that yours was never drawn before. It is only far less likely than anything you have ever called impossible.","One honest limit: this holds only for real chance. And if you lose such a number, nobody can give you a new one."],drawn:i=>`Your key was real. This device drew it just now, from real chance with your stirring mixed in. It began with ${i} and could have opened a Nostr identity. It was never stored and never sent, and it is gone when you close this.`},de:{title:"Zieh eine Nummer",handStir:"R\xFChr im Sand. Die Pfeiltasten bewegen die Hand.",handSeek:"Such dasselbe Korn. Pfeiltasten bewegen, Enter hebt eins auf.",handPull:"Zieh. Halte die Leertaste oder eine Pfeiltaste.",handRest:"Der Sand",stir:"R\xFChr mal um. So wie du r\xFChrt sonst keiner.",mine:"Das da geh\xF6rt dir.",same:"Und wenn jemand dasselbe nimmt? Versuch es.",more:"Es gibt noch ein paar mehr.",tens:"Jede Stelle macht es zehnmal so viel.",sand:"78 Stellen. Wie viel Sand ist das? Zieh.",beach:"Dieser Strand: 17 Stellen. Viel zu wenig.",earth:"Die ganze Erde aus Sand: 32 Stellen.",galaxy:"Jeder Stern eine Sonne aus Sand: 49 Stellen.",field:"Alle Sterne, die es gibt: ungef\xE4hr 61.",universes:"F\xFCr jedes Korn an dieser K\xFCste so ein Universum.",enough:"78. Jetzt reicht es.",nobody:"Irgendwo da drin liegt deins. Durch Suchen findet das keiner.",hand:"Du hast es in der Hand. So etwas nennt man Schl\xFCssel.",gave:"Niemand hat ihn dir gegeben. Also kann ihn auch niemand zur\xFCckverlangen.",truth:["","Die Zahl mit den 78 Stellen sagt genau, wie viele solche Schl\xFCssel es gibt. Das sind ungef\xE4hr so viele wie Atome in einer Milliarde Galaxien wie unserer. Darum muss sie niemand vergeben, und niemand f\xFChrt eine Liste.","Gerechnet ist mit K\xF6rnern von einem halben Millimeter, zehn Milliarden in einem Kubikmeter, und jeder Stern gilt als so gro\xDF wie die Sonne. D\xFCnen und Galaxien sind gezeichnet, und die Leere dazwischen fehlt.","Beweisen kann keiner, dass deine Zahl noch nie gezogen wurde. Es ist nur viel unwahrscheinlicher als alles, was du je unm\xF6glich genannt hast.","Und ehrlich: Das gilt nur bei echtem Zufall. Und wenn du so eine Zahl verlierst, gibt dir niemand eine neue."],drawn:i=>`Dein Schl\xFCssel war echt. Dieses Ger\xE4t hat ihn eben gezogen, aus echtem Zufall, und dein R\xFChren steckt mit drin. Er begann mit ${i} und h\xE4tte zu einer Nostr-Identit\xE4t gepasst. Er wurde nie gespeichert und nie verschickt, und wenn du das hier schlie\xDFt, ist er weg.`}};vn();vn();Ri();var F0=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Ts(i,e){let t=Math.hypot(i,e),n=(s,r)=>(.5+.5*Math.sin((i*.92+e*.38)*s+r*Math.sin((e*.9-i*.3)*s*.55+1.3)))**1.7;return 2.6*Math.sin(i*.083+e*.031+.6+.8*Math.sin(e*.05))+1.6*Math.sin(e*.112-i*.04+1.9)+26*F0(30,260,t)*n(.0137,1.4)+130*F0(260,1700,t)*n(.0029,1.9)}var O1=`
float ridge(vec2 p, float k, float bend){ return pow(.5 + .5 * sin((p.x * .92 + p.y * .38) * k + bend * sin((p.y * .9 - p.x * .3) * k * .55 + 1.3)), 1.7); }
float hill(vec2 p){
  float r = length(p);
  return 2.6 * sin(p.x * .083 + p.y * .031 + .6 + .8 * sin(p.y * .05)) + 1.6 * sin(p.y * .112 - p.x * .04 + 1.9)
    + 26. * smoothstep(30., 260., r) * ridge(p, .0137, 1.4) + 130. * smoothstep(260., 1700., r) * ridge(p, .0029, 1.9);
}`,Ki={...Ft,eye:{value:new k},back:{value:new rt},turned:{value:new Le},small:{value:.001},there:{value:1},low:{value:Ts(0,0)},ahead:{value:new Pe(0,-1)},deep:{value:null}},O0=new nt({depthTest:!1,depthWrite:!1,uniforms:Ki,vertexShader:ri,fragmentShader:`precision highp float;
varying vec2 uv_;
${bn}${O1}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float small, there, low; uniform vec2 ahead; uniform sampler2D deep;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  vec3 sky = vec3(.020, .030, .075) * exp(-max(d.y, 0.) * 11.) + vec3(.09, .045, .02) * exp(-max(d.y, 0.) * 26.) * (.3 + .7 * max(dot(normalize(d.xz), normalize(sun.xz)), 0.));
  float t = 0., last = 0.; bool isHit = false;
  for (int i = 0; i < ${_t?48:80}; i++) {
    vec3 p = eye + d * t;
    float over = p.y - (hill(p.xz) - low);
    if (over < .0015 * t + .02) { isHit = true; break; }
    if (d.y > 0. && p.y > 170.) break;
    last = t; t += max(over * .55, .003 * t + .05);
    if (t > 14000.) break;
  }
  if (!isHit) { gl_FragColor = vec4(sky * there, 1.); return; }
  vec3 p = eye + d * t;
  float e = max(.6, t * small * 3.);
  vec3 n = normalize(vec3(hill(p.xz - vec2(e, 0.)) - hill(p.xz + vec2(e, 0.)), 2. * e, hill(p.xz - vec2(0., e)) - hill(p.xz + vec2(0., e))));
  float graze = max(dot(n, -d), .05);
  // The shadow of the next hill.
  float light = 1.;
  for (int i = 1; i < 16; i++) {
    float s = (3. + .02 * t) * pow(1.42, float(i));
    vec3 q = p + sun * s;
    light = min(light, .5 + 7. * (q.y - (hill(q.xz) - low)) / s);
  }
  light = smoothstep(0., 1., light) * smoothstep(-.02, .5, dot(n, sun));
  vec2 aside = vec2(-ahead.y, ahead.x);
  vec2 wide = max(vec2(t * small / graze, t * small) * 2.0, 1.05);
  float level = log2(wide.y / 1.05), part = fract(level);
  // Whole countries of one colour, as clouds of gas have.
  float blue = smoothstep(.36, .64, n2(p.xz * .00085 + .2) * .6 + n2(p.xz * .0051) * .4);
  vec3 u = vec3(0.);
  for (int i = 0; i < 2; i++) {
    vec2 cell = 1.05 * exp2(floor(level) + float(i)) * vec2(clamp(floor(wide.x / wide.y + .5), 1., 9.), 1.);
    vec2 q = vec2(dot(p.xz, ahead), dot(p.xz, aside)) / cell; q.x += .5 * mod(floor(q.y), 2.);
    vec2 id = floor(q);
    float a = hash(id), b = hash(id + 11.3), g = hash(id + 5.7);
    vec2 g_ = abs(fract(q) - .5); float inside = smoothstep(.5, .3, max(g_.x, g_.y));
    vec2 f = fract(q) - .5 - (vec2(b, g) - .5) * .5;
    vec3 hue = mix(vec3(1.35, .78, .40), vec3(.34, .62, 1.6), step(mix(.72, .22, blue), b)); hue = mix(hue, vec3(1.1, .40, 1.3), step(.9, g));
    float twinkle = .75 + .25 * sin(time * (1. + 2. * g) + b * 50.);
    u += hue * exp(-dot(f, f) * 13.) * inside * (.07 + .34 * a * a + 11. * pow(a, 20.) * twinkle) * (i == 0 ? 1. - part : part);
  }
  vec3 mist = texture(deep, p.xz * .00105).rgb * .5 + texture(deep, p.xz * .0047 + .3).rgb * .3;
  vec3 base = mix(vec3(.40, .22, .11), vec3(.09, .16, .42), blue);
  vec3 c = (u * 1.2 + base * .06 + mist * .16) * (.04 + 1.25 * light);
  c += base * pow(1. - graze, 3.) * light * .22;
  float haze = 1. - exp(-t / 5200.);
  c = mix(c, sky * 1.6, haze);
  gl_FragColor = vec4(c * there, 1.);
}`});function B0(i,e){Ki.eye.value.copy(Ve.position),Ki.back.value.copy(Ve.projectionMatrixInverse),Ki.turned.value.setFromMatrix4(Ve.matrixWorld),Ki.small.value=2*Math.tan(Ve.fov*Math.PI/360)/i,Ki.ahead.value.set(-e.x,-e.z).normalize()}Jr();Ri();var Pd=8e-4,Nn=_t?3e3:4600,ze=Km(Nn),dn=io(Nn,{isShading:!0}),G0=new kt;G0.add(dn.group);mt.deep.value=Ki.deep.value=Cd.texture;var Me={q:-1.35,speed:0,turn:0,tip:0,key:1,palm:0,others:0,open:.02,day:1,dry:0,lamp:0,sharp:0,aim:new k(0,3,0)},ar=[[-2.7,34,14,0],[-1.35,27,14,0],[-.45,56,6,0],[.45,58,-10,2],[1.15,38,-22,0],[2.3,30,-30,0],[3.4,38,-36,0],[4.7,50,-40,-3],[6.2,58,-54,-4],[7.3,57,-66,0],[8,34,-62,0],[9,18,-58,-8],[11,16,-66,-6],[12.2,20,-76,0],[13.25,46,-88,6],[14.6,26,-100,8],[16.6,22,-108,4],[17.6,25,-88,0],[18.35,21,-62,0],[19.05,10.5,-44,0],[20,9,-40,0]];function B1(i){let e=1;for(;e<ar.length-1&&ar[e][0]<i;)e++;let[t,n]=[ar[e-1],ar[e]],s=ar[Math.max(0,e-2)],r=ar[Math.min(ar.length-1,e+1)],o=n[0]-t[0],a=rn((i-t[0])/o);return[1,2,3].map(l=>{let c=(n[l]-t[l])/o,h=s===t?c:(n[l]-s[l])/(n[0]-s[0]),d=r===n?c:(r[l]-t[l])/(r[0]-t[0]);return(2*a**3-3*a*a+1)*t[l]+(a**3-2*a*a+a)*o*h+(3*a*a-2*a**3)*n[l]+(a**3-a*a)*o*d})}var Ii=new k,ih=Math.PI/180,W0=new kt,z0=58,Ud=_t?9500:14e3,ga=io(Ud,{finest:_t?1:2});W0.add(ga.group);var k0=[Math.sin(-100*Math.PI/180),Math.cos(-100*Math.PI/180)];{let i=Dn(31),e=Ts(0,0);for(let t=0;t<Ud;t++){let n=i()<.4,s=Math.sqrt((t+.5)/Ud)*z0,r=t*2.399963,o=Math.cos(r)*s+(i()-.5)*.7,a=Math.sin(r)*s+(i()-.5)*.7,l=(.44+.2*i())*(1+s*.004),c=Math.hypot(o,a),h=(o*k0[0]+a*k0[1])/(c||1);(s<1.05||c<3.4&&h>.5||i()<Math.max(0,(s/z0-.6)/.4)**1.5)&&(l=0);let[u,f]=[(Ts(o+.1,a)-Ts(o-.1,a))/.2,(Ts(o,a+.1)-Ts(o,a-.1))/.2],x=rn(((.8*u+.36+.48*f)/Math.hypot(u,1,f)-.02)*1.75,.06,1);ga.at.set([o,Ts(o,a)-e+(n?-.75:i()*.5),a],t*3),new nn(i()-.5,i()-.5,i()-.5,i()-.5).normalize().toArray(ga.turn,t*4),ga.about.set([l,i(),(n?.3:.65+.35*i())*x,i()],t*4)}}var xa=io(3,{finest:9,isOne:!0}),q0=new kt;q0.add(xa.group);xa.about.set([.52,.31,1,.3,0,0,0,0,0,0,0,0]);xa.at.set([0,0,0,0,-999,0,0,-999,0]);var X0=d0(xa),Y0=new kt;Y0.add(X0.group);var Fd=!1,Z0=()=>Fd=!1,As=new qt,H0=new Bo,Pi=new k;function z1(){As.copy(Ve,!1),As.matrixWorldInverse.copy(Ve.matrixWorldInverse)}function Od(i,e){H0.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),As);let{origin:t,direction:n}=H0.ray,s;for(let r=11;r>=0;r-=.5){let o=(r-t.y)/n.y;if(o<0)return;if(Pi.copy(n).multiplyScalar(o).add(t),s={x:Pi.x,z:Pi.z},Math.hypot(Pi.x,Pi.z)<26&&ze.top(Pi.x,Pi.z,.8).y>=r)return s}return s}function _a(i){return Pi.copy(i).project(As),{x:(Pi.x+1)*.5*innerWidth,y:(1-Pi.y)*.5*innerHeight}}var lr={right:new k,up:new k,back:new k,middle:new k,half:1};function Bd(){As.matrixWorld.extractBasis(lr.right,lr.up,lr.back),lr.middle.set(0,25.5,0);let i=As.position.distanceTo(lr.middle);return lr.half=i*Math.tan(As.fov*ih/2)*As.aspect,lr}var V0=(i,e,t)=>i/e*Ve.projectionMatrix.elements[5]*.5*t,Ld=new k,Dd=new k,Nd=new k;function zd(i,{W:e,H:t,ratio:n}){let{q:s}=Me,r=t*n,[o,a,l]=B1(s),[c,h]=[(o+Me.tip)*ih,(a+Me.turn)*ih];Ii.set(Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c));let d=10**s,u=l*ih;s<1.6&&!Fd&&(f0(dn),Fd=!0),Dd.set(0,-gd*$e((s-6.7)/.6),0);let f=$e((s-5.4)/1.5)*(1-$e((s-7.7)/1.1))*.92;ad(s<3.4||s>5.4&&s<12.5||s>16.2),St.open.value=0;let x=10**(s-13.1);if(s>13.6&&th.spread(Math.PI*V0(Es,x,r)**2),s>13.6&&s<19.2&&(Ai(Ii,Ld,x,u),th.uniforms.shine.value=$e((s-14.4)/1.4)*(s>17.6?1-$e((s-18.1)/.9):1)*3.4,s<16.5&&Gn(nh)),s>12.2&&s<17.6&&(Ai(Ii,Nd.copy(wd).multiplyScalar(1-yn((s-11.9)/1.3)),x,u),ma.shine.value=$e((s-12.3)/.9)*(1-$e((s-16.2)/1.1))*Hn(1,.62,$e((s-13.3)/.8)),Gn(eh)),s>10.6&&s<16.4&&(Ai(Ii,Nd.copy(wd).multiplyScalar(1-yn((s-11.9)/1.3)),x,u),or.there.value=(.12*$e((s-10.9)/1.1)+.88*$e((s-11.9)/1.2))*(1-$e((s-15.4)/.9)),D0(),sa(L0),pa.uniforms.shine.value=or.there.value*1.1,pa.spread(Math.PI*.5*V0(.51,x,r)**2),Gn(Rd)),s>5.4&&s<13.3){Ai(Ii,Dd,d,u,f);let M=1-$e((s-11.8)/1.3);Td.uniforms.shine.value=M*$e((s-5.6)/1.6)*.95,Ad.key.value=(1-$e((s-11.5)/1))*$e((s-7.6)/.6),fa.visible=s<12.5,Gn(Qc)}if(mt.within.value=0,s>-1.2&&s<9.8&&(Ai(Ii,Dd,d,u,f),y0(r),Mn.key.value=Me.day,Mn.there.value=$e((s+1.15)/.75),Mn.dry.value=Me.dry,Mn.alone.value=1,Mn.lamps.value=1,sa(v0)),s<3.4&&(ys.scale.setScalar(.01/Pd),Ai(Ii,Nd.copy(Me.aim).multiplyScalar(1-$e((s+1.2)/1.2)),d/Pd,u),Ve.near=Math.min(Ve.near,3),Ve.updateProjectionMatrix(),z1(),ra.there.value=Me.palm,ra.eye.value.copy(Ve.position),ra.warm.value.set(.024,.55,.016,Me.lamp),mt.eye.value.copy(Ve.position),mt.key.value=Me.key,ys.one&&(ys.one.visible=s>-1),dn.group.visible=$0.visible=s<1.25,s<1.25&&dn.sort(Ve,r),dt.isShown&&(dt.grains.sort(Ve,r),Gn(dt.scene)),Gn(Me.palm>.001?kd:G0,!dt.isShown),St.open.value=Me.open*(1-$e((s+.9)/.9)),St.sharp.value=d/Pd,St.open.value*=Me.sharp?.7:Me.lamp?.45:1,St.near.value=Ve.near,St.far.value=Ve.far),s>16.2){let M=x/(Es*2),g=$e((s-16.65)/1.2);Ai(Ii,Ld,M,u),Ki.there.value=$e((s-17.8)/.5),s>17.8&&(B0(r,Ii),sa(O0)),mt.within.value=1;let m=mt.hasShadow.value;mt.hasShadow.value=0,mt.eye.value.copy(Ve.position),mt.key.value=g,mt.fill_.value=g,mt.thin.value=$e((s-17.95)/.7),s>16.65&&mt.thin.value<1&&(ga.sort(Ve,r),Gn(W0)),mt.thin.value=0,xa.sort(Ve,r);let v=$e((s-17.5)/.8);X0.uniforms.shine.value=$e((s-15.9)/.9)*(1-v),v>0&&(mt.key.value=mt.fill_.value=v,Gn(q0,!1)),v<1&&Gn(Y0,!1),mt.hasShadow.value=m,mt.fill_.value=1,St.open.value=.016*$e((s-17.2)/1)*(1-$e((s-18.7)/.8)),St.sharp.value=M,St.near.value=Ve.near,St.far.value=Ve.far}s>=16.5&&s<19&&(Ai(Ii,Ld,x,u),ld(),Gn(nh,!1)),St.rush.value=rn(1-10**(-Math.abs(Me.speed)/55),0,.5),qc.shape.value=e/t,cd(i)}var kd=new kt;kd.add(pd);var $0=dn.group.clone(!0);kd.add($0);var hr=document.querySelector("#hand"),De=zm({step:Y1,draw:i=>qd&&zd(i,De),resize:od}),qd=!1,Pt="open",k1={stir:"handStir",seek:"handSeek",fall:"handPull",number:"handPull"},eg={},tg=()=>hr.setAttribute("aria-label",eg[k1[Pt]??"handRest"]??""),Kt=Xm(De,We,Id,(i,e)=>(eg=e,tg())),Li=i=>{Pt=i,tg()},Vd=620,Hd=new Int16Array(await(await fetch("heap.bin")).arrayBuffer());for(let i=0;i<Nn;i++)ze.lay(i,Hd[i*3]/512,Hd[i*3+1]/512,Hd[i*3+2]/512);ze.step(1/60);ze.openUp([...Array(Nn).keys()]);function oh(i=ze.changed){for(let e of i){let t=ze.isIn[e]?0:-9999;for(let n=0;n<3;n++)dn.at[e*3+n]=ze.at[e*3+n];dn.at[e*3+1]+=t;for(let n=0;n<4;n++)dn.turn[e*4+n]=ze.turn[e*4+n];dn.about[e*4]=ze.size[e],dn.about[e*4+2]=ze.open[e]}i.length&&Z0()}var cr=[...Array(Nn).keys()],fn={x:0,y:0,isDown:!1,isHere:!1,fast:0,moved:0},lt={x:0,z:0,isOn:!1,long:0},Cs=0,Is=0,Rs,ya={bytes:is(crypto.getRandomValues(new Uint8Array(32))),count:0};function ah(...i){ya.bytes=is(tn(ya.bytes,new Uint8Array(new Float64Array([...i,performance.now()]).buffer))),ya.count++}hr.addEventListener("pointerdown",i=>{hr.setPointerCapture?.(i.pointerId),Object.assign(fn,{x:i.clientX,y:i.clientY,isDown:!0,isHere:!0}),ah(i.clientX,i.clientY),Rs={x:i.clientX,y:i.clientY}});hr.addEventListener("pointermove",i=>{let[e,t]=[i.clientX-fn.x,i.clientY-fn.y];(i.pointerType!=="mouse"||Pt==="stir")&&(fn.isHere=!0),ah(i.clientX,i.clientY,i.pressure),fn.isDown&&(Pt==="number"&&(Is-=e/X1()),Pt==="fall"&&(Cs+=Math.hypot(e,t)/Math.min(innerWidth,innerHeight)*5)),fn.x=i.clientX,fn.y=i.clientY});for(let i of["pointerup","pointercancel"])hr.addEventListener(i,e=>{fn.isDown=!1,e.pointerType!=="mouse"&&(fn.isHere=!1)});hr.addEventListener("wheel",i=>{Pt==="number"&&(Is+=(i.deltaX+i.deltaY)*.006),Pt==="fall"&&(Cs+=Math.abs(i.deltaY)*.004)},{passive:!0});var lh=new Set;addEventListener("keydown",i=>{i.target!==hr&&i.target!==document.body||/^(Arrow|Enter$| $)/.test(i.key)&&(i.preventDefault(),lh.add(i.key),ah(i.key.charCodeAt(0),De.time),i.key==="Enter"&&Pt==="seek"&&(Rs=_a(new k(lt.x,ze.top(lt.x,lt.z).y,lt.z))))});addEventListener("keyup",i=>lh.delete(i.key));addEventListener("blur",()=>lh.clear());var wn=i=>lh.has(i)?1:0,J0=0,ft={grain:-1,key:void 0,first:""},Ot={grain:-1,light:0,at:new k},jt={value:0,wanted:0},rh=0,ba=new k(0,19,0);function H1(i){let e=Pt==="stir",[t,n,s]=[lt.x,lt.z,!1],[r,o]=[wn("ArrowRight")-wn("ArrowLeft"),wn("ArrowDown")-wn("ArrowUp")];if(r||o)t+=r*i*26,n+=o*i*26,s=!0,De.touched();else if(fn.isHere&&(e||fn.isDown)){let x=Od(fn.x,fn.y);x&&(t=x.x,n=x.z,s=!0)}else if(e&&De.idle>9.5){J0+=i;let x=J0*1.15;t=Math.sin(x*1.7)*9.5+Math.sin(x*.63)*2,n=Math.sin(x*2.6+.8)*6.5,s=!0,ah(t,n)}let a=Math.hypot(t,n);a>21&&(t*=21/a,n*=21/a);let[l,c]=[t-lt.x,n-lt.z],h=Math.hypot(l,c),d=70*i,u=lt.isOn&&h>d?d/h:1;lt.x+=l*u,lt.z+=c*u;let f=lt.isOn?h*u:0;if(lt.isOn=s,e&&s){lt.long+=f;let x=ze.top(lt.x,lt.z,1.6).y;if(lt.y=vs(lt.y??x,x,i,9),Object.assign(ze.hand,{x:lt.x,y:lt.y+.35,z:lt.z,r:f>.004?2.7:0}),f>.02)for(let M of ze.changed)Math.hypot(ze.at[M*3]-lt.x,ze.at[M*3+1]-lt.y,ze.at[M*3+2]-lt.z)<4&&Math.random()<i*5&&Qt[M]<.4&&(Qt[M]=.55+.45*Math.random(),Math.random()<.35&&Ci.spark(Math.random(),.07,lt.x/24))}else ze.hand.r=0}var Qt=new Float32Array(Nn),Qi=[{q:1.72,say:"beach",chord:"open",open:900},{q:7.24,say:"earth",chord:"warm",open:1100},{q:12.98,say:"galaxy",chord:"lift",open:1500},{q:14.02,say:"field",chord:"hope",open:2100},{q:18.45,say:"universes",chord:"home",open:2600}],ai=0,Ma=0,V1=0,G1=i=>i<0?.62:i<1.5?.85:i<6.2?1.3:i<8.3?.72:i<9?.5:i<9.3?1:i<10.8?.62:i<12.4?1.7:i<14.4?.75:i<15.9?1.15:i<17.9?.5:.7;function W1(i){(wn(" ")||wn("ArrowDown")||wn("ArrowUp")||wn("ArrowRight")||wn("ArrowLeft")||wn("Enter"))&&(Cs+=i*2.2,De.touched()),Cs=Math.min(2.6,Cs)*Math.exp(-i*1.5);let t=Qi[ai];if(!t)return;let n=t.q-Me.q,s=Math.min(G1(Me.q)*(1+Cs*.9),Math.max(0,n)*1.7+.03);n<.12&&!t.isSaid&&(t.isSaid=!0,Ma=0,Kt.say(t.say,{seconds:3.4}),We.mood(t.chord,{loud:.62,open:t.open,seconds:1.4}),We.thump({note:33+ai*2,loud:.5,seconds:2.2})),t.isSaid&&(Ma+=i,s=.035,Ma>(ai===1?5:Cs>.7?1.7:4.1)&&ai<Qi.length-1&&(ai++,Kt.hush())),Me.speed=vs(Me.speed,s,i,t.isSaid?2.4:1.8),q1(i)}function q1(i){let e=Math.floor(Me.q*3);Me.q+=Me.speed*i,Math.floor(Me.q*3)!==e&&Math.abs(Me.speed)>.12&&Ci.step(V1++,Me.speed)}var X1=()=>{let{half:i}=Bd();return innerWidth/2/i*$i},K0=0,Gd=0;function Y1(i,e){if(Ft.time.value=e,Gd=i,!qd)return;jt.value=vs(jt.value,jt.wanted,i,1.6),Me.key=jt.value,Me.dry=Math.max($e((Me.q-7.45)/.4),Pt==="fall"&&Qi[1].isSaid?$e((ai===1?Ma-1.5:9)/2.6):0),fn.fast*=Math.exp(-i*4);let t=Pt!=="fall"&&Pt!=="home"&&Pt!=="in",n=fn.isHere&&t&&!Ut?(fn.x/innerWidth-.5)*5:0;if(Me.turn=vs(Me.turn,n+(Ut?0:Math.sin(e*.13)*1.6),i,1.2),Me.tip=vs(Me.tip,Ut?0:Math.sin(e*.17+1)*.7,i,1.2),Pt==="stir"||Pt==="seek"?H1(i):ze.hand.r=0,Me.q<.5&&Pt!=="in"&&Pt!=="home"){ze.step(Math.min(i,1/40)),ze.moving&&oh(),Ci.sand(ze.knocks,ze.energy,i,lt.x/30);for(let s=0;s<Nn;s++){let r=dn.glow[s],o=(s===ft.grain,Qt[s]);Math.abs(r-o)>.002&&(dn.glow[s]=vs(r,o,i,o>r?14:5)),Pt==="stir"&&Qt[s]>0&&(Qt[s]=Math.max(0,Qt[s]-i*.05))}}if(rh>0)for(let s=0;s<Math.ceil(Vd*i/1.5)&&rh>0;s++){let r=Nn-rh--,o=Math.random()*6.283,a=Math.sqrt(Math.random())*2.2;ze.put(r,ba.x+Math.cos(o)*a,ba.y+(Math.random()-.5)*3,ba.z+Math.sin(o)*a,Math.cos(o)*a*2.4,3-Math.random()*14,Math.sin(o)*a*2.4),Qt[r]=0,dn.glow[r]=1}if(Ot.grain>=0&&Ot.at.set(ze.at[Ot.grain*3],ze.at[Ot.grain*3+1]+.3,ze.at[Ot.grain*3+2]),mt.flame.value.set(Ot.at.x,Ot.at.y,Ot.at.z,Ot.light),Pt==="fall"&&W1(i),Pt==="number"){De.idle>2.2&&(Is+=i*9.5);let s=wn("ArrowRight")-wn("ArrowLeft")+wn(" ")+wn("Enter");s&&(Is+=s*i*12,De.touched()),Is=rn(Is,-.4,ws.length+2.5),dt.at=vs(dt.at,Is,i,7);let r=Math.round(dt.at);r!==K0&&r>=0&&r<ws.length&&(We.note("grain",50+Number(ws[r])*2+12,{loud:.15,wet:.7,pan:.1}),We.note("wood",50+Number(ws[r])*2,{loud:.05,wet:.5})),K0=r}dt.isShown&&(Pt!=="number"&&(dt.fallen+=i),dt.fallen>2.6?dt.isShown=!1:_0(Bd(),e)),Ci.fall(Ut?0:Me.speed,Me.q),De.still&&Object.assign(Me,De.still)}function ng(){do ft.key=is(tn(ya.bytes,crypto.getRandomValues(new Uint8Array(32))));while(!Hf.utils.isValidSecretKey(ft.key));ft.first=hi(ft.key).slice(0,4),ft.person=hi(qf.getPublicKey(ft.key));for(let i of Object.values(Id))i.truth_[0]=i.drawn(ft.first)}var ig=()=>{let[i,e]=[-1,-1e9],t=new k;for(let n=0;n<Nn;n++){if(!ze.isIn[n]||(t.fromArray(ze.at,n*3),Math.hypot(t.x,t.z)>11||t.y<2.5))continue;let s=ze.top(t.x,t.z,.5).grain===n?0:-8,r=(ft.key[n%32]*7+n*13)%97/97,o=s+ze.open[n]*4+r*3+t.z*.12-Math.abs(t.x)*.1;o>e&&(e=o,i=n)}return i};async function va(i,e,t=yn){let n=Me.q,s=n;await De.during(e,r=>{Me.q=Hn(n,i,t(r)),Me.speed=0,s=Me.q})}async function sh(i,e){let t=Me.aim.clone();await De.during(e,n=>Me.aim.lerpVectors(t,i,yn(n)))}async function j0(i){let{light:e}=(await Promise.resolve().then(()=>(Ri(),o0))).look;await De.during(.5,t=>e.value=1-$e(t)),Me.q=i,Me.speed=0,await De.during(.7,t=>e.value=$e(t))}var sg={async open(){for(let i=Nn-Vd;i<Nn;i++)ze.isIn[i]=0;oh(cr),Me.q=-1.27,Me.palm=0,Me.aim.set(0,3.4,0),jt.value=0,jt.wanted=.16,We.mood("alone",{loud:.35,open:380}),Ot.at.copy(ba),De.during(3.4,i=>Ot.light=34*$e((i-.45)/.5)),await Vm(De,{to:()=>({..._a(ba),size:46}),hold:.7,seconds:1.5}),rh=Vd,jt.wanted=1,We.air({from:6e3,to:2600,seconds:1.8,loud:.12}),[62,69,74,78].forEach((i,e)=>We.note("glass",i,{late:e*.09,loud:.12,wet:.9})),await De.during(2.4,i=>Ot.light=34*(1-$e(i/.75))),Ot.light=0},async stir(){Li("stir"),De.touched(),lt.long=0,We.mood("night",{loud:.4,open:520,seconds:4}),await De.until(()=>lt.long>14,1.6),Kt.say("stir",{seconds:4.4});let i=De.time;await De.until(()=>lt.long>150||De.time-i>13&&lt.long>60,40),Li("choose"),Kt.hush(),ng(),await De.until(()=>ze.moving<40,1.2),ft.grain=ig();let e=cr.filter(r=>Qt[r]>.03&&r!==ft.grain);for(let r=0;e.length<220&&r<4e3;r++){let o=Math.floor(Math.random()*Nn);ze.open[o]>.6&&o!==ft.grain&&!e.includes(o)&&e.push(o)}for(let r of[...e,ft.grain])Qt[r]=1;jt.wanted=.22,We.mood("tense",{loud:.45,open:700,seconds:1}),Ci.spark(0,.2),await De.wait(.7);for(let r=1;e.length;r++){let o=e.filter(()=>Math.random()<.5);for(let a of e)o.includes(a)||(Qt[a]=0);if(e=e.length>3?o:[],!e.length)for(let a of cr)a!==ft.grain&&(Qt[a]=0);Ci.spark(r/8,.2,(r%2?1:-1)*.3),await De.wait(.27+r*.02)}Ot.grain=ft.grain,Qt[ft.grain]=.62;let[t,n,s]=[0,1,2].map(r=>ze.at[ft.grain*3+r]);We.mood("warm",{loud:.55,open:1e3,seconds:1.6}),We.note("bowl",50,{loud:.22,wet:1}),De.during(1.6,r=>Ot.light=2.6*$e(r)),sh(new k(t,n,s),3),Kt.say("mine",{seconds:3.6}),await va(-2.02,3.4),await De.wait(2.2)},async seek(){De.during(1.4,t=>Ot.light=2.6*(1-$e(t))),Qt[ft.grain]=0,jt.wanted=1,We.mood("dark",{loud:.5,open:520,seconds:2}),sh(new k(0,3,0),2.6),await va(-1.37,2.4),Ot.grain=-1,Li("seek"),De.touched(),Rs=void 0,Kt.say("same",{seconds:5});let i=0,e=0;for(;i<4;){let t=await De.until(()=>Rs||De.idle>7&&De.time>e,30),n=Rs&&Od(Rs.x,Rs.y);if(Rs=void 0,!t&&!n)continue;n||(n={x:Math.sin(i*2.4+1)*7,z:3+Math.cos(i*1.7)*4});let{grain:s}=ze.top(n.x,n.z,1.5);if(e=De.time+1.3,s<0)continue;if(i++,crypto.getRandomValues(new Uint8Array(32)).every((o,a)=>o===ft.key[a]))throw new Error("This will not happen");$1(s,i)}await De.wait(1.3),Li("rest"),await Kt.say("more",{seconds:2.6})},async number(){await dt.prepare(),Me.sharp=1,Object.assign(dt,{at:-2.2,fallen:0,isShown:!0}),Is=Ut?0:-.4,jt.wanted=1,We.mood("night",{loud:.5,open:900,seconds:2}),We.air({from:900,to:6e3,seconds:1.6,loud:.1}),Li("number"),De.idle=.9,await Promise.all([va(-1.12,1.6),sh(new k(0,19.5,0),1.6)]),await De.until(()=>dt.at>7,30),Kt.say("tens",{seconds:3.6}),await De.until(()=>dt.at>ws.length+1.2,60),Li("rest"),dt.isShown=!1},async fall(){if(Me.sharp=0,sh(new k(0,3,0),2.4),De.during(1.2,i=>Me.palm=$e(i)),Kt.say("sand",{seconds:3.6}),await va(-1.32,2.2),Li("fall"),We.mood("night",{loud:.5,open:700,seconds:2}),Cs=0,Ut)for(let[i,{q:e,say:t,chord:n,open:s}]of Qi.entries())await j0(e),We.mood(n,{loud:.6,open:s,seconds:1.4}),await Kt.say(t,{seconds:3.4}),ai=i;else await De.until(()=>ai===Qi.length-1&&Qi[ai].isSaid&&Ma>4.2)},async turn(){Li("turn"),Kt.hush();let i=Me.q;Kt.say("enough",{seconds:3}),We.mood("home",{loud:.7,open:3200,seconds:2}),Ut?await De.wait(4):await De.during(4.6,e=>(Me.q=Hn(i,19.05,yn(e)),Me.speed=0)),We.hush(1.2),await De.wait(1.6),await Kt.say("nobody",{seconds:4.6}),Ci.quiet(),await De.wait(1.6)},async in(){Li("in");for(let i of cr)i!==ft.grain&&(ze.isIn[i]=0);if(ze.size[ft.grain]=.72,ze.lay(ft.grain,.3,.6,.2),ze.open[ft.grain]=1,oh(cr),dn.glow.fill(0),dn.glow[ft.grain]=Qt[ft.grain]=1,Me.palm=1,jt.value=jt.wanted=.62,Me.aim.set(.3,.6,.2),Ot.grain=ft.grain,Ot.light=0,Me.lamp=1,Ut)Me.day=.16,jt.value=jt.wanted=.13,await j0(-.45);else{let i=Me.q,e=-.45;We.air({from:120,to:5200,seconds:3.4,loud:.34,attack:1.2,q:.5,wet:.8}),We.thump({note:26,loud:.9,seconds:2.4});let t=i;await De.during(4.9,s=>{let r=Z1(s),o=Hn(i,e,r);Me.speed=Gd>0?(o-t)/Gd:0;let[a,l]=[Math.floor(t*2),Math.floor(o*2)];a!==l&&We.note("grain",100-Math.round((i-o)/(i-e)*50),{loud:.09+.08*Math.sin(s*3.1),pan:Math.sin(l*2.1)*.7,wet:1}),Me.day=Hn(1,.16,$e((s-.42)/.4)),jt.value=jt.wanted=Hn(.62,.13,$e((s-.42)/.4)),t=Me.q=o}),Me.speed=0}Ci.quiet()},async home(){Li("home"),We.note("grain",74,{loud:.4,wet:1}),We.note("bowl",38,{loud:.3,wet:1}),va(-1.08,16,i=>Oc(i)),await De.wait(1.1),We.mood("home",{loud:.42,open:900,seconds:3}),Ci.theme(),await Kt.say("hand",{seconds:4.4}),await De.wait(1.4),await Kt.say("gave",{seconds:5}),await De.wait(.6),await Kt.end({from:()=>({..._a(Ot.at),size:26})})}};function Z1(i){return i<.13?.5*.13*(i/.13)**2*1.35:(()=>{let t=.08775000000000001,n=(i-.13)/(1-.13);return t+(1-t)*(1-(1-n)**3.1*(1+0*n))})()}async function $1(i,e){ze.put(i,ze.at[i*3],ze.at[i*3+1]+.2,ze.at[i*3+2],(Math.random()-.5)*6,26,7),Qt[i]=.75,We.note("grain",81-e*2,{loud:.2,wet:.7}),await De.wait(.42),Qt[i]=0,We.note("wood",57-e*2,{loud:.2,wet:.4})}for(let[i,e]of[N0,U0].entries())e(i);Mn.person.value=await g0;dt.scene.visible=!0;qd=!0;for(let i of[-1.3,1,7.4,12,13.6,16.9,18.4])Me.q=i,Me.palm=1,zd(.01,{W:64,H:64,ratio:1});Me.palm=0;Me.q=-1.27;var co=["open","stir","seek","number","fall","turn","in","home"],Wd={stir:"stir",number:"number",fall:"fall",beach:"turn",hand:"in"},ji;function Q0(i){Wm();for(let e of cr)ze.isIn[e]=1;i!=="stir"&&(ng(),ft.grain=ig()),oh(cr),dt.isShown=!1,Object.assign(Me,{palm:i==="stir"||i==="number"?0:1,q:i==="turn"||i==="in"?Qi.at(-1).q:-1.27,lamp:0,day:1,sharp:0,speed:0}),i==="in"&&(Me.q=19.05),Me.aim.set(0,3.4,0),Object.assign(Ot,{grain:-1,light:0}),jt.wanted=jt.value=1,Qt.fill(0),ai=0;for(let e of Qi)e.isSaid=!1}async function J1(){let i=0;ji&&(i=co.indexOf(ji),Q0(ji),ji=void 0);for(let e=i;e<co.length;e++){let[t]=Object.entries(Wd).find(([,n])=>n===co[e])??[];t&&e>i&&globalThis.ascent?.bookmark(t).catch(console.warn),De.act=co[e],await sg[co[e]](),ji&&(e=co.indexOf(ji)-1,Q0(ji),ji=void 0)}}globalThis.ascent?.onSpot?.(i=>Object.hasOwn(Wd,i)&&(ji=Wd[i]));globalThis.film=Object.assign(De,{now:Me,heap:ze,finger:lt,mine:ft,stops:Qi,words:Kt,number:dt,pool:ya,acts:sg,toScreen:_a,renderer:pt,state:()=>({act:Pt,scene:De.act,q:Me.q,speed:Me.speed,stirred:lt.long,stop:ai,at:dt.at,isOver:!!Kt.isOver,hasKey:!!ft.key}),isReady:!0});De.start();J1();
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
