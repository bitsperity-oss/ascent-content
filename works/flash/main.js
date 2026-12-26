await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var jt=["ripple","crust","page","token","drizzle"];var $t={de:{question:"Wann passt kein Brot mehr in den Kanal?",simple:"Ein Lightning-Kanal teilt einen festen Betrag zwischen zwei Seiten auf. Wenn Ida Brot kauft, w\xE4chst der Anteil des B\xE4ckers und Idas Anteil schrumpft.",detail:"Liegt schon alles auf der Seite des B\xE4ckers, kann er \xFCber diesen Kanal vorerst nichts mehr empfangen. Beim gemeinsamen Schlie\xDFen des Kanals steht die letzte Aufteilung im Bitcoin-Buch. Die einzelnen Brotk\xE4ufe bleiben au\xDFerhalb.",tryIt:"Tom\xE1s bezahlt \xFCber denselben Kanal sein Mehl. Warum kann er danach wieder Geld f\xFCr Brot empfangen?"},en:{question:"Can a channel run out of room for bread?",simple:"A Lightning channel splits a fixed amount between two sides. When Ida buys bread, the baker\u2019s share grows and hers shrinks.",detail:"If the baker already has the whole balance on his side, he can\u2019t receive any more through that channel for now. When both sides close the channel together, Bitcoin records the final split. The individual bread purchases stay off the public ledger.",tryIt:"Tom\xE1s pays for flour through that same channel. Why can he receive money for bread again?"},sources:[["Lightning Labs \xB7 Liquidity","https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity"],["BOLT 2 \xB7 HTLCs","https://github.com/lightning/bolts/blob/master/02-peer-protocol.md"],["NOAA \xB7 Return stroke","https://www.weather.gov/safety/lightning-science-return-stroke"],["BOLT 7 \xB7 Fees","https://github.com/lightning/bolts/blob/master/07-routing-gossip.md"],["Lightning Labs \xB7 HTLC","https://docs.lightning.engineering/the-lightning-network/multihop-payments/hash-time-lock-contract-htlc"],["Lightning Labs \xB7 Channels","https://docs.lightning.engineering/the-lightning-network/payment-channels/etymology"]]};var Jt={de:{slow:[0,42,72,84,116,138,156,170,258,294,314,342,406,448,462,491,526,630,642,672,686,700,720,772,832,858,894,906],idea:[0,26,58,80,112,140,160,192,290,308,324,348,390,414,438,458,580,592,646,684,702,720,750,774,920,964,1e3,1034,1050],bank:[0,28,96,108,160,244,284,318,377,416,458,570,594,626,676,768,794,812,846,866,896,922],route:[0,30,60,116,164,196,296,322,340,478,530,556,560,578,588,598,634,662,696,784,812,826,840,854,874],problem:[0,18,32,72,88,122,164,292,320,334,348,372,398,424,440,454,488,506],stepOne:[0,28,52,76,104,120,160,274,284,304,320,352,408,508,518,534,546,558,572,598,724,738,756,790,836,866],stepTwo:[0,30,64,86,138,156,262,280,308,348,386,408,502,512,542,574,606,718,742,766,804,834,846,874],stepThree:[0,26,72,86,116,154,180,206,252,334,354,368,390,420,436,526,536,558,568,598,662,674,708,742,775],fees:[0,30,64,108,134,154,202,212,224,316,338,352,378,486,506,556,572,584,628,646,668,778,802,834,848,872,908,926,950],safe:[0,24,58,74,92,206,238,256,300,318,336,362,468,496,514,560,570,586,634,652,684,710,814,824,874,890,914,952],time:[0,16,48,64,90,140,256,284,296,308,336,372,388,462,470,486,532,548,584,604,742,770,794,856,884],quick:[0,32,52,74,94,110,182,196,222,236,274,284,402,418,436,472,504,524,540,568],take:[0,18,44,62,80,194,220,274,294,400,416,438,458,484,520,582,606,616,630,672,692],next:[0,16,36,74,112,120,148,186]},en:{slow:[0,46,74,92,132,158,180,192,270,320,358,390,416,430,450,480,522,546,578,664,698,722,746,776,800,888,900,922,956,996],idea:[0,26,64,102,134,184,200,294,314,330,364,388,434,480,502,582,626,638,662,676,770,790,852,874,912,1016,1060,1082,1114,1156,1184,1212],bank:[0,20,38,80,116,138,160,180,192,312,358,382,414,472,504,547,624,650,678,731,828,858,872,888,908,936,964,986],route:[0,47,126,154,180,208,302,346,456,472,506,530,556,580,598,618,632,640,658,766,786,814,836,862],problem:[0,18,48,78,112,136,172,290,320,350,376,412,434,456,478,516,536],stepOne:[0,42,68,94,136,180,198,284,318,342,368,404,426,538,576,596,618,644,674,724,744,756,794],stepTwo:[0,38,78,100,130,164,188,276,288,316,352,388,414,438,460,480,556,564,596,626,654,684,710,788,802,830,854,896,918,930,960],stepThree:[0,40,84,110,140,168,220,238,264,356,380,406,442,472,492,572,584,624,734,760,772,788,822,848,868],fees:[0,34,70,118,162,188,224,248,260,296,396,436,458,556,566,608,636,646,682,706,818,830,864,884,908,950,982],safe:[0,26,46,62,90,244,272,294,334,358,386,426,528,552,578,610,646,684,718,746,776,806,924,942,950,992,1022,1038,1058,1076,1094,1114,1144,1172,1202],time:[0,16,56,80,92,120,156,256,284,308,332,370,402,438,456,480,496,538,562,592,612,722,744,758,776,786,796,818,874,898],quick:[0,48,78,102,206,220,264,286,324,360,490,500,516,550,582,600,620,644,666],take:[0,14,48,80,174,220,262,360,408,422,452,468,490,514,562,594,610,636,650,666,690,710],next:[0,20,40,62,86,110,130,162]}};var j0=0,xd=1,Q0=2;var Xa=1,tp=2,Oo=3,ar=0,Jn=1,Cn=2,Ur=0,Bo=1,Is=2,vd=3,_d=4,lr=5;var Or=100,ep=101,np=102,ip=103,qc=104,sp=200,ji=201,rp=202,op=203,yd=204,Ya=205,ap=206,lp=207,cp=208,hp=209,up=210,dp=211,fp=212,pp=213,mp=214,_c=0,yc=1,bc=2,wo=3,Mc=4,Sc=5,wc=6,Tc=7,bd=0,gp=1,xp=2,Qi=0,Md=1,Sd=2,wd=3,Td=4,Ed=5,Ad=6,Rd=7,ld="attached",vp="detached",Cd=300,Ls=301,cr=302,Za=303,$a=304,ws=1e3,Xi=1001,Ec=1002,nn=1003,Xc=1004;var Id=1005;var Qe=1006,_p=1007;var Ps=1008;var ii=1009,Ld=1010,Pd=1011,ko=1012,Yc=1013,pi=1014,Hn=1015,mn=1016,Zc=1017,$c=1018,Br=1020,Dd=35902,Nd=35899,Fd=1021,Ud=1022,Ln=1023,Zi=1026,ts=1027,Ja=1028,Jc=1029,hr=1030,Kc=1031;var jc=1033,Ka=33776,ja=33777,Qa=33778,tl=33779,Qc=35840,th=35841,eh=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37488,ah=37489,el=37490,lh=37491,ch=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,bh=37820,Mh=37821,Sh=36492,wh=36494,Th=36495,Eh=36283,Ah=36284,nl=36285,Rh=36286;var Ma=2300,Ac=2301,xc=2302,cd=2303,hd=2400,ud=2401,dd=2402;var yp=3200;var Ch=0,bp=1,Ds="",kn="srgb",Dr="srgb-linear",Sa="linear",De="srgb";var vc=7680;var Mp=519,Sp=512,wp=513,Tp=514,Od=515,Ep=516,Ap=517,Bd=518,kd=519,zd=35044,zo=35048;var il="300 es",yi=2e3,To=2001;function M1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var S1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S1.Float16Array=Float16Array);function w1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=wa("canvas");return n.style.display="block",n}var v0={},Eo=null;function Ta(...n){let t="THREE."+n.shift();Eo?Eo("log",t,...n):console.log(t,...n)}function Cp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=Cp(n);let t="THREE."+n.shift();if(Eo)Eo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Vt(...n){n=Cp(n);let t="THREE."+n.shift();if(Eo)Eo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in v0||(v0[t]=!0,zt(...n))}function Ip(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lp={[_c]:_c,[bc]:wc,[Mc]:Mc,[wo]:Sc,[yc]:yc,[wc]:bc,[Tc]:Tc,[Sc]:wo},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fu=Math.PI/180,Rc=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function T1(n,t){return(n%t+t)%t}function Uu(n,t,e){return(1-e)*n+e*t}function Ih(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==p||u!==g){let m=l*d+c*p+u*g+h*_;m<0&&(d=-d,p=-p,g=-g,_=-_,m=-m);let f=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);f=Math.sin(f*y)/E,a=Math.sin(a*y)/E,l=l*f+d*a,c=c*f+p*a,u=u*f+g*a,h=h*f+_*a}else{l=l*f+d*a,c=c*f+p*a,u=u*f+g*a,h=h*f+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-a*p,t[e+2]=c*g+u*p+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ou.copy(this).projectOnVector(t),this.sub(Ou)}reflect(t){return this.sub(Ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new G,_0=new _n,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],E=s[4],b=s[7],S=s[2],M=s[5],x=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*E+l*M,r[6]=o*f+a*b+l*x,r[1]=c*_+u*y+h*S,r[4]=c*m+u*E+h*M,r[7]=c*f+u*b+h*x,r[2]=d*_+p*y+g*S,r[5]=d*m+p*E+g*M,r[8]=d*f+p*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=e*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new Xt,y0=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E1(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=So(s.r),s.g=So(s.g),s.b=So(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:Sa,toXYZ:y0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:y0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var xe=E1();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,Cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ro===void 0&&(ro=wa("canvas")),ro.width=t.width,ro.height=t.height;let s=ro.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ro}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A1=0,Ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ku(s[o].image)):r.push(ku(s[o]))}else r=ku(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var R1=0,zu=new G,$n=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=Qe,o=Ps,a=Ln,l=ii,c=n.DEFAULT_ANISOTROPY,u=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=ur(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Cd;$n.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,S=(f+1)/2,M=(u+d)/4,x=(h+_)/4,T=(g+m)/4;return E>b&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=x/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,h,d,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,d,p,g,_,m)}set(t,e,i,s,r,o,a,l,c,u,h,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/oo.setFromMatrixColumn(t,0).length(),r=1/oo.setFromMatrixColumn(t,1).length(),o=1/oo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,g=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C1,t,I1)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),$s.crossVectors(i,ui),$s.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),$s.crossVectors(i,ui)),$s.normalize(),Vl.crossVectors(ui,$s),s[0]=$s.x,s[4]=Vl.x,s[8]=ui.x,s[1]=$s.y,s[5]=Vl.y,s[9]=ui.y,s[2]=$s.z,s[6]=Vl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],E=i[7],b=i[11],S=i[15],M=s[0],x=s[4],T=s[8],I=s[12],A=s[1],D=s[5],P=s[9],N=s[13],L=s[2],k=s[6],q=s[10],V=s[14],U=s[3],X=s[7],et=s[11],dt=s[15];return r[0]=o*M+a*A+l*L+c*U,r[4]=o*x+a*D+l*k+c*X,r[8]=o*T+a*P+l*q+c*et,r[12]=o*I+a*N+l*V+c*dt,r[1]=u*M+h*A+d*L+p*U,r[5]=u*x+h*D+d*k+p*X,r[9]=u*T+h*P+d*q+p*et,r[13]=u*I+h*N+d*V+p*dt,r[2]=g*M+_*A+m*L+f*U,r[6]=g*x+_*D+m*k+f*X,r[10]=g*T+_*P+m*q+f*et,r[14]=g*I+_*N+m*V+f*dt,r[3]=y*M+E*A+b*L+S*U,r[7]=y*x+E*D+b*k+S*X,r[11]=y*T+E*P+b*q+S*et,r[15]=y*I+E*N+b*V+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15],y=l*p-c*d,E=a*p-c*h,b=a*d-l*h,S=o*p-c*u,M=o*d-l*u,x=o*h-a*u;return e*(_*y-m*E+f*b)-i*(g*y-m*S+f*M)+s*(g*E-_*S+f*x)-r*(g*b-_*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=e*a-i*o,E=e*l-s*o,b=e*c-r*o,S=i*l-s*a,M=i*c-r*a,x=s*c-r*l,T=u*_-h*g,I=u*m-d*g,A=u*f-p*g,D=h*m-d*_,P=h*f-p*_,N=d*f-p*m,L=y*N-E*P+b*D+S*A-M*I+x*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(a*N-l*P+c*D)*k,t[1]=(s*P-i*N-r*D)*k,t[2]=(_*x-m*M+f*S)*k,t[3]=(d*M-h*x-p*S)*k,t[4]=(l*A-o*N-c*I)*k,t[5]=(e*N-s*A+r*I)*k,t[6]=(m*b-g*x-f*E)*k,t[7]=(u*x-d*b+p*E)*k,t[8]=(o*P-a*A+c*T)*k,t[9]=(i*A-e*P-r*T)*k,t[10]=(g*M-_*b+f*y)*k,t[11]=(h*b-u*M-p*y)*k,t[12]=(a*I-o*D-l*T)*k,t[13]=(e*D-i*I+s*T)*k,t[14]=(_*E-g*S-m*y)*k,t[15]=(u*S-h*E+d*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,g=r*h,_=o*u,m=o*h,f=a*h,y=l*c,E=l*u,b=l*h,S=i.x,M=i.y,x=i.z;return s[0]=(1-(_+f))*S,s[1]=(p+b)*S,s[2]=(g-E)*S,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+f))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+E)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=oo.set(s[0],s[1],s[2]).length(),a=oo.set(s[4],s[5],s[6]).length(),l=oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,e.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===To)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===yi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===To)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},oo=new G,Pi=new Gt,C1=new G(0,0,0),I1=new G(1,1,1),$s=new G,Vl=new G,ui=new G,M0=new Gt,S0=new _n,bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return M0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(M0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return S0.setFromEuler(this),this.setFromQuaternion(S0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},L1=0,w0=new G,ao=new _n,xs=new Gt,Gl=new G,fa=new G,P1=new G,D1=new _n,T0=new G(1,0,0),E0=new G(0,1,0),A0=new G(0,0,1),R0={type:"added"},N1={type:"removed"},lo={type:"childadded",child:null},Hu={type:"childremoved",child:null},Vu=!0,Gu=!0,zn=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new bi,i=new _n,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Xt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Vu,this.matrixWorldAutoUpdate=Gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(T0,t)}rotateY(t){return this.rotateOnAxis(E0,t)}rotateZ(t){return this.rotateOnAxis(A0,t)}translateOnAxis(t,e){return w0.copy(t).applyQuaternion(this.quaternion),this.position.add(w0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(T0,t)}translateY(t){return this.translateOnAxis(E0,t)}translateZ(t){return this.translateOnAxis(A0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gl.copy(t):Gl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(fa,Gl,this.up):xs.lookAt(Gl,fa,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(xs),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(R0),lo.child=t,this.dispatchEvent(lo),lo.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N1),Hu.child=t,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(R0),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,P1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,D1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu=t}};zn.DEFAULT_UP=new G(0,1,0);var Ue=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=T1(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wu(o,r,t+1/3),this.g=Wu(o,r,t),this.b=Wu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return xe.workingToColorSpace(Bn.copy(this),t),Math.round(de(Bn.r*255,0,255))*65536+Math.round(de(Bn.g*255,0,255))*256+Math.round(de(Bn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Bn.copy(this),e);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=kn){xe.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,i=Bn.g,s=Bn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Rr),Di.s===0&&(Di.h=Rr.h),Rr.s===0&&(Rr.h=Di.h);let i=Uu(Di.h,Rr.h,e),s=Uu(Di.s,Rr.s,e),r=Uu(Di.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Wt;Wt.NAMES=Np;var Ji=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new G,vs=new G,qu=new G,_s=new G,co=new G,ho=new G,C0=new G,Xu=new G,Yu=new G,Zu=new G,$u=new be,Ju=new be,Ku=new be,Co=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),vs.subVectors(i,e),qu.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(vs),l=Ni.dot(qu),c=vs.dot(vs),u=vs.dot(qu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $u.setScalar(0),Ju.setScalar(0),Ku.setScalar(0),$u.fromBufferAttribute(t,e),Ju.fromBufferAttribute(t,i),Ku.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($u,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector(Ku,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),vs.subVectors(t,e),Ni.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ni.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,i),ho.subVectors(r,i),Xu.subVectors(t,i);let l=co.dot(Xu),c=ho.dot(Xu);if(l<=0&&c<=0)return e.copy(i);Yu.subVectors(t,s);let u=co.dot(Yu),h=ho.dot(Yu);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(co,o);Zu.subVectors(t,r);let p=co.dot(Zu),g=ho.dot(Zu);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ho,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return C0.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(C0,a);let f=1/(m+_+d);return o=_*f,a=d*f,e.copy(i).addScaledVector(co,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ts=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),ql.subVectors(this.max,pa),uo.subVectors(t.a,pa),fo.subVectors(t.b,pa),po.subVectors(t.c,pa),!ju(U1,uo,fo,po,ql)))return!1;Js.subVectors(fo,uo),Ks.subVectors(po,fo),Cr.subVectors(uo,po);let e=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-Cr.z,Cr.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,Cr.z,0,-Cr.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-Cr.y,Cr.x,0];return ju(e,uo,fo,po,ql)?(Xl.crossVectors(Js,Ks),e=[Xl.x,Xl.y,Xl.z],ju(e,uo,fo,po,ql)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new G,new G,new G,new G,new G,new G,new G,new G],Fi=new G,Wl=new Ts,uo=new G,fo=new G,po=new G,Js=new G,Ks=new G,Cr=new G,pa=new G,ql=new G,Xl=new G,Ir=new G,U1=[1,0,0,0,1,0,0,0,1];function ju(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ir.fromArray(n,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),u=i.dot(Ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pn=new G,Yl=new At,O1=0,Xe=class extends $i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var Ra=class extends Xe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Ca=class extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ia=class extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},B1=new Ts,ma=new G,Qu=new G,Qs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):B1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Qu)),this.expandByPoint(ma.copy(t.center).sub(Qu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k1=0,_i=new Gt,td=new zn,mo=new G,di=new Ts,ga=new Ts,Wi=new G,Zl=new G,$l=new G,hn=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M1(t)?Ia:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return td.lookAt(t),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Zl.addVectors(this.boundingBox.min,di.min),$l.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Zl),this.boundingBox.expandByPoint($l)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Zl.addVectors(di.min,ga.min),$l.addVectors(di.max,ga.max),di.expandByPoint(Zl),di.expandByPoint($l)):(di.expandByPoint(ga.min),di.expandByPoint(ga.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wi.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(t,c),Wi.add(mo)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new G,l[I]=new G;let u=new G,h=new G,d=new G,p=new At,g=new At,_=new At,m=new G,f=new G;function y(I,A,D){c[I]=c[A]=c[D]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),h.sub(u),d.sub(u),g.sub(p),_.sub(p);let P=1/(g.x*_.y-_.x*g.y);isFinite(P)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(P),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(P),a[I].add(m),a[A].add(m),a[D].add(m),l[I].add(f),l[A].add(f),l[D].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,A=E.length;I<A;++I){let D=E[I],P=D.start,N=D.count;for(let L=P,k=Math.min(t.count,P+N);L<k;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new G,S=new G,M=new G,x=new G;function T(I){M.fromBufferAttribute(s,I),x.copy(M);let A=a[I];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,A);let P=S.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,A=i.count;I<A;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Xe(d,u,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=I0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=I0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function I0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ur()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new G,La=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Lh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.data.array)}},ed=new G,z1=new G,H1=new Xt,Ui=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ed.subVectors(i,e).cross(z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ed),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||H1.getNormalMatrix(t),s=this.coplanarPoint(ed).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},V1=0,Es=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=Bo,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Ya,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fr=class extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},go,xa=new G,xo=new G,vo=new G,_o=new At,va=new At,Fp=new Gt,Jl=new G,_a=new G,Kl=new G,L0=new At,nd=new At,P0=new At,Io=class extends zn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lc(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new La(i,3,0,!1)),go.setAttribute("uv",new La(i,2,3,!1))}this.geometry=go,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),Fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;jl(Jl.set(-.5,-.5,0),vo,o,xo,s,r),jl(_a.set(.5,-.5,0),vo,o,xo,s,r),jl(Kl.set(.5,.5,0),vo,o,xo,s,r),L0.set(0,0),nd.set(1,0),P0.set(1,1);let a=t.ray.intersectTriangle(Jl,_a,Kl,!1,xa);if(a===null&&(jl(_a.set(-.5,.5,0),vo,o,xo,s,r),nd.set(0,1),a=t.ray.intersectTriangle(Jl,Kl,_a,!1,xa),a===null))return;let l=t.ray.origin.distanceTo(xa);l<t.near||l>t.far||e.push({distance:l,point:xa.clone(),uv:Co.getInterpolation(xa,Jl,_a,Kl,L0,nd,P0,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function jl(n,t,e,i,s,r){_o.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(va.x=r*_o.x-s*_o.y,va.y=s*_o.x+r*_o.y):va.copy(_o),n.copy(t),n.x+=va.x,n.y+=va.y,n.applyMatrix4(Fp)}var bs=new G,id=new G,Ql=new G,tc=new G,Pa=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){id.copy(t).add(e).multiplyScalar(.5),Ql.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ql),a=tc.dot(this.direction),l=-tc.dot(Ql),c=tc.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(id).addScaledVector(Ql,d),p}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let i=bs.dot(this.direction),s=bs.dot(bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,f=i.x-o.x,y=i.y-o.y,E=i.z-o.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(u),x,T,I,A,D,P,N,L,k,q,V,U;if(b>=S&&b>=M?(I=l,P=h,k=g,U=f,l>=0?(x=c,T=u,A=d,D=p,N=_,L=m,q=y,V=E):(x=u,T=c,A=p,D=d,N=m,L=_,q=E,V=y)):S>=M?(I=c,P=d,k=_,U=y,c>=0?(x=u,T=l,A=p,D=h,N=m,L=g,q=E,V=f):(x=l,T=u,A=h,D=p,N=g,L=m,q=f,V=E)):(I=u,P=p,k=m,U=E,u>=0?(x=l,T=c,A=h,D=d,N=g,L=_,q=f,V=y):(x=c,T=l,A=d,D=h,N=_,L=g,q=y,V=f)),I===0)return null;let X=x/I,et=T/I,dt=1/I,gt=A-X*P,Lt=D-et*P,j=N-X*k,pt=L-et*k,yt=q-X*U,Ut=V-et*U,St=yt*pt-Ut*j,Yt=gt*Ut-Lt*yt,rn=j*Lt-pt*gt;if(s){if(St<0||Yt<0||rn<0)return null}else if((St<0||Yt<0||rn<0)&&(St>0||Yt>0||rn>0))return null;let Bt=St+Yt+rn;if(Bt===0)return null;let he=dt*(St*P+Yt*k+rn*U);return(Bt>0?he<0:he>0)?null:this.at(he/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},D0=new Gt,Lr=new Pa,ec=new Qs,N0=new G,nc=new G,ic=new G,sc=new G,F0=new G,U0=new G,O0=new G,rc=new At,oc=new At,ac=new At,sd=new be,lc=new be,B0=new G,cc=new G,_e=class extends zn{constructor(t=new hn,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){lc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(sd.fromBufferAttribute(o[c],e),a?lc.addScaledVector(sd,h):lc.addScaledVector(sd.sub(i),h))}i.add(lc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(ec.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(ec,N0)===null||Lr.origin.distanceToSquared(N0)>(t.far-t.near)**2))&&(D0.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(D0),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,S=E;b<S;b+=3){let M=a.getX(b),x=a.getX(b+1),T=a.getX(b+2);s=hc(this,f,t,i,c,u,h,M,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=hc(this,o,t,i,c,u,h,y,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,S=E;b<S;b+=3){let M=b,x=b+1,T=b+2;s=hc(this,f,t,i,c,u,h,M,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=m,E=m+1,b=m+2;s=hc(this,o,t,i,c,u,h,y,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function G1(n,t,e,i,s,r,o,a){let l;if(t.side===Jn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ar,a),l===null)return null;cc.copy(a),cc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:n}}function hc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,nc),n.getVertexAttribute("position",l,ic),n.getVertexAttribute("position",c,sc);let u=G1(n,t,e,i,nc,ic,sc,B0);if(u){let h=new G;Co.getBarycoord(B0,nc,ic,sc,h),s&&(n.getVertexAttribute("uv",a,rc),n.getVertexAttribute("uv",l,oc),n.getVertexAttribute("uv",c,ac),u.uv=new At().addScaledVector(rc,h.x).addScaledVector(oc,h.y).addScaledVector(ac,h.z)),r&&(n.getVertexAttribute("uv1",a,rc),n.getVertexAttribute("uv1",l,oc),n.getVertexAttribute("uv1",c,ac),u.uv1=new At().addScaledVector(rc,h.x).addScaledVector(oc,h.y).addScaledVector(ac,h.z)),o&&(n.getVertexAttribute("normal",a,F0),n.getVertexAttribute("normal",l,U0),n.getVertexAttribute("normal",c,O0),u.normal=new G().addScaledVector(F0,h.x).addScaledVector(U0,h.y).addScaledVector(O0,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Co.getNormal(nc,ic,sc,d.normal),u.face=d,u.barycoord=h}return u}var ya=new be,k0=new be,z0=new be,H0=new be,ba=new be,uc=new G,rd=new Qs,V0=new Gt,od=new Pa,Da=class extends _e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ld,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ts),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,uc),this.boundingSphere.expandByPoint(uc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(s),t.ray.intersectsSphere(rd)!==!1&&(V0.copy(s).invert(),od.copy(t.ray).applyMatrix4(V0),!(this.boundingBox!==null&&od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,od)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ba.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ba),i.x=ba.x,i.y=ba.y,i.z=ba.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;k0.fromBufferAttribute(s.attributes.skinIndex,t),z0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ya.copy(e),e.set(0,0,0,0)):(ya.set(e.x,e.y,e.z,1),e.set(0,0,0)),ya.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=z0.getComponent(r);if(o!==0){let a=k0.getComponent(r);H0.copy(ya).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(H0,o)}}return e.isVector4&&(e.w=ya.w),e.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends zn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,u=nn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},G0=new Gt,W1=new Gt,Na=class n{constructor(t=[],e=[]){this.uuid=ur(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:W1;G0.multiplyMatrices(a,e[r]),G0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ti(e,t,t,Ln,Hn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(zt("Skeleton: No bone found with UUID:",r),o=new Lo),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Mi=class extends Xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Pr=new Qs,q1=new At(.5,.5),dc=new G,tr=class{constructor(t=new Ui,e=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],y=r[12],E=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,f-g,S-y).normalize(),s[1].setComponents(c+o,p+u,f+g,S+y).normalize(),s[2].setComponents(c+a,p+h,f+_,S+E).normalize(),s[3].setComponents(c-a,p-h,f-_,S-E).normalize(),i)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,f-m,S-b).normalize();else if(s[4].setComponents(c-l,p-d,f-m,S-b).normalize(),e===yi)s[5].setComponents(c+l,p+d,f+m,S+b).normalize();else if(e===To)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=q1.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dc.x=s.normal.x>0?t.max.x:t.min.x,dc.y=s.normal.y>0?t.max.y:t.min.y,dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},W0=new Gt,Pc=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];W0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new tr),i[s].setFromProjectionMatrix(W0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fa=class extends $n{constructor(t=[],e=Ls,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Po=class extends $n{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends $n{constructor(t,e,i=pi,s,r,o,a=nn,l=nn,c,u=Zi,h=1){if(u!==Zi&&u!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends Oi{constructor(t,e=pi,i=Ls,s,r,o=nn,a=nn,l,c=Zi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},er=class n extends hn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function g(_,m,f,y,E,b,S,M,x,T,I){let A=b/x,D=S/T,P=b/2,N=S/2,L=M/2,k=x+1,q=T+1,V=0,U=0,X=new G;for(let et=0;et<q;et++){let dt=et*D-N;for(let gt=0;gt<k;gt++){let Lt=gt*A-P;X[_]=Lt*y,X[m]=dt*E,X[f]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[f]=M>0?1:-1,u.push(X.x,X.y,X.z),h.push(gt/x),h.push(1-et/T),V+=1}}for(let et=0;et<T;et++)for(let dt=0;dt<x;dt++){let gt=d+dt+k*et,Lt=d+dt+k*(et+1),j=d+(dt+1)+k*(et+1),pt=d+(dt+1)+k*et;l.push(gt,Lt,pt),l.push(Lt,j,pt),U+=6}a.addGroup(p,U,I),p+=U,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ba=class n extends hn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,u=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends hn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,_=[],m=i/2,f=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function y(){let b=new G,S=new G,M=0,x=(e-t)/i;for(let T=0;T<=r;T++){let I=[],A=T/r,D=A*(e-t)+t;for(let P=0;P<=s;P++){let N=P/s,L=N*l+a,k=Math.sin(L),q=Math.cos(L);S.x=D*k,S.y=-A*i+m,S.z=D*q,h.push(S.x,S.y,S.z),b.set(k,x,q).normalize(),d.push(b.x,b.y,b.z),p.push(N,1-A),I.push(g++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let A=_[I][T],D=_[I+1][T],P=_[I+1][T+1],N=_[I][T+1];(t>0||I!==0)&&(u.push(A,D,N),M+=3),(e>0||I!==r-1)&&(u.push(D,P,N),M+=3)}c.addGroup(f,M,0),f+=M}function E(b){let S=g,M=new At,x=new G,T=0,I=b===!0?t:e,A=b===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),g++;let D=g;for(let P=0;P<=s;P++){let L=P/s*l+a,k=Math.cos(L),q=Math.sin(L);x.x=I*q,x.y=m*A,x.z=I*k,h.push(x.x,x.y,x.z),d.push(0,A,0),M.x=k*.5+.5,M.y=q*.5*A+.5,p.push(M.x,M.y),g++}for(let P=0;P<s;P++){let N=S+P,L=D+P;b===!0?u.push(L,L+1,N):u.push(L+1,L,N),T+=3}c.addGroup(f,T,b===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class n extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var As=class n extends hn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new G,d=new At,p=new G,g=new G,_=new G,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=e;y++){let E=i+y*u*s,b=Math.sin(E),S=Math.cos(E);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*b,h.y=t[M].y,h.z=t[M].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=M/(t.length-1),a.push(d.x,d.y);let x=l[3*M+0]*b,T=l[3*M+1],I=l[3*M+0]*S;c.push(x,T,I)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let b=E+y*t.length,S=b,M=b+t.length,x=b+t.length+1,T=b+1;r.push(S,M,T),r.push(x,T,M)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class n extends hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let y=f*d-o;for(let E=0;E<c;E++){let b=E*h-r;g.push(b,-y,0),_.push(0,0,1),m.push(E/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let E=y+c*f,b=y+c*(f+1),S=y+1+c*(f+1),M=y+1+c*f;p.push(E,b,M),p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class n extends hn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,d=new G,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let y=[],E=f/i,b=o+E*a,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),x=0;f===0&&o===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let I=T/e,A=s+I*r;h.x=-M*Math.cos(A),h.y=S,h.z=M*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(I+x,1-E),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){let E=u[f][y+1],b=u[f][y],S=u[f+1][y],M=u[f+1][y+1];(f!==0||o>0)&&p.push(E,b,M),(f!==i-1||l<Math.PI)&&p.push(b,S,M)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rs=class n extends hn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new G,p=new G,g=new G;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let f=0;f<=s;f++){let y=f/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(f/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(f,y,b),l.push(y,E,b)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(q0(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(q0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=kr(n[e]);for(let s in i)t[s]=i[s]}return t}function q0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var sl={clone:kr,merge:Vn},Y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=X1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dc=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var za=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ir=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends ir{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ud:r=t,a=2*e-i;break;case dd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:o=t,l=2*i-e;break;case dd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-p)*m+(1.5+p)*_+.5*g,b=p*m-p*_;for(let S=0;S!==a;++S)r[S]=f*o[u+S]+y*o[c+S]+E*o[l+S]+b*o[h+S];return r}},Fc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Uc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oc=class extends ir{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let d=a*2,p=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],f=p*d+g*2,y=h[f],E=h[f+1],b=t*d+g*2,S=u[b],M=u[b+1],x=J1(i,e,y,S,s);r[g]=Up(x,_,E,M,m)}return r}};function Up(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function J1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Up(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=$1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fc(t.settings)&&(i.settings={inTangents:yo(t.settings.inTangents,Array),outTangents:yo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Ac:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break;case cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fc(this.settings)&&(X0(this.settings.inTangents,t),X0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fc(this.settings)&&(Y0(this.settings.inTangents,t),Y0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let _=e[h+g];if(_!==e[d+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function X0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Y0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Ac;var sr=class extends fi{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ma;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="color";var kc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="number";var zc=class extends ir{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},Va=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends fi{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ma;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Vc,Gc=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ga=class extends Do{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ad=new Gt,Z0=new G,$0=new G,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Z0.setFromMatrixPosition(t.matrixWorld),e.position.copy(Z0),$0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ad,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===To||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pc=new G,mc=new _n,qi=new G,qa=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pc,mc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(pc,mc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new G,J0=new At,K0=new At,In=class extends qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(Fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,J0,K0),e.subVectors(K0,J0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fd=class extends Wa{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},or=class extends Do{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cs=class extends qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pd=class extends Wa{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Do{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ni=class extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bo=-90,Mo=1,Fo=class extends zn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(bo,Mo,t,e);s.layers=this.layers,this.add(s);let r=new In(bo,Mo,t,e);r.layers=this.layers,this.add(r);let o=new In(bo,Mo,t,e);o.layers=this.layers,this.add(o);let a=new In(bo,Mo,t,e);a.layers=this.layers,this.add(a);let l=new In(bo,Mo,t,e);l.layers=this.layers,this.add(l);let c=new In(bo,Mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vd="\\[\\]\\.:\\/",K1=new RegExp("["+Vd+"]","g"),Gd="[^"+Vd+"]",j1="[^"+Vd.replace("\\.","")+"]",Q1=/((?:WC+[\/:])*)/.source.replace("WC",Gd),tx=/(WCOD+)?/.source.replace("WCOD",j1),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),ix=new RegExp("^"+Q1+tx+ex+nx+"$"),sx=["material","materials","bones","map"],gc=["__proto__","constructor","prototype"],md=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gc.includes(i)||gc.includes(e.objectIndex)||gc.includes(s)||gc.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=md;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var gd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ms=rx();function rx(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ox(n){Math.abs(n)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),n=de(n,-65504,65504),Ms.floatView[0]=n;let t=Ms.uint32View[0],e=t>>23&511;return Ms.baseTable[e]+((t&8388607)>>Ms.shiftTable[e])}function ax(n){let t=n>>10;return Ms.uint32View[0]=Ms.mantissaTable[Ms.offsetTable[t]+(n&1023)]+Ms.exponentTable[t],Ms.floatView[0]}var Uo=class{static toHalfFloat(t){return ox(t)}static fromHalfFloat(t){return ax(t)}};function Wd(n,t,e,i){let s=lx(i);switch(e){case Fd:return n*t;case Ja:return n*t/s.components*s.byteLength;case Jc:return n*t/s.components*s.byteLength;case hr:return n*t*2/s.components*s.byteLength;case Kc:return n*t*2/s.components*s.byteLength;case Ud:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case jc:return n*t*4/s.components*s.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case th:case nh:return Math.max(n,16)*Math.max(t,8)/4;case Qc:case eh:return Math.max(n,8)*Math.max(t,8)/2;case ih:case sh:case oh:case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rh:case el:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sh:case wh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Eh:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nl:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lx(n){switch(n){case ii:case Ld:return{byteLength:1,components:1};case ko:case Pd:case mn:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case pi:case Yc:case Hn:return{byteLength:4,components:1};case Dd:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ux(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let _=d[p],m=d[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iv=`#ifdef USE_ANISOTROPY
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
#endif`,sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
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
#endif`,cv=`uniform sampler2D dfgLUT;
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
}`,hv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform float backgroundBlurriness;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,U_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,B_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,z_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:vx,aomap_pars_fragment:_x,batching_pars_vertex:yx,batching_vertex:bx,begin_vertex:Mx,beginnormal_vertex:Sx,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Px,color_pars_vertex:Dx,color_vertex:Nx,common:Fx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:kx,emissivemap_pars_fragment:zx,colorspace_fragment:Hx,colorspace_pars_fragment:Vx,envmap_fragment:Gx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:qx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:iv,envmap_vertex:Yx,fog_vertex:Zx,fog_pars_vertex:$x,fog_fragment:Jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Qx,lights_lambert_fragment:tv,lights_lambert_pars_fragment:ev,lights_pars_begin:nv,lights_toon_fragment:sv,lights_toon_pars_fragment:rv,lights_phong_fragment:ov,lights_phong_pars_fragment:av,lights_physical_fragment:lv,lights_physical_pars_fragment:cv,lights_fragment_begin:hv,lights_fragment_maps:uv,lights_fragment_end:dv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:xv,map_fragment:vv,map_pars_fragment:_v,map_particle_fragment:yv,map_particle_pars_fragment:bv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:wv,morphcolor_vertex:Tv,morphnormal_vertex:Ev,morphtarget_pars_vertex:Av,morphtarget_vertex:Rv,normal_fragment_begin:Cv,normal_fragment_maps:Iv,normal_pars_fragment:Lv,normal_pars_vertex:Pv,normal_vertex:Dv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Fv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Bv,opaque_fragment:kv,packing:zv,premultiplied_alpha_fragment:Hv,project_vertex:Vv,dithering_fragment:Gv,dithering_pars_fragment:Wv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:Zv,shadowmap_vertex:$v,shadowmask_pars_fragment:Jv,skinbase_vertex:Kv,skinning_pars_vertex:jv,skinning_vertex:Qv,skinnormal_vertex:t_,specularmap_fragment:e_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:h_,background_vert:u_,background_frag:d_,backgroundCube_vert:f_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:x_,depth_frag:v_,distance_vert:__,distance_frag:y_,equirect_vert:b_,equirect_frag:M_,linedashed_vert:S_,linedashed_frag:w_,meshbasic_vert:T_,meshbasic_frag:E_,meshlambert_vert:A_,meshlambert_frag:R_,meshmatcap_vert:C_,meshmatcap_frag:I_,meshnormal_vert:L_,meshnormal_frag:P_,meshphong_vert:D_,meshphong_frag:N_,meshphysical_vert:F_,meshphysical_frag:U_,meshtoon_vert:O_,meshtoon_frag:B_,points_vert:k_,points_frag:z_,shadow_vert:H_,shadow_frag:V_,sprite_vert:G_,sprite_frag:W_},al=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Ur});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Qe),new Fo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new _e(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ls||t.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(n,t,e){return new al(n,{minFilter:Ps,generateMipmaps:t,type:mn,colorSpace:Dr,depthBuffer:e})}function Vo(n,t,e){return new Ee({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Jn,blending:Ur,depthTest:!1,depthWrite:!1})}function Bp(n){return Vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(n){return Vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q_=256,zp=256,X_=512,Yd=class{constructor(t){this._cubeMapGenerator=new Nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ih(6/r),16),q_),a=Math.min(2*o,zp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Fh(o,!1,!1),i.texture.minFilter=Qe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Y_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ls||t.mapping===cr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ih(s),zp),X_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Y_(){return Vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ns={basic:{uniforms:Vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Vn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Vn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Vn([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Vn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Vn([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Vn([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Vn([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Vn([Tt.lights,Tt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ns.physical={uniforms:Vn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ph={r:0,b:0,g:0},Z_=new Gt,om=new Xt;om.set(-1,0,0,0,1,0,0,0,1);function $_(n,t,e,i,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,g=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ls||x===cr||x===Za||x===$a)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=t.get(M)}return M}function m(S){let M=S.background,x=p.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Yd(n)),x.renderTarget=g.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function f(S){let M=!1,x=_(S);x===null?E(o,a):x&&x.isColor&&(E(x,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new _e(new er(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:kr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(om),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==De,(u!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _e(new Si(2,2),new Ee({name:"BackgroundMaterial",uniforms:kr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,M){S.getRGB(Ph,Hd(n)),e.buffers.color.setClear(Ph.r,Ph.g,Ph.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,E(o,a)},render:f,addToRenderList:y,dispose:b}}function J_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,P,N,L,k){let q=!1,V=h(D,L,N,P);r!==V&&(r=V,c(r.object)),q=p(D,L,N,k),q&&g(D,L,N,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,b(D,P,N,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,P,N,L){let k=L.wireframe===!0,q=i[P.id];q===void 0&&(q={},i[P.id]=q);let V=D.isInstancedMesh===!0?D.id:0,U=q[V];U===void 0&&(U={},q[V]=U);let X=U[N.id];X===void 0&&(X={},U[N.id]=X);let et=X[k];return et===void 0&&(et=d(l()),X[k]=et),et}function d(D){let P=[],N=[],L=[];for(let k=0;k<e;k++)P[k]=0,N[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:L,object:D,attributes:{},index:null}}function p(D,P,N,L){let k=r.attributes,q=P.attributes,V=0,U=N.getAttributes();for(let X in U)if(U[X].location>=0){let dt=k[X],gt=q[X];if(gt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor)),dt===void 0||dt.attribute!==gt||gt&&dt.data!==gt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(D,P,N,L){let k={},q=P.attributes,V=0,U=N.getAttributes();for(let X in U)if(U[X].location>=0){let dt=q[X];dt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor));let gt={};gt.attribute=dt,dt&&dt.data&&(gt.data=dt.data),k[X]=gt,V++}r.attributes=k,r.attributesNum=V,r.index=L}function _(){let D=r.newAttributes;for(let P=0,N=D.length;P<N;P++)D[P]=0}function m(D){f(D,0)}function f(D,P){let N=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;N[D]=1,L[D]===0&&(n.enableVertexAttribArray(D),L[D]=1),k[D]!==P&&(n.vertexAttribDivisor(D,P),k[D]=P)}function y(){let D=r.newAttributes,P=r.enabledAttributes;for(let N=0,L=P.length;N<L;N++)P[N]!==D[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function E(D,P,N,L,k,q,V){V===!0?n.vertexAttribIPointer(D,P,N,k,q):n.vertexAttribPointer(D,P,N,L,k,q)}function b(D,P,N,L){_();let k=L.attributes,q=N.getAttributes(),V=P.defaultAttributeValues;for(let U in q){let X=q[U];if(X.location>=0){let et=k[U];if(et===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let dt=et.normalized,gt=et.itemSize,Lt=t.get(et);if(Lt===void 0)continue;let j=Lt.buffer,pt=Lt.type,yt=Lt.bytesPerElement,Ut=pt===n.INT||pt===n.UNSIGNED_INT||et.gpuType===Yc;if(et.isInterleavedBufferAttribute){let St=et.data,Yt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,rn=et.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)f(X.location+Bt,St.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Bt=0;Bt<X.locationSize;Bt++)E(X.location+Bt,gt/X.locationSize,pt,dt,Yt*yt,(rn+gt/X.locationSize*Bt)*yt,Ut)}else{if(et.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)f(X.location+St,et.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<X.locationSize;St++)m(X.location+St);n.bindBuffer(n.ARRAY_BUFFER,j);for(let St=0;St<X.locationSize;St++)E(X.location+St,gt/X.locationSize,pt,dt,gt*yt,gt/X.locationSize*St*yt,Ut)}}else if(V!==void 0){let dt=V[U];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(X.location,dt);break;case 3:n.vertexAttrib3fv(X.location,dt);break;case 4:n.vertexAttrib4fv(X.location,dt);break;default:n.vertexAttrib1fv(X.location,dt)}}}}y()}function S(){I();for(let D in i){let P=i[D];for(let N in P){let L=P[N];for(let k in L){let q=L[k];for(let V in q)u(q[V].object),delete q[V];delete L[k]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let P=i[D.id];for(let N in P){let L=P[N];for(let k in L){let q=L[k];for(let V in q)u(q[V].object),delete q[V];delete L[k]}}delete i[D.id]}function x(D){for(let P in i){let N=i[P];for(let L in N){let k=N[L];if(k[D.id]===void 0)continue;let q=k[D.id];for(let V in q)u(q[V].object),delete q[V];delete k[D.id]}}}function T(D){for(let P in i){let N=i[P],L=D.isInstancedMesh===!0?D.id:0,k=N[L];if(k!==void 0){for(let q in k){let V=k[q];for(let U in V)u(V[U].object),delete V[U];delete k[q]}delete N[L],Object.keys(N).length===0&&delete i[P]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function K_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ln&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Hn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:S,samples:M}}function Q_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ui,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,E=y*4,b=f.clippingState||null;l.value=b,b=u(g,d,E,p);for(let S=0;S!==E;++S)b[S]=e[S];f.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,b=p;E!==_;++E,b+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Hp=256,ty=3,ey=20,am=256,lm=16,ny=3,iy=new G,sy=new Wt,Uh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=iy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(sy));let m=new Fo(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Ih(t))}_fromTexture(t,e){t.mapping===Ls||t.mapping===cr?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fh(t,!1,!1),i=Math.log2(t)-ty;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ry(),this._integrationMaterial=oy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ny)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(am*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ay());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ry(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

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
	`)}function oy(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lm}},`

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
	`)}function ay(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ey}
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
	`)}function ly(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Za||p===$a)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new al(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Za||p===$a,_=p===Ls||p===cr;if(g||_){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Uh(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Uh(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Za?d.mapping=Ls:p===$a&&(d.mapping=cr),d}function l(d){let p=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function cy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function hy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=m.count>=65535?Ia:Ca,b=new E(Math.ceil(y/3)*6,1),S=b.array;if(_!==null){let x=_.array;f=_.version;for(let T=0,I=0;T<y;T+=3){let A=x[T+0],D=x[T+1],P=x[T+2];S[I++]=A,S[I++]=D,S[I++]=D,S[I++]=P,S[I++]=P,S[I++]=A}}else{f=m.version;for(let x=0,T=0;x<y;x+=3){let I=x+0,A=x+1,D=x+2;S[T++]=I,S[T++]=A,S[T++]=A,S[T++]=D,S[T++]=D,S[T++]=I}}b.version=f;let M=r.get(g);M&&t.remove(M),r.set(g,b)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function uy(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),e.update(d,i,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function dy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fy(n,t,e){let i=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let I=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let b=a.attributes.position.count*E,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*h),x=new Ea(M,b,S,h);x.type=Hn,x.needsUpdate=!0;let T=E*4;for(let A=0;A<h;A++){let D=m[A],P=f[A],N=y[A],L=b*S*4*A;for(let k=0;k<D.count;k++){let q=k*T;p===!0&&(s.fromBufferAttribute(D,k),M[L+q+0]=s.x,M[L+q+1]=s.y,M[L+q+2]=s.z,M[L+q+3]=0),g===!0&&(s.fromBufferAttribute(P,k),M[L+q+4]=s.x,M[L+q+5]=s.y,M[L+q+6]=s.z,M[L+q+7]=0),_===!0&&(s.fromBufferAttribute(N,k),M[L+q+8]=s.x,M[L+q+9]=s.y,M[L+q+10]=s.z,M[L+q+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new At(b,S)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function py(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var my={[Md]:"LINEAR_TONE_MAPPING",[Sd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Td]:"ACES_FILMIC_TONE_MAPPING",[Ad]:"AGX_TONE_MAPPING",[Rd]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function gy(n,t,e,i,s,r){let o=new yn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new hn;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _e(u,h),p=new Cs(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,y=null,E=[],b=!1,S=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){E=M,b=E.length>0&&E[0].isRenderPass===!0;let x=o.width,T=o.height;E.length>0&&a===null&&(a=new yn(x,T,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,T,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Oi(x,T),r===!0&&(c.format=ts,c.type=Br)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(x,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Qi&&E.length===0)return!1;if(y=x,x!==null){let T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return b===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=f,m=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let I=o,A=a;for(let D=0;D<E.length;D++){let P=E[D];P.enabled!==!1&&(P.render(M,A,I,T),P.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,h.defines={},xe.getTransfer(g)===De&&(h.defines.SRGB_TRANSFER="");let D=my[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(y),M.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var cm=new $n,hm=new Oi(1,1),um=new Ua(1),dm=new Ea,fm=new Nr,pm=new Fa,Vp=[],Gp=[],Wp=new Float32Array(16),qp=new Float32Array(9),Xp=new Float32Array(4);function Go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bh(n,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function by(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),Mn(e,i)}}function My(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,i))return;qp.set(i),n.uniformMatrix3fv(this.addr,!1,qp),Mn(e,i)}}function Sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,i))return;Wp.set(i),n.uniformMatrix4fv(this.addr,!1,Wp),Mn(e,i)}}function wy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function Ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function kh(n){return n.version===0&&(n.compareFunction=kd,n.needsUpdate=!0),n}function Py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=kh(hm):r=cm,e.setTexture2D(t||r,s)}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fm,s)}function Ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kh(um):r=pm,e.setTextureCube(t||r,s)}function Fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dm,s)}function Uy(n){switch(n){case 5126:return xy;case 35664:return vy;case 35665:return _y;case 35666:return yy;case 35674:return by;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Fy}}function Oy(n,t){n.uniform1fv(this.addr,t)}function By(n,t){let e=Go(t,this.size,2);n.uniform2fv(this.addr,e)}function ky(n,t){let e=Go(t,this.size,3);n.uniform3fv(this.addr,e)}function zy(n,t){let e=Go(t,this.size,4);n.uniform4fv(this.addr,e)}function Hy(n,t){let e=Go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vy(n,t){let e=Go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gy(n,t){let e=Go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wy(n,t){n.uniform1iv(this.addr,t)}function qy(n,t){n.uniform2iv(this.addr,t)}function Xy(n,t){n.uniform3iv(this.addr,t)}function Yy(n,t){n.uniform4iv(this.addr,t)}function Zy(n,t){n.uniform1uiv(this.addr,t)}function $y(n,t){n.uniform2uiv(this.addr,t)}function Jy(n,t){n.uniform3uiv(this.addr,t)}function Ky(n,t){n.uniform4uiv(this.addr,t)}function jy(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=kh(hm):o=cm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qy(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fm,r[o])}function tb(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=kh(um):o=pm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function eb(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dm,r[o])}function nb(n){switch(n){case 5126:return Oy;case 35664:return By;case 35665:return ky;case 35666:return zy;case 35674:return Hy;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Wy;case 35667:case 35671:return qy;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return $y;case 36295:return Jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}var Zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Uy(e.type)}},$d=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}},Jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qd=/(\w+)(\])?(\[|\.)?/g;function Yp(n,t){n.seq.push(t),n.map[t.id]=t}function ib(n,t,e){let i=n.name,s=i.length;for(qd.lastIndex=0;;){let r=qd.exec(i),o=qd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yp(e,c===void 0?new Zd(a,n,t):new $d(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Jd(a),Yp(e,h)),e=h}}}var Ho=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ib(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sb=37297,rb=0;function ob(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $p=new Xt;function ab(n){xe._getMatrix($p,xe.workingColorSpace,n);let t=`mat3( ${$p.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ob(n.getShaderSource(t),a)}else return r}function lb(n,t){let e=ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cb={[Md]:"Linear",[Sd]:"Reinhard",[wd]:"Cineon",[Td]:"ACESFilmic",[Ad]:"AgX",[Rd]:"Neutral",[Ed]:"Custom"};function hb(n,t){let e=cb[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dh=new G;function ub(){xe.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),t=Dh.y.toFixed(4),e=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function fb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ol(n){return n!==""}function Kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(mb,gb)}function gb(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kd(e)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(n){return n.replace(xb,vb)}function vb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _b={[Xa]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function yb(n){return _b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bb={[cr]:"ENVMAP_MODE_REFRACTION"};function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[bd]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function Tb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mb(e),h=wb(e),d=db(e),p=fb(r),g=s.createProgram(),_,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ol).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ol).join(`
`),m.length>0&&(m+=`
`)):(_=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),m=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?te.tonemapping_pars_fragment:"",e.toneMapping!==Qi?hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),ub(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ol).join(`
`)),o=Kd(o),o=Kp(o,e),o=jp(o,e),a=Kd(a),a=Kp(a,e),a=jp(a,e),o=Qp(o),a=Qp(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+_+o,E=f+m+a,b=Zp(s,s.VERTEX_SHADER,y),S=Zp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",L=D.trim(),k=P.trim(),q=N.trim(),V=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,S);else{let X=Jp(s,b,"vertex"),et=Jp(s,S,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+et)}else L!==""?zt("WebGLProgram: Program Info Log:",L):(k===""||q==="")&&(U=!1);U&&(A.diagnostics={runnable:V,programLog:L,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(S),x=new Ho(s,g),T=pb(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,sb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var Eb=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qd(t),e.set(t,i)),i}},Qd=class{constructor(t){this.id=Eb++,this.code=t,this.usedTimes=0}};function Ab(n){return n===hr||n===el||n===nl}function Rb(n,t,e,i,s,r){let o=new Aa,a=new jd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,A,D,P){let N=A.fog,L=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||k,q),U=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,dt=et!==void 0?et.length:0,gt=0;L.morphAttributes.position!==void 0&&(gt=1),L.morphAttributes.normal!==void 0&&(gt=2),L.morphAttributes.color!==void 0&&(gt=3);let Lt,j,pt,yt;if(U){let wt=ns[U];Lt=wt.vertexShader,j=wt.fragmentShader}else{Lt=x.vertexShader,j=x.fragmentShader;let wt=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,wt,re),pt=wt.id,yt=re.id}let Ut=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,rn=D.isBatchedMesh===!0,Bt=!!x.map,he=!!x.matcap,Le=!!V,ae=Le&&V.isPMREMTexture===!0,je=!!x.aoMap,Ne=!!x.lightMap,Kt=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,dn=!!x.displacementMap,pe=!!x.emissiveMap,Nn=!!x.metalnessMap,on=!!x.roughnessMap,Xn=x.anisotropy>0,Y=x.clearcoat>0,An=x.diffuseRoughness>0,ze=x.dispersion>0,He=x.retroreflectivity>0,xt=x.iridescence>0,Fe=x.sheen>0,O=x.transmission>0,B=Xn&&!!x.anisotropyMap,w=Y&&!!x.clearcoatMap,v=Y&&!!x.clearcoatNormalMap,C=Y&&!!x.clearcoatRoughnessMap,H=An&&!!x.diffuseRoughnessMap,z=xt&&!!x.iridescenceMap,K=xt&&!!x.iridescenceThicknessMap,nt=Fe&&!!x.sheenColorMap,Z=Fe&&!!x.sheenRoughnessMap,$=!!x.specularMap,rt=!!x.specularColorMap,ot=!!x.specularIntensityMap,F=O&&!!x.transmissionMap,it=O&&!!x.thicknessMap,ct=!!x.gradientMap,ht=!!x.alphaMap,mt=x.alphaTest>0,_t=!!x.alphaHash,Ot=!!x.extensions,ut=Qi;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ut=n.toneMapping);let ie=ae?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:Lt,fragmentShader:j,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:rn,batchingColor:rn&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:he,envMap:Le,envMapMode:Le&&V.mapping,envMapPMREM:ae,envMapMaxLod:ae?ie.length-1:null,envMapSize:ae?ie[0].width:null,aoMap:je,lightMap:Ne,bumpMap:Kt,normalMap:Pe,displacementMap:dn,emissiveMap:pe,normalMapObjectSpace:Pe&&x.normalMapType===bp,normalMapTangentSpace:Pe&&x.normalMapType===Ch,packedNormalMap:Pe&&x.normalMapType===Ch&&Ab(x.normalMap.format),metalnessMap:Nn,roughnessMap:on,anisotropy:Xn,anisotropyMap:B,clearcoat:Y,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:C,diffuseRoughness:An,diffuseRoughnessMap:H,dispersion:ze,retroreflection:He,iridescence:xt,iridescenceMap:z,iridescenceThicknessMap:K,sheen:Fe,sheenColorMap:nt,sheenRoughnessMap:Z,specularMap:$,specularColorMap:rt,specularIntensityMap:ot,transmission:O,transmissionMap:F,thicknessMap:it,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Bo&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:_t,combine:x.combine,mapUv:Bt&&p(x.map.channel),aoMapUv:je&&p(x.aoMap.channel),lightMapUv:Ne&&p(x.lightMap.channel),bumpMapUv:Kt&&p(x.bumpMap.channel),normalMapUv:Pe&&p(x.normalMap.channel),displacementMapUv:dn&&p(x.displacementMap.channel),emissiveMapUv:pe&&p(x.emissiveMap.channel),metalnessMapUv:Nn&&p(x.metalnessMap.channel),roughnessMapUv:on&&p(x.roughnessMap.channel),anisotropyMapUv:B&&p(x.anisotropyMap.channel),clearcoatMapUv:w&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:$&&p(x.specularMap.channel),specularColorMapUv:rt&&p(x.specularColorMap.channel),specularIntensityMapUv:ot&&p(x.specularIntensityMap.channel),transmissionMapUv:F&&p(x.transmissionMap.channel),thicknessMapUv:it&&p(x.thicknessMap.channel),alphaMapUv:ht&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pe||Xn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Bt||ht),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:gt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===Jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||rn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),f(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function f(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=d[x.type],I;if(T){let A=ns[T];I=sl.clone(A.uniforms)}else I=x.uniforms;return I}function E(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new Tb(n,T,x,s),c.push(I),u.set(T,I)),I}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function Cb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ib(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function em(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,_,m,f){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:f},n[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=f),t++,y}function l(d,p,g,_,m,f,y){y.reversedDepth===!0&&(m=-m);let E=a(d,p,g,_,m,f);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,p,g,_,m,f){let y=a(d,p,g,_,m,f);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,p){e.length>1&&e.sort(d||Ib),i.length>1&&i.sort(p||em),s.length>1&&s.sort(p||em)}function h(){for(let d=t,p=n.length;d<p;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Lb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nm,n.set(i,[o])):s>=r.length?(o=new nm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Db(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Nb=0;function Fb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ub(n){let t=new Pb,e=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Gt,o=new Gt;function a(c){let u=0,h=0,d=0,p=0,g=0,_=0,m=0,f=0,y=0,E=0,b=0,S=0,M=0,x=0,T=0,I=0;c.sort(Fb);for(let D=0,P=c.length;D<P;D++){let N=c[D],L=N.color,k=N.intensity,q=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hr?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=L.r*k,h+=L.g*k,d+=L.b*k;else if(N.isSunLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=V;let dt=X.getViewportCount();for(let gt=0;gt<dt;gt++)i.sunShadowMatrix[_+gt]=X.getMatrix(gt),i.sunShadowCascade[_+gt]=X._cascadeData[gt];_+=dt,g++}i.sun[p]=U,p++}else if(N.isDirectionalLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,S++}i.directional[m]=U,m++}else if(N.isSpotLight){let U=t.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(L).multiplyScalar(k),U.distance=q,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[y]=U;let X=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,X.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[y]=X.matrix,N.castShadow){let et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=V,x++}y++}else if(N.isRectAreaLight){let U=t.get(N);U.color.copy(L).multiplyScalar(k),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[E]=U,E++}else if(N.isPointLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let X=N.shadow,et=e.get(N);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,i.pointShadow[f]=et,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=N.shadow.matrix,M++}i.point[f]=U,f++}else if(N.isHemisphereLight){let U=t.get(N);U.skyColor.copy(N.color).multiplyScalar(k),U.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[b]=U,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==f||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==b||A.numSunShadows!==g||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=f,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,A.sunLength=p,A.directionalLength=m,A.pointLength=f,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=b,A.numSunShadows=g,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=T,i.version=Nb++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0,m=0,f=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let b=c[y];if(b.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),h++}else if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(b.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),o.identity(),r.copy(b.matrixWorld),r.premultiply(f),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function im(n){let t=new Ub(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ob(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new im(n),t.set(s,[a])):r>=o.length?(a=new im(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`,zb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Hb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],sm=new Gt,rl=new G,Xd=new G;function Vb(n,t,e){let i=new tr,s=new At,r=new At,o=new be,a=new za,l=new Ha,c={},u=e.maxTextureSize,h={[ar]:Jn,[Jn]:ar,[Cn]:Cn},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Bb,fragmentShader:kb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let f=this.type;this.render=function(M,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===tp&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ur),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==this.type;N&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=M.length;L<k;L++){let q=M[L],V=q.shadow;if(V===void 0){zt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let U=V.getFrameExtents();s.multiply(U),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Oo){if(q.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yn(s.x,s.y,{format:hr,type:mn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Oi(s.x,s.y,Hn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Zi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn}else q.isPointLight?(V.map=new al(s.x),V.map.depthTexture=new Ua(s.x,pi)):(V.map=new yn(s.x,s.y),V.map.depthTexture=new Oi(s.x,s.y,pi)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Zi,this.type===Xa?(V.map.depthTexture.compareFunction=X?Bd:Od,V.map.depthTexture.minFilter=Qe,V.map.depthTexture.magFilter=Qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let et=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,T);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let gt=0;gt<et;gt++){let Lt=V.getCamera(gt);if(q.isPointLight){let j=V.camera,pt=V.matrix,yt=q.distance||j.far;yt!==j.far&&(j.far=yt,j.updateProjectionMatrix()),rl.setFromMatrixPosition(q.matrixWorld),j.position.copy(rl),Xd.copy(j.position),Xd.add(zb[gt]),j.up.copy(Hb[gt]),j.lookAt(Xd),j.updateMatrixWorld(),pt.makeTranslation(-rl.x,-rl.y,-rl.z),sm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(sm,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(V.map),n.clear());let j=V.getViewport(gt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o)}i=V.getFrustum(gt),b(x,T,Lt,q,dt,this.type)}V.isPointLightShadow!==!0&&this.type===Oo&&y(V,T),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(I,A,D)};function y(M,x){let T=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:hr,type:mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,p,_,null)}function E(M,x,T,I){let A=null,D=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=T.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=A.uuid,N=x.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let k=L[N];k===void 0&&(k=A.clone(),L[N]=k,x.addEventListener("dispose",S)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Oo?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=n.properties.get(A);P.light=T}return A}function b(M,x,T,I,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Oo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let L=t.update(M),k=M.material;if(Array.isArray(k)){let q=L.groups;for(let V=0,U=q.length;V<U;V++){let X=q[V],et=k[X.materialIndex];if(et&&et.visible){let dt=E(M,et,I,D);M.onBeforeShadow(n,M,x,T,L,dt,X),n.renderBufferDirect(T,null,L,dt,M,X),M.onAfterShadow(n,M,x,T,L,dt,X)}}}else if(k.visible){let q=E(M,k,I,D);M.onBeforeShadow(n,M,x,T,L,q,null),n.renderBufferDirect(T,null,L,q,M,null),M.onAfterShadow(n,M,x,T,L,q,null)}}let N=M.children;for(let L=0,k=N.length;L<k;L++)b(N[L],x,T,I,A,D)}function S(M){M.target.removeEventListener("dispose",S);for(let T in c){let I=c[T],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Gb(n,t){function e(){let F=!1,it=new be,ct=null,ht=new be(0,0,0,0);return{setMask:function(mt){ct!==mt&&!F&&(n.colorMask(mt,mt,mt,mt),ct=mt)},setLocked:function(mt){F=mt},setClear:function(mt,_t,Ot,ut,ie){ie===!0&&(mt*=ut,_t*=ut,Ot*=ut),it.set(mt,_t,Ot,ut),ht.equals(it)===!1&&(n.clearColor(mt,_t,Ot,ut),ht.copy(it))},reset:function(){F=!1,ct=null,ht.set(-1,0,0,0)}}}function i(){let F=!1,it=!1,ct=null,ht=null,mt=null;return{setReversed:function(_t){if(it!==_t){let Ot=t.get("EXT_clip_control");_t?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),it=_t;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return it},setTest:function(_t){_t?St(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(_t){ct!==_t&&!F&&(n.depthMask(_t),ct=_t)},setFunc:function(_t){if(it&&(_t=Lp[_t]),ht!==_t){switch(_t){case _c:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=_t}},setLocked:function(_t){F=_t},setClear:function(_t){mt!==_t&&(mt=_t,it&&(_t=1-_t),n.clearDepth(_t))},reset:function(){F=!1,ct=null,ht=null,mt=null,it=!1}}}function s(){let F=!1,it=null,ct=null,ht=null,mt=null,_t=null,Ot=null,ut=null,ie=null;return{setTest:function(Ft){F||(Ft?St(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Ft){it!==Ft&&!F&&(n.stencilMask(Ft),it=Ft)},setFunc:function(Ft,wt,re){(ct!==Ft||ht!==wt||mt!==re)&&(n.stencilFunc(Ft,wt,re),ct=Ft,ht=wt,mt=re)},setOp:function(Ft,wt,re){(_t!==Ft||Ot!==wt||ut!==re)&&(n.stencilOp(Ft,wt,re),_t=Ft,Ot=wt,ut=re)},setLocked:function(Ft){F=Ft},setClear:function(Ft){ie!==Ft&&(n.clearStencil(Ft),ie=Ft)},reset:function(){F=!1,it=null,ct=null,ht=null,mt=null,_t=null,Ot=null,ut=null,ie=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,g=[],_=null,m=!1,f=null,y=null,E=null,b=null,S=null,M=null,x=null,T=new Wt(0,0,0),I=0,A=!1,D=null,P=null,N=null,L=null,k=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=U>=1):X.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=U>=2);let et=null,dt={},gt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),j=new be().fromArray(gt),pt=new be().fromArray(Lt);function yt(F,it,ct,ht){let mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(F,_t),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<ct;Ot++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(it+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return _t}let Ut={};Ut[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(wo),Pe(!1),dn(xd),St(n.CULL_FACE),Ne(Ur);function St(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Yt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function rn(F,it){return F===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===it&&d[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),d[n.DRAW_FRAMEBUFFER]=it,d[n.READ_FRAMEBUFFER]=it,!0):d[F]===it?!1:(n.bindFramebuffer(F,it),d[F]=it,!0)}function Bt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),d[F]||null}function he(F,it){let ct=g,ht=!1;if(F){ct=p.get(it),ct===void 0&&(ct=[],p.set(it,ct));let mt=F.textures;if(ct.length!==mt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ot=mt.length;_t<Ot;_t++)ct[_t]=n.COLOR_ATTACHMENT0+_t;ct.length=mt.length,ht=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ht=!0);ht&&n.drawBuffers(ct)}function Le(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let ae={[Or]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[np]:n.FUNC_REVERSE_SUBTRACT};ae[ip]=n.MIN,ae[qc]=n.MAX;let je={[sp]:n.ZERO,[ji]:n.ONE,[rp]:n.SRC_COLOR,[yd]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[cp]:n.DST_COLOR,[ap]:n.DST_ALPHA,[op]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[hp]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[fp]:n.ONE_MINUS_CONSTANT_COLOR,[pp]:n.CONSTANT_ALPHA,[mp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(F,it,ct,ht,mt,_t,Ot,ut,ie,Ft){if(F===Ur){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),F!==lr){if(F!==f||Ft!==A){if((y!==Or||S!==Or)&&(n.blendEquation(n.FUNC_ADD),y=Or,S=Or),Ft)switch(F){case Bo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.ONE,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",F);break}else switch(F){case Bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vd:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",F);break}E=null,b=null,M=null,x=null,T.set(0,0,0),I=0,f=F,A=Ft}return}mt=mt||it,_t=_t||ct,Ot=Ot||ht,(it!==y||mt!==S)&&(n.blendEquationSeparate(ae[it],ae[mt]),y=it,S=mt),(ct!==E||ht!==b||_t!==M||Ot!==x)&&(n.blendFuncSeparate(je[ct],je[ht],je[_t],je[Ot]),E=ct,b=ht,M=_t,x=Ot),(ut.equals(T)===!1||ie!==I)&&(n.blendColor(ut.r,ut.g,ut.b,ie),T.copy(ut),I=ie),f=F,A=!1}function Kt(F,it){F.side===Cn?Yt(n.CULL_FACE):St(n.CULL_FACE);let ct=F.side===Jn;it&&(ct=!ct),Pe(ct),F.blending===Bo&&F.transparent===!1?Ne(Ur):Ne(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;a.setTest(ht),ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function dn(F){F!==j0?(St(n.CULL_FACE),F!==P&&(F===xd?n.cullFace(n.BACK):F===Q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),P=F}function pe(F){F!==N&&(V&&n.lineWidth(F),N=F)}function Nn(F,it,ct){F?(St(n.POLYGON_OFFSET_FILL),(L!==it||k!==ct)&&(L=it,k=ct,o.getReversed()&&(it=-it,ct=-ct),n.polygonOffset(it,ct))):Yt(n.POLYGON_OFFSET_FILL)}function on(F){F?St(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function Xn(F){F===void 0&&(F=n.TEXTURE0+q-1),et!==F&&(n.activeTexture(F),et=F)}function Y(F,it,ct){ct===void 0&&(et===null?ct=n.TEXTURE0+q-1:ct=et);let ht=dt[ct];ht===void 0&&(ht={type:void 0,texture:void 0},dt[ct]=ht),(ht.type!==F||ht.texture!==it)&&(et!==ct&&(n.activeTexture(ct),et=ct),n.bindTexture(F,it||Ut[F]),ht.type=F,ht.texture=it)}function An(){let F=dt[et];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function xt(){try{n.texSubImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function O(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function B(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function w(){try{n.texStorage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function v(){try{n.texStorage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function C(){try{n.texImage2D(...arguments)}catch(F){Vt("WebGLState:",F)}}function H(){try{n.texImage3D(...arguments)}catch(F){Vt("WebGLState:",F)}}function z(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function K(F,it){h[F]!==it&&(n.pixelStorei(F,it),h[F]=it)}function nt(F){j.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Z(F){pt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pt.copy(F))}function $(F,it){let ct=c.get(it);ct===void 0&&(ct=new WeakMap,c.set(it,ct));let ht=ct.get(F);ht===void 0&&(ht=n.getUniformBlockIndex(it,F.name),n.uniformBlockBinding(it,ht,ht),ct.set(F,ht))}function rt(F,it,ct){let mt=c.get(it).get(F);l[mt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,ct),l[mt]=ct)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},et=null,dt={},d={},l={},p=new WeakMap,g=[],_=null,m=!1,f=null,y=null,E=null,b=null,S=null,M=null,x=null,T=new Wt(0,0,0),I=0,A=!1,D=null,P=null,N=null,L=null,k=null,j.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Yt,bindFramebuffer:rn,getBoundFramebuffer:Bt,drawBuffers:he,useProgram:Le,setBlending:Ne,setMaterial:Kt,setFlipSided:Pe,setCullFace:dn,setLineWidth:pe,setPolygonOffset:Nn,setScissorTest:on,activeTexture:Xn,bindTexture:Y,unbindTexture:An,compressedTexImage2D:ze,compressedTexImage3D:He,texImage2D:C,texImage3D:H,pixelStorei:K,getParameter:z,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:w,texStorage3D:v,texSubImage2D:xt,texSubImage3D:Fe,compressedTexSubImage2D:O,compressedTexSubImage3D:B,scissor:nt,viewport:Z,reset:ot}}function Wb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,h=new Set,d,p=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,v){return m?new OffscreenCanvas(w,v):wa("canvas")}function y(w,v,C){let H=1,z=B(w);if((z.width>C||z.height>C)&&(H=C/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let K=Math.floor(H*z.width),nt=Math.floor(H*z.height);d===void 0&&(d=f(K,nt));let Z=v?f(K,nt):d;return Z.width=K,Z.height=nt,Z.getContext("2d").drawImage(w,0,0,K,nt),zt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+nt+")."),Z}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),w;return w}function E(w){return w.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){n.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,v,C,H,z,K=!1){if(w!==null){if(n[w]!==void 0)return n[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt;H&&(nt=t.get("EXT_texture_norm16"),nt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(C===n.FLOAT&&(Z=n.R32F),C===n.HALF_FLOAT&&(Z=n.R16F),C===n.UNSIGNED_BYTE&&(Z=n.R8),C===n.UNSIGNED_SHORT&&nt&&(Z=nt.R16_EXT),C===n.SHORT&&nt&&(Z=nt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(Z=n.R8UI),C===n.UNSIGNED_SHORT&&(Z=n.R16UI),C===n.UNSIGNED_INT&&(Z=n.R32UI),C===n.BYTE&&(Z=n.R8I),C===n.SHORT&&(Z=n.R16I),C===n.INT&&(Z=n.R32I)),v===n.RG&&(C===n.FLOAT&&(Z=n.RG32F),C===n.HALF_FLOAT&&(Z=n.RG16F),C===n.UNSIGNED_BYTE&&(Z=n.RG8),C===n.UNSIGNED_SHORT&&nt&&(Z=nt.RG16_EXT),C===n.SHORT&&nt&&(Z=nt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(Z=n.RG8UI),C===n.UNSIGNED_SHORT&&(Z=n.RG16UI),C===n.UNSIGNED_INT&&(Z=n.RG32UI),C===n.BYTE&&(Z=n.RG8I),C===n.SHORT&&(Z=n.RG16I),C===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),C===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),C===n.UNSIGNED_INT&&(Z=n.RGB32UI),C===n.BYTE&&(Z=n.RGB8I),C===n.SHORT&&(Z=n.RGB16I),C===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),C===n.UNSIGNED_INT&&(Z=n.RGBA32UI),C===n.BYTE&&(Z=n.RGBA8I),C===n.SHORT&&(Z=n.RGBA16I),C===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(C===n.UNSIGNED_SHORT&&nt&&(Z=nt.RGB16_EXT),C===n.SHORT&&nt&&(Z=nt.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let $=K?Sa:xe.getTransfer(z);C===n.FLOAT&&(Z=n.RGBA32F),C===n.HALF_FLOAT&&(Z=n.RGBA16F),C===n.UNSIGNED_BYTE&&(Z=$===De?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&nt&&(Z=nt.RGBA16_EXT),C===n.SHORT&&nt&&(Z=nt.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(w,v){let C;return w?v===null||v===pi||v===Br?C=n.DEPTH24_STENCIL8:v===Hn?C=n.DEPTH32F_STENCIL8:v===ko&&(C=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Br?C=n.DEPTH_COMPONENT24:v===Hn?C=n.DEPTH_COMPONENT32F:v===ko&&(C=n.DEPTH_COMPONENT16),C}function T(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==Qe?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function I(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),_.register(w,v,v)}function A(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function D(w){N(w.target)}function P(w){L(w.target)}function N(w){w.removeEventListener("dispose",D),A(w),q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function L(w){w.removeEventListener("dispose",P),A(w),U(w)}function k(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):N(v))}g.clear(),h.clear()}function q(w){let v=i.get(w);if(v.__webglInit===void 0)return;let C=w.source,H=p.get(C);if(H){let z=H[v.__cacheKey];z.usedTimes--,z.usedTimes===0&&V(w),Object.keys(H).length===0&&p.delete(C)}i.remove(w)}function V(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let C=w.source,H=p.get(C);delete H[v.__cacheKey],o.memory.textures--}function U(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let C=w.depthTexture;if(C&&C.renderTarget===w&&N(C),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let K=0;K<v.__webglFramebuffer[z].length;K++)n.deleteFramebuffer(v.__webglFramebuffer[z][K]);else n.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)n.deleteFramebuffer(v.__webglFramebuffer[z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=w.textures;for(let z=0,K=H.length;z<K;z++){let nt=i.get(H[z]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(H[z])}i.remove(w)}let X=0;function et(){X=0}function dt(){return X}function gt(w){X=w}function Lt(){let w=X;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function j(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function pt(w,v){let C=i.get(w);if(w.isVideoTexture&&Fe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&C.__version!==w.version){let H=w.image;if(H===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(C,w,v);return}}else w.isExternalTexture&&(C.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+v)}function yt(w,v){let C=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&C.__version!==w.version){Ne(C,w,v);return}else w.isExternalTexture&&(C.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+v)}function Ut(w,v){let C=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&C.__version!==w.version){Ne(C,w,v);return}e.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+v)}function St(w,v){let C=i.get(w);if(w.version>0&&C.__version!==w.version){Kt(C,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+v)}let Yt={[ws]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Ec]:n.MIRRORED_REPEAT},rn={[nn]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[Id]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[_p]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},Bt={[Sp]:n.NEVER,[kd]:n.ALWAYS,[wp]:n.LESS,[Od]:n.LEQUAL,[Tp]:n.EQUAL,[Bd]:n.GEQUAL,[Ep]:n.GREATER,[Ap]:n.NOTEQUAL};function he(w,v){let C=v.magFilter,H=v.minFilter;if(v.type===Hn&&v.format!==Zi&&v.format!==ts&&t.has("OES_texture_float_linear")===!1&&((C!==nn||H!==nn&&H!==Xc)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=nn,H=H!==nn&&H!==Qe&&v.mipmaps.length>0?Xc:nn),n.texParameteri(w,n.TEXTURE_WRAP_S,Yt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Yt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Yt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,rn[C]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,rn[H]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==Id&&v.minFilter!==Ps||v.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Le(w,v){let C=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),I(v));let H=v.source,z=p.get(H);z===void 0&&(z={},p.set(H,z));let K=j(v);if(K!==w.__cacheKey){z[K]===void 0&&(z[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,C=!0),z[K].usedTimes++;let nt=z[w.__cacheKey];nt!==void 0&&(z[w.__cacheKey].usedTimes--,nt.usedTimes===0&&V(v)),w.__cacheKey=K,w.__webglTexture=z[K].texture}return C}function ae(w,v,C){return Math.floor(Math.floor(w/C)/v)}function je(w,v,C,H){let K=w.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,C,H,v.data);else{K.sort((ot,F)=>ot.start-F.start);let nt=0;for(let ot=1;ot<K.length;ot++){let F=K[nt],it=K[ot],ct=F.start+F.count,ht=ae(it.start,v.width,4),mt=ae(F.start,v.width,4);it.start<=ct+1&&ht===mt&&ae(it.start+it.count-1,v.width,4)===ht?F.count=Math.max(F.count,it.start+it.count-F.start):(++nt,K[nt]=it)}K.length=nt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ot=0,F=K.length;ot<F;ot++){let it=K[ot],ct=Math.floor(it.start/4),ht=Math.ceil(it.count/4),mt=ct%v.width,_t=Math.floor(ct/v.width),Ot=ht,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,mt,_t,Ot,ut,C,H,v.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function Ne(w,v,C){let H=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=n.TEXTURE_3D);let z=Le(w,v),K=v.source;e.bindTexture(H,w.__webglTexture,n.TEXTURE0+C);let nt=i.get(K);if(K.version!==nt.__version||z===!0){if(e.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ie=v.colorSpace===Ds?null:xe.getPrimaries(v.colorSpace),Ft=v.colorSpace===Ds||ut===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let $=y(v.image,!1,s.maxTextureSize);$=O(v,$);let rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type),F=M(v.internalFormat,rt,ot,v.normalized,v.colorSpace,v.isVideoTexture);he(H,v);let it,ct=v.mipmaps,ht=v.isVideoTexture!==!0,mt=nt.__version===void 0||z===!0,_t=K.dataReady,Ot=T(v,$);if(v.isDepthTexture)F=x(v.format===ts,v.type),mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,F,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,rt,ot,null));else if(v.isDataTexture)if(ct.length>0){ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,F,ct[0].width,ct[0].height);for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],ht?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,ot,it.data):e.texImage2D(n.TEXTURE_2D,ut,F,it.width,it.height,0,rt,ot,it.data);v.generateMipmaps=!1}else ht?(mt&&e.texStorage2D(n.TEXTURE_2D,Ot,F,$.width,$.height),_t&&je(v,$,rt,ot)):e.texImage2D(n.TEXTURE_2D,0,F,$.width,$.height,0,rt,ot,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ht&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,F,ct[0].width,ct[0].height,$.depth);for(let ut=0,ie=ct.length;ut<ie;ut++)if(it=ct[ut],v.format!==Ln)if(rt!==null)if(ht){if(_t)if(v.layerUpdates.size>0){let Ft=Wd(it.width,it.height,v.format,v.type);for(let wt of v.layerUpdates){let re=it.data.subarray(wt*Ft/it.data.BYTES_PER_ELEMENT,(wt+1)*Ft/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,wt,it.width,it.height,1,rt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,$.depth,rt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,F,it.width,it.height,$.depth,0,it.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,$.depth,rt,ot,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,F,it.width,it.height,$.depth,0,rt,ot,it.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,F,ct[0].width,ct[0].height);for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],v.format!==Ln?rt!==null?ht?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,F,it.width,it.height,0,it.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,ot,it.data):e.texImage2D(n.TEXTURE_2D,ut,F,it.width,it.height,0,rt,ot,it.data)}else if(v.isDataArrayTexture)if(ht){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,F,$.width,$.height,$.depth),_t)if(v.layerUpdates.size>0){let ut=Wd($.width,$.height,v.format,v.type);for(let ie of v.layerUpdates){let Ft=$.data.subarray(ie*ut/$.data.BYTES_PER_ELEMENT,(ie+1)*ut/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,rt,ot,Ft)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,ot,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,$.width,$.height,$.depth,0,rt,ot,$.data);else if(v.isData3DTexture)ht?(mt&&e.texStorage3D(n.TEXTURE_3D,Ot,F,$.width,$.height,$.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,ot,$.data)):e.texImage3D(n.TEXTURE_3D,0,F,$.width,$.height,$.depth,0,rt,ot,$.data);else if(v.isFramebufferTexture){if(mt)if(ht)e.texStorage2D(n.TEXTURE_2D,Ot,F,$.width,$.height);else{let ut=$.width,ie=$.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,F,ut,ie,0,rt,ot,null),ut>>=1,ie>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ut){ut.appendChild($),h.add(v),ut.onpaint=re=>{let fn=re.changedElements;for(let Ii of h)fn.includes(Ii.image)&&(Ii.needsUpdate=!0)},ut.requestPaint();return}let ie;try{ie=ut.getElementImageDefaultSize($)}catch(re){if(re.name!=="InvalidStateError")throw re;ut.requestPaint();return}let Ft=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(Ft===0||wt===0)return;(mt||w.__width!==Ft||w.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Ft,w.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Ft,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ht&&mt){let ut=B(ct[0]);e.texStorage2D(n.TEXTURE_2D,Ot,F,ut.width,ut.height)}for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],ht?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,rt,ot,it):e.texImage2D(n.TEXTURE_2D,ut,F,rt,ot,it);v.generateMipmaps=!1}else if(ht){if(mt){let ut=B($);e.texStorage2D(n.TEXTURE_2D,Ot,F,ut.width,ut.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,ot,$)}else e.texImage2D(n.TEXTURE_2D,0,F,rt,ot,$);E(v)&&v.mipmapsAutoUpdate===!0&&b(H),nt.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Kt(w,v,C){if(v.image.length!==6)return;let H=Le(w,v),z=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+C);let K=i.get(z);if(z.version!==K.__version||H===!0){e.activeTexture(n.TEXTURE0+C);let nt=xe.getPrimaries(xe.workingColorSpace),Z=v.colorSpace===Ds?null:xe.getPrimaries(v.colorSpace),$=v.colorSpace===Ds||nt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,F=[];for(let wt=0;wt<6;wt++)!rt&&!ot?F[wt]=y(v.image[wt],!0,s.maxCubemapSize):F[wt]=ot?v.image[wt].image:v.image[wt],F[wt]=O(v,F[wt]);let it=F[0],ct=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),mt=M(v.internalFormat,ct,ht,v.normalized,v.colorSpace),_t=v.isVideoTexture!==!0,Ot=K.__version===void 0||H===!0,ut=z.dataReady,ie=T(v,it);he(n.TEXTURE_CUBE_MAP,v);let Ft;if(v.isDepthTexture){if(mt=x(v.format===ts,v.type),Ot)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,it.width,it.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,it.width,it.height,0,ct,ht,null)}else if(rt){_t&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,mt,it.width,it.height);for(let wt=0;wt<6;wt++){Ft=F[wt].mipmaps;for(let re=0;re<Ft.length;re++){let fn=Ft[re];v.format!==Ln?ct!==null?_t?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,fn.width,fn.height,ct,fn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,mt,fn.width,fn.height,0,fn.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,fn.width,fn.height,ct,ht,fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,mt,fn.width,fn.height,0,ct,ht,fn.data)}}}else{if(Ft=v.mipmaps,_t&&Ot){Ft.length>0&&ie++;let wt=B(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(ot){_t?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,F[wt].width,F[wt].height,ct,ht,F[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,F[wt].width,F[wt].height,0,ct,ht,F[wt].data);for(let re=0;re<Ft.length;re++){let Ii=Ft[re].image[wt].image;_t?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,Ii.width,Ii.height,ct,ht,Ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,mt,Ii.width,Ii.height,0,ct,ht,Ii.data)}}else{_t?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ct,ht,F[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,ct,ht,F[wt]);for(let re=0;re<Ft.length;re++){let fn=Ft[re];_t?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,ct,ht,fn.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,mt,ct,ht,fn.image[wt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),K.__version=z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Pe(w,v,C,H,z,K){let nt=r.convert(C.format,C.colorSpace),Z=r.convert(C.type),$=M(C.internalFormat,nt,Z,C.normalized,C.colorSpace),rt=i.get(v),ot=i.get(C);if(ot.__renderTarget=v,!rt.__hasExternalTextures){let F=Math.max(1,v.width>>K),it=Math.max(1,v.height>>K);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?e.texImage3D(z,K,$,F,it,v.depth,0,nt,Z,null):e.texImage2D(z,K,$,F,it,0,nt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,z,ot.__webglTexture,0,He(v)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,z,ot.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dn(w,v,C){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let H=v.depthTexture,z=H&&H.isDepthTexture?H.type:null,K=x(v.stencilBuffer,z),nt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(v),K,v.width,v.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,w)}else{let H=v.textures;for(let z=0;z<H.length;z++){let K=H[z],nt=r.convert(K.format,K.colorSpace),Z=r.convert(K.type),$=M(K.internalFormat,nt,Z,K.normalized,K.colorSpace);xt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(v),$,v.width,v.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(w,v,C){let H=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(v.depthTexture);z.__renderTarget=v;let K=H?v.depthTexture.image[0]:v.depthTexture.image;(!z.__webglTexture||K.width!==v.width||K.height!==v.height)&&(K.width=v.width,K.height=v.height,v.depthTexture.needsUpdate=!0),H?St(v.depthTexture,0):pt(v.depthTexture,0);let nt=z.__webglTexture,Z=He(v),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,rt=v.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Zi)xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,$,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,rt,$,nt,0);else if(v.depthTexture.format===ts)xt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,$,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,rt,$,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(w){let v=i.get(w),C=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let H=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),v.__depthDisposeCallback=z}v.__boundDepthTexture=H}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(C)for(let H=0;H<6;H++)pe(v.__webglFramebuffer[H],w,H);else w.texture.mipmaps.length>0?pe(v.__webglFramebuffer[0],w,0):pe(v.__webglFramebuffer,w,0);else if(C){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=n.createRenderbuffer(),dn(v.__webglDepthbuffer[H],w,!1);else{let z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,K)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),dn(v.__webglDepthbuffer,w,!1);else{let z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function on(w,v,C){let H=i.get(w);v!==void 0&&Pe(H.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Nn(w)}function Xn(w){let v=w.texture,C=i.get(w),H=i.get(v);w.addEventListener("dispose",P),I(w);let z=w.textures,K=w.isWebGLCubeRenderTarget===!0,nt=z.length>1;if(nt||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=v.version,o.memory.textures++),K){C.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){C.__webglFramebuffer[Z]=[];for(let $=0;$<v.mipmaps.length;$++)C.__webglFramebuffer[Z][$]=n.createFramebuffer()}else C.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){C.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)C.__webglFramebuffer[Z]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(nt)for(let Z=0,$=z.length;Z<$;Z++){let rt=i.get(z[Z]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&xt(w)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let Z=0;Z<z.length;Z++){let $=z[Z];C.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[Z]);let rt=r.convert($.format,$.colorSpace),ot=r.convert($.type),F=M($.internalFormat,rt,ot,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),it=He(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,F,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,C.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),dn(C.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),he(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Pe(C.__webglFramebuffer[Z][$],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Pe(C.__webglFramebuffer[Z],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(nt){for(let Z=0,$=z.length;Z<$;Z++){let rt=z[Z],ot=i.get(rt),F=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(F=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,ot.__webglTexture),he(F,rt),Pe(C.__webglFramebuffer,w,rt,n.COLOR_ATTACHMENT0+Z,F,0),E(rt)&&b(F)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,H.__webglTexture),he(Z,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Pe(C.__webglFramebuffer[$],w,v,n.COLOR_ATTACHMENT0,Z,$);else Pe(C.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Z,0);E(v)?b(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Nn(w)}function Y(w){let v=w.textures;for(let C=0,H=v.length;C<H;C++){let z=v[C];if(E(z)&&z.mipmapsAutoUpdate===!0){let K=S(w),nt=i.get(z).__webglTexture;e.bindTexture(K,nt),b(K),e.unbindTexture()}}}let An=[];function ze(w){if(w.samples>0){if(xt(w)===!1){let v=w.textures,C=w.width,H=w.height,z=n.COLOR_BUFFER_BIT,K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(w),Z=v.length>1;if(Z)for(let rt=0;rt<v.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let rt=0;rt<v.length;rt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ot=i.get(v[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,C,H,0,0,C,H,z,n.NEAREST),l===!0&&(An.length=0,An.push(n.COLOR_ATTACHMENT0+rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&An.push(K),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let rt=0;rt<v.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ot=i.get(v[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function He(w){return Math.min(s.maxSamples,w.samples)}function xt(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(w){let v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function O(w,v){let C=w.colorSpace,H=w.format,z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||C!==Dr&&C!==Ds&&(xe.getTransfer(C)===De?(H!==Ln||z!==ii)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",C)),v}function B(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=et,this.getTextureUnits=dt,this.setTextureUnits=gt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=Ut,this.setTextureCube=St,this.rebindTextures=on,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=xt,this.dispose=k}function qb(n,t){function e(i,s=Ds){let r,o=xe.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ld)return n.BYTE;if(i===Pd)return n.SHORT;if(i===ko)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===mn)return n.HALF_FLOAT;if(i===Fd)return n.ALPHA;if(i===Ud)return n.RGB;if(i===Ln)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===hr)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===tl)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===sh||i===rh||i===oh||i===ah||i===el||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ih||i===sh)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oh)return r.COMPRESSED_R11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(i===el)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===bh||i===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===wh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sh)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Ah||i===nl||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ee({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new tf,f={},y=e.getContextAttributes(),E=null,b=null,S=[],M=[],x=new At,T=null,I=null,A=new In;A.viewport=new be;let D=new In;D.viewport=new be;let P=[A,D],N=new Wc,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=S[j];return pt===void 0&&(pt=new Ro,S[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=S[j];return pt===void 0&&(pt=new Ro,S[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=S[j];return pt===void 0&&(pt=new Ro,S[j]=pt),pt.getHandSpace()};function q(j){let pt=M.indexOf(j.inputSource);if(pt===-1)return;let yt=S[pt];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let j=0;j<S.length;j++){let pt=M[j];pt!==null&&(M[j]=null,S[j].disconnect(pt))}L=null,k=null,m.reset();for(let j in f)delete f[j];if(t.setRenderTarget(E),p=null,d=null,h=null,s=null,b=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ut=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?ts:Zi,Ut=y.stencil?Br:pi);let Yt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new yn(d.textureWidth,d.textureHeight,{format:Ln,type:ii,depthTexture:new Oi(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new yn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(j){for(let pt=0;pt<j.removed.length;pt++){let yt=j.removed[pt],Ut=M.indexOf(yt);Ut>=0&&(M[Ut]=null,S[Ut].disconnect(yt))}for(let pt=0;pt<j.added.length;pt++){let yt=j.added[pt],Ut=M.indexOf(yt);if(Ut===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=M.length){M.push(yt),Ut=Yt;break}else if(M[Yt]===null){M[Yt]=yt,Ut=Yt;break}if(Ut===-1)break}let St=S[Ut];St&&St.connect(yt)}}function X(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),N.near=D.near=A.near=pt,N.far=D.far=A.far=yt,(L!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,k=N.far),N.layers.mask=j.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ut=j.parent,St=N.cameras;X(N,Ut);for(let Yt=0;Yt<St.length;Yt++)X(St[Yt],Ut);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),et(j,N,Ut)};function et(j,pt,yt){yt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return f[j]};let dt=null;function gt(j,pt){if(u=pt.getViewerPose(c||o),g=pt,u!==null){let yt=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ut=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,Ut=!0);for(let Bt=0;Bt<yt.length;Bt++){let he=yt[Bt],Le=null;if(p!==null)Le=p.getViewport(he);else{let je=h.getViewSubImage(d,he);Le=je.viewport,Bt===0&&(t.setRenderTargetTextures(b,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(b))}let ae=P[Bt];ae===void 0&&(ae=new In,ae.layers.enable(Bt),ae.viewport=new be,P[Bt]=ae),ae.matrix.fromArray(he.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(he.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Le.x,Le.y,Le.width,Le.height),Bt===0&&(N.matrix.copy(ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ut===!0&&N.cameras.push(ae)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Bt=h.getDepthInformation(yt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let Bt=0;Bt<yt.length;Bt++){let he=yt[Bt].camera;if(he){let Le=f[he];Le||(Le=new Oa,f[he]=Le);let ae=h.getCameraImage(he);Le.sourceTexture=ae}}}}for(let yt=0;yt<S.length;yt++){let Ut=M[yt],St=S[yt];Ut!==null&&St!==void 0&&St.update(Ut,pt,c||o)}dt&&dt(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Lt=new rm;Lt.setAnimationLoop(gt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}},Zb=new Gt,mm=new Xt;mm.set(-1,0,0,0,1,0,0,0,1);function $b(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Hd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,E,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Jn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Jn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),E=y.envMap,b=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mm),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jb(n,t,e,i){let s={},r={};function o(y,E){let b=E.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,E){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let S=E.program;i.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let E=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],b=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,x=b.length;M<x;M++){let T=b[M];if(Array.isArray(T))for(let I=0,A=T.length;I<A;I++)u(T[I],M,I,S);else u(T,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,E,b,S){if(d(y,E,b,S)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let A=x[I],D=_(A,!0);h(A,y.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function h(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function d(y,E,b,S){let M=y.value,x=E+"_"+b;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let T=S[x],I=!1;for(let A=0;A<M.length;A++)p(M[A],T,A)===!0&&(I=!0);return I}return p(M,S,x)}function p(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{let S=E[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let E=y.uniforms,b=0,S=16;for(let x=0,T=E.length;x<T;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,D=I.length;A<D;A++){let P=I[A],N=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(E[x])||Array.isArray(P.value),k=b;for(let V=0,U=N.length;V<U;V++){let X=N[V],et=_(X,L),dt=b%S,gt=dt%et.boundary,Lt=dt+gt;b+=gt,Lt!==0&&S-Lt<et.storage&&(b+=S-Lt),V===0&&(k=b),b+=et.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((b-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let M=b%S;return M>0&&(b+=S-M),y.__size=b,y.__cache={},this}function _(y,E){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let E=y.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var Kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function jb(){return es===null&&(es=new ti(Kb,16,16,hr,mn),es.name="DFG_LUT",es.minFilter=Qe,es.magFilter=Qe,es.wrapS=Xi,es.wrapT=Xi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var Oh=class{constructor(t={}){let{canvas:e=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=p,m=new Set([jc,Kc,Jc]),f=new Set([ii,pi,ko,Br,Zc,$c]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,P=null,N=null,L=null,k=null;this._outputColorSpace=kn;let q=0,V=0,U=null,X=-1,et=null,dt=new be,gt=new be,Lt=null,j=new Wt(0),pt=0,yt=e.width,Ut=e.height,St=1,Yt=null,rn=null,Bt=new be(0,0,yt,Ut),he=new be(0,0,yt,Ut),Le=!1,ae=new tr,je=new Pc,Ne=!1,Kt=!1,Pe=new Gt,dn=new G,pe=new be,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function Xn(){return U===null?St:1}let Y=i;function An(R,W){return e.getContext(R,W)}let ze,He,xt,Fe,O,B,w,v,C,H,z,K,nt,Z,$,rt,ot,F,it,ct,ht,mt,_t;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",wt,!1),Y===null){let W="webgl2";if(Y=An(W,R),Y===null)throw An(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(R){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Vt("WebGLRenderer: "+R.message),R}function Ot(){ze=new cy(Y),ze.init(),ht=new qb(Y,ze),He=new j_(Y,ze,t,ht),xt=new Gb(Y,ze),He.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),N=Y.createFramebuffer(),L=Y.createFramebuffer(),k=Y.createFramebuffer(),Fe=new dy(Y),O=new Cb,B=new Wb(Y,ze,xt,O,He,ht,Fe),w=new ly(A),v=new ux(Y),mt=new J_(Y,v),C=new hy(Y,v,Fe,mt),H=new py(Y,C,v,mt,Fe),F=new fy(Y,He,B),$=new Q_(O),z=new Rb(A,w,ze,He,mt,$),K=new $b(A,O),nt=new Lb,Z=new Ob(ze),ot=new $_(A,w,xt,H,g,l),rt=new Vb(A,H,He),_t=new Jb(Y,Fe,He,xt),it=new K_(Y,ze,Fe),ct=new uy(Y,ze,Fe),Fe.programs=z.programs,A.capabilities=He,A.extensions=ze,A.properties=O,A.renderLists=nt,A.shadowMap=rt,A.state=xt,A.info=Fe}_!==ii&&(I=new gy(_,e.width,e.height,a,s,r));let ut=new ef(A,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R===void 0||R===St||(St=R,this.setSize(yt,Ut,!1))},this.getSize=function(R){return R.set(yt,Ut)},this.setSize=function(R,W,st=!0){if(ut.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=R,Ut=W,e.width=Math.floor(R*St),e.height=Math.floor(W*St),st===!0&&(e.style.width=R+"px",e.style.height=W+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(yt*St,Ut*St).floor()},this.setDrawingBufferSize=function(R,W,st){yt=R,Ut=W,St=st,e.width=Math.floor(R*st),e.height=Math.floor(W*st),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(_===ii){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(dt)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,W,st,Q){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,W,st,Q),xt.viewport(dt.copy(Bt).multiplyScalar(Xn()).round())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,W,st,Q){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,W,st,Q),xt.scissor(gt.copy(he).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(R){xt.setScissorTest(Le=R)},this.setOpaqueSort=function(R){Yt=R},this.setTransparentSort=function(R){rn=R},this.getClearColor=function(R){return R.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,st=!0){let Q=0;if(R){let tt=!1;if(U!==null){let bt=U.texture.format;tt=m.has(bt)}if(tt){let bt=U.texture.type,Pt=f.has(bt),Mt=ot.getClearColor(),Et=ot.getClearAlpha(),kt=Mt.r,qt=Mt.g,ge=Mt.b;Pt?(y[0]=kt,y[1]=qt,y[2]=ge,y[3]=Et,Y.clearBufferuiv(Y.COLOR,0,y)):(E[0]=kt,E[1]=qt,E[2]=ge,E[3]=Et,Y.clearBufferiv(Y.COLOR,0,E))}else Q|=Y.COLOR_BUFFER_BIT}W&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),ot.dispose(),nt.dispose(),Z.dispose(),B.dispose(),O.dispose(),w.dispose(),H.dispose(),C.dispose(),mt.dispose(),_t.dispose(),z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",l0),ut.removeEventListener("sessionend",c0),Tr.stop()};function ie(R){R.preventDefault(),Ta("WebGLRenderer: Context Lost."),D=!0}function Ft(){Ta("WebGLRenderer: Context Restored."),D=!1;let R=Fe.autoReset,W=rt.enabled,st=rt.autoUpdate,Q=rt.needsUpdate,tt=rt.type;Ot(),Fe.autoReset=R,rt.enabled=W,rt.autoUpdate=st,rt.needsUpdate=Q,rt.type=tt}function wt(R){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let W=R.target;W.removeEventListener("dispose",re),fn(W)}function fn(R){Ii(R),O.remove(R)}function Ii(R){let W=O.get(R).programs;W!==void 0&&(W.forEach(function(st){z.releaseProgram(st)}),(R.isShaderMaterial||R.isNodeMaterial)&&z.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,st,Q,tt,bt){W===null&&(W=Nn);let Pt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Mt=g1(R,W,st,Q,tt);xt.setMaterial(Q,Pt);let Et=st.index,kt=1;if(Q.wireframe===!0){if(Et=C.getWireframeAttribute(st),Et===void 0)return;kt=2}let qt=st.drawRange,ge=st.attributes.position,Nt=qt.start*kt,ue=(qt.start+qt.count)*kt;bt!==null&&(Nt=Math.max(Nt,bt.start*kt),ue=Math.min(ue,(bt.start+bt.count)*kt)),Et!==null?(Nt=Math.max(Nt,0),ue=Math.min(ue,Et.count)):ge!=null&&(Nt=Math.max(Nt,0),ue=Math.min(ue,ge.count));let an=ue-Nt;if(an<0||an===1/0)return;mt.setup(tt,Q,Mt,st,Et);let qe,Ve=it;if(Et!==null&&(qe=v.get(Et),Ve=ct,Ve.setIndex(qe)),tt.isMesh)Q.wireframe===!0?(xt.setLineWidth(Q.wireframeLinewidth*Xn()),Ve.setMode(Y.LINES)):Ve.setMode(Y.TRIANGLES);else if(tt.isLine){let Fn=Q.linewidth;Fn===void 0&&(Fn=1),xt.setLineWidth(Fn*Xn()),tt.isLineSegments?Ve.setMode(Y.LINES):tt.isLineLoop?Ve.setMode(Y.LINE_LOOP):Ve.setMode(Y.LINE_STRIP)}else tt.isPoints?Ve.setMode(Y.POINTS):tt.isSprite&&Ve.setMode(Y.TRIANGLES);if(tt.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ve.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Fn=tt._multiDrawStarts,Dt=tt._multiDrawCounts,Yn=tt._multiDrawCount,Ie=Et?v.get(Et).bytesPerElement:1,Er=O.get(Q).currentProgram.getUniforms();for(let Un=0;Un<Yn;Un++)Er.setValue(Y,"_gl_DrawID",Un),Ve.render(Fn[Un]/Ie,Dt[Un])}else if(tt.isInstancedMesh)Ve.renderInstances(Nt,an,tt.count);else if(st.isInstancedBufferGeometry){let Fn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Dt=Math.min(st.instanceCount,Fn);Ve.renderInstances(Nt,an,Dt)}else Ve.render(Nt,an)};function a0(R,W,st,Q){P!==null&&R.isNodeMaterial&&P.setObject(Q,R),Ne===!0&&$.setState(R,st,!1),R.transparent===!0&&R.side===Cn&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,da(R,W,Q),R.side=ar,R.needsUpdate=!0,da(R,W,Q),R.side=Cn):da(R,W,Q)}this.compile=function(R,W,st=null){st===null&&(st=R),P!==null&&P.renderStart(R,W,st),M=Z.get(st),M.init(W),T.push(M),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),R!==st&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),Kt=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Kt),Ne===!0&&$.setGlobalState(this.clippingPlanes,W),P!==null&&rt.render(M.state.shadowsArray,st,W);let Q=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let bt=tt.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Mt=bt[Pt];a0(Mt,st,W,tt),Q.add(Mt)}else a0(bt,st,W,tt),Q.add(bt)}),M=T.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(R,W,st=null){let Q=this.compile(R,W,st);return new Promise(tt=>{function bt(){if(Q.forEach(function(Pt){let Et=O.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&Q.delete(Pt)}),Q.size===0){tt(R);return}setTimeout(bt,10)}ze.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Du=null;function p1(R){Du&&Du(R)}function l0(){Tr.stop()}function c0(){Tr.start()}let Tr=new rm;Tr.setAnimationLoop(p1),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(R){Du=R,ut.setAnimationLoop(R),R===null?Tr.stop():Tr.start()},ut.addEventListener("sessionstart",l0),ut.addEventListener("sessionend",c0),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(R,W);let st=ut.enabled===!0&&ut.isPresenting===!0,Q=I!==null&&(U===null||st)&&I.begin(A,U);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(W),W=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,W,U),M=Z.get(R,T.length),M.init(W),M.state.textureUnits=B.getTextureUnits(),T.push(M),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?je.setFromArrayCamera(W):ae.setFromProjectionMatrix(Pe,yi,W.reversedDepth),Kt=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Kt),S=nt.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&Nu(Pt,W,-1/0,A.sortObjects)}Nu(R,W,0,A.sortObjects),S.finish(),P!==null&&P.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Yt,rn),on=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,on&&ot.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&$.beginShadows();let tt=M.state.shadowsArray;if(rt.render(tt,R,W),Ne===!0&&$.endShadows(),(Q&&I.hasRenderPass())===!1){let Pt=S.opaque,Mt=S.transmissive;if(M.setupLights(),W.isArrayCamera){let Et=W.cameras;if(Mt.length>0)for(let kt=0,qt=Et.length;kt<qt;kt++){let ge=Et[kt];u0(Pt,Mt,R,ge)}on&&ot.render(R);for(let kt=0,qt=Et.length;kt<qt;kt++){let ge=Et[kt];h0(S,R,ge,ge.viewport)}}else Mt.length>0&&u0(Pt,Mt,R,W),on&&ot.render(R),h0(S,R,W)}U!==null&&V===0&&(B.updateMultisampleRenderTarget(U),B.updateRenderTargetMipmap(U)),Q&&I.end(A),R.isScene===!0&&R.onAfterRender(A,R,W),mt.resetDefaultState(),X=-1,et=null,T.pop(),T.length>0?(M=T[T.length-1],B.setTextureUnits(M.state.textureUnits),Ne===!0&&$.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,P!==null&&P.renderEnd()};function Nu(R,W,st,Q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Pt=W.isArrayCamera?je:ae;if(!R.frustumCulled||R.intersectsFrustum(Pt)){Q&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pe);let Mt=H.update(R),Et=R.material;Et.visible&&S.push(R,Mt,Et,st,pe.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Pt=W.isArrayCamera?je:ae;if(!R.frustumCulled||R.intersectsFrustum(Pt)){let Mt=H.update(R),Et=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),pe.copy(Mt.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(Pe)),Array.isArray(Et)){let kt=Mt.groups;for(let qt=0,ge=kt.length;qt<ge;qt++){let Nt=kt[qt],ue=Et[Nt.materialIndex];ue&&ue.visible&&S.push(R,Mt,ue,st,pe.z,Nt,W)}}else Et.visible&&S.push(R,Mt,Et,st,pe.z,null,W)}}}let bt=R.children;for(let Pt=0,Mt=bt.length;Pt<Mt;Pt++)Nu(bt[Pt],W,st,Q)}function h0(R,W,st,Q){let{opaque:tt,transmissive:bt,transparent:Pt}=R;M.setupLightsView(st),Ne===!0&&$.setGlobalState(A.clippingPlanes,st),Q&&xt.viewport(dt.copy(Q)),tt.length>0&&zl(tt,W,st),bt.length>0&&zl(bt,W,st),Pt.length>0&&zl(Pt,W,st),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function u0(R,W,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Nt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new yn(1,1,{generateMipmaps:!0,type:Nt?mn:ii,minFilter:Ps,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let bt=M.state.transmissionRenderTarget[Q.id],Pt=Q.viewport||dt;bt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Et=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(j),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),on&&ot.render(st);let qt=A.toneMapping;A.toneMapping=Qi;let ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),Ne===!0&&$.setGlobalState(A.clippingPlanes,Q),zl(R,st,Q),B.updateMultisampleRenderTarget(bt),B.updateRenderTargetMipmap(bt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ue=0,an=W.length;ue<an;ue++){let qe=W[ue],{object:Ve,geometry:Fn,material:Dt,group:Yn}=qe;if(Dt.side===Cn&&Ve.layers.test(Q.layers)){let Ie=Dt.side;Dt.side=Jn,Dt.needsUpdate=!0,d0(Ve,st,Q,Fn,Dt,Yn),Dt.side=Ie,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(B.updateMultisampleRenderTarget(bt),B.updateRenderTargetMipmap(bt))}A.setRenderTarget(Mt,Et,kt),A.setClearColor(j,pt),ge!==void 0&&(Q.viewport=ge),A.toneMapping=qt}function zl(R,W,st){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,bt=R.length;tt<bt;tt++){let Pt=R[tt],{object:Mt,geometry:Et,group:kt}=Pt,qt=Pt.material;qt.allowOverride===!0&&Q!==null&&(qt=Q),Mt.layers.test(st.layers)&&d0(Mt,W,st,Et,qt,kt)}}function d0(R,W,st,Q,tt,bt){P!==null&&tt.isNodeMaterial&&P.setObject(R,tt),R.onBeforeRender(A,W,st,Q,tt,bt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(A,W,st,Q,R,bt),tt.transparent===!0&&tt.side===Cn&&tt.forceSinglePass===!1?(tt.side=Jn,tt.needsUpdate=!0,A.renderBufferDirect(st,W,Q,tt,R,bt),tt.side=ar,tt.needsUpdate=!0,A.renderBufferDirect(st,W,Q,tt,R,bt),tt.side=Cn):A.renderBufferDirect(st,W,Q,tt,R,bt),R.onAfterRender(A,W,st,Q,tt,bt)}function f0(R){let W=0;for(let st of R)st.texture!==null&&W++;return W}function da(R,W,st){W.isScene!==!0&&(W=Nn);let Q=O.get(R),tt=M.state.lights,bt=M.state.shadowsArray,Pt=tt.state.version,Mt=z.getParameters(R,tt.state,bt,W,st,M.state.lightProbeGridArray),Et=z.getProgramCacheKey(Mt),kt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=w.get(R.envMap||Q.environment,qt),Q.envMapRotation=Q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",re),kt=new Map,Q.programs=kt,Q.programVariants=new Map);let ge=kt.get(Et);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===Pt)return m0(R,Mt),ge}else Mt.uniforms=z.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,st,Mt),R.onBeforeCompile(Mt,A),ge=z.acquireProgram(Mt,Et),kt.set(Et,ge),Q.uniforms=Mt.uniforms;let Nt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=$.uniform),m0(R,Mt),Q.needsLights=v1(R),Q.lightsStateVersion=Pt,Q.needsLights&&(Nt.ambientLightColor.value=tt.state.ambient,Nt.sunLights.value=tt.state.sun,Nt.sunLightShadows.value=tt.state.sunShadow,Nt.directionalLights.value=tt.state.directional,Nt.directionalLightShadows.value=tt.state.directionalShadow,Nt.spotLights.value=tt.state.spot,Nt.spotLightShadows.value=tt.state.spotShadow,Nt.rectAreaLights.value=tt.state.rectArea,Nt.ltc_1.value=tt.state.rectAreaLTC1,Nt.ltc_2.value=tt.state.rectAreaLTC2,Nt.pointLights.value=tt.state.point,Nt.pointLightShadows.value=tt.state.pointShadow,Nt.hemisphereLights.value=tt.state.hemi,Nt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Nt.sunShadowCascade.value=tt.state.sunShadowCascade,Nt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Nt.spotLightMatrix.value=tt.state.spotLightMatrix,Nt.spotLightMap.value=tt.state.spotLightMap,Nt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=f0(M.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function m1(R,W,st,Q,tt){let bt=O.get(R),Pt=bt.currentProgram.id+","+Q+","+tt,Mt=bt.programVariants.get(Pt);return Mt===void 0?(Mt=da(R,W,st),bt.programVariants.set(Pt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=Q,bt.toneMapping=tt),Mt}function p0(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Ho.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function m0(R,W){let st=O.get(R);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function g1(R,W,st,Q,tt){W.isScene!==!0&&(W=Nn),B.resetTextureUnits();let bt=W.fog,Pt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Mt=U===null?A.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xe.workingColorSpace,Et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,kt=w.get(Q.envMap||Pt,Et),qt=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ge=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Nt=!!st.morphAttributes.position,ue=!!st.morphAttributes.normal,an=!!st.morphAttributes.color,qe=Qi;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(qe=A.toneMapping);let Ve=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Fn=Ve!==void 0?Ve.length:0,Dt=O.get(Q),Yn=M.state.lights;if(Ne===!0&&(Kt===!0||R!==et)){let $e=R===et&&Q.id===X;$.setState(Q,R,$e)}let Ie=!1,Er=!1;Q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Yn.state.version||tt.isBatchedMesh&&Dt.batching===!1||!tt.isBatchedMesh&&Dt.batching===!0||tt.isBatchedMesh&&Dt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Dt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Dt.instancing===!1||!tt.isInstancedMesh&&Dt.instancing===!0||tt.isSkinnedMesh&&Dt.skinning===!1||!tt.isSkinnedMesh&&Dt.skinning===!0||tt.isInstancedMesh&&Dt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Dt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Dt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Dt.instancingMorph===!1&&tt.morphTexture!==null||Dt.envMap!==kt||Q.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==$.numPlanes||Dt.numIntersection!==$.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==ge||Dt.morphTargets!==Nt||Dt.morphNormals!==ue||Dt.morphColors!==an||Dt.morphTargetsCount!==Fn||Dt.numLightProbeGrids!==f0(M.state.lightProbeGridArray)?Ie=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==qe)&&(Er=!0):(Ie=!0,Dt.__version=Q.version);let Un=Dt.currentProgram;(Ie===!0||Er===!0)&&(Un=Er===!0?m1(Q,W,tt,Mt,qe):da(Q,W,tt),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Un,Dt));let Hl=!1,Zs=!1,Ar=!1,Se=Un.getUniforms(),Rn=Dt.uniforms;if(xt.useProgram(Un.program)&&(Hl=!0,Zs=!0,Ar=!0),Q.id!==X&&(X=Q.id,Zs=!0),Hl||et!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(Y,"projectionMatrix",R.projectionMatrix),Se.setValue(Y,"viewMatrix",R.matrixWorldInverse);let vn=Se.map.cameraPosition;vn!==void 0&&vn.setValue(Y,dn.setFromMatrixPosition(R.matrixWorld)),He.logarithmicDepthBuffer&&Se.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Se.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),et!==R&&(et=R,Zs=!0,Ar=!0)}if(Dt.needsLights&&(Yn.state.sunShadowMap.length>0&&Se.setValue(Y,"sunShadowMap",Yn.state.sunShadowMap,B),Yn.state.directionalShadowMap.length>0&&Se.setValue(Y,"directionalShadowMap",Yn.state.directionalShadowMap,B),Yn.state.spotShadowMap.length>0&&Se.setValue(Y,"spotShadowMap",Yn.state.spotShadowMap,B),Yn.state.pointShadowMap.length>0&&Se.setValue(Y,"pointShadowMap",Yn.state.pointShadowMap,B)),tt.isSkinnedMesh){Se.setOptional(Y,tt,"bindMatrix"),Se.setOptional(Y,tt,"bindMatrixInverse");let $e=tt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Se.setValue(Y,"boneTexture",$e.boneTexture,B))}tt.isBatchedMesh&&(Se.setOptional(Y,tt,"batchingTexture"),Se.setValue(Y,"batchingTexture",tt._matricesTexture,B),Se.setOptional(Y,tt,"batchingIdTexture"),Se.setValue(Y,"batchingIdTexture",tt._indirectTexture,B),Se.setOptional(Y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Se.setValue(Y,"batchingColorTexture",tt._colorsTexture,B));let Li=st.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&F.update(tt,st,Un),(Zs||Dt.receiveShadow!==tt.receiveShadow)&&(Dt.receiveShadow=tt.receiveShadow,Se.setValue(Y,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=jb()),Zs){if(Se.setValue(Y,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&x1(Rn,Ar),bt&&Q.fog===!0&&K.refreshFogUniforms(Rn,bt),K.refreshMaterialUniforms(Rn,Q,St,Ut,M.state.transmissionRenderTarget[R.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let $e=b,vn=0;for(let Gi of M.state.lightProbeGridArray)Gi.texture!==null&&($e.textures[vn]=Gi.texture,$e.min[vn]=Gi.boundingBox.min,$e.max[vn]=Gi.boundingBox.max,$e.resolution[vn]=Gi.resolution,$e.intensity[vn]=Gi.intensity,vn++);for(let Gi in $e)$e[Gi].length=vn;Rn.probesSH.value=$e.textures,Rn.probesMin.value=$e.min,Rn.probesMax.value=$e.max,Rn.probesResolution.value=$e.resolution,Rn.probesIntensity.value=$e.intensity}Ho.upload(Y,p0(Dt),Rn,B)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ho.upload(Y,p0(Dt),Rn,B),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Se.setValue(Y,"center",tt.center),Se.setValue(Y,"modelViewMatrix",tt.modelViewMatrix),Se.setValue(Y,"normalMatrix",tt.normalMatrix),Se.setValue(Y,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let $e=Q.uniformsGroups;for(let vn=0,Gi=$e.length;vn<Gi;vn++){let x0=$e[vn];_t.update(x0,Un),_t.bind(x0,Un)}}return Un}function x1(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function v1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,W,st){let Q=O.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),O.get(R.texture).__webglTexture=W,O.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let st=O.get(R);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,st=0){U=R,q=W,V=st;let Q=null,tt=!1,bt=!1;if(R){let Mt=O.get(R);if(Mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(Y.FRAMEBUFFER,Mt.__webglFramebuffer),dt.copy(R.viewport),gt.copy(R.scissor),Lt=R.scissorTest,xt.viewport(dt),xt.scissor(gt),xt.setScissorTest(Lt),X=-1;return}else if(Mt.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(Mt.__hasExternalTextures)B.rebindTextures(R,O.get(R.texture).__webglTexture,O.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&O.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}let Et=R.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(bt=!0);let kt=O.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[W])?Q=kt[W][st]:Q=kt[W],tt=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?Q=O.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?Q=kt[st]:Q=kt,dt.copy(R.viewport),gt.copy(R.scissor),Lt=R.scissorTest}else dt.copy(Bt).multiplyScalar(St).round(),gt.copy(he).multiplyScalar(St).round(),Lt=Le;if(st!==0&&(Q=N),xt.bindFramebuffer(Y.FRAMEBUFFER,Q)&&xt.drawBuffers(R,Q),xt.viewport(dt),xt.scissor(gt),xt.setScissorTest(Lt),tt){let Mt=O.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Mt.__webglTexture,st)}else if(bt){let Mt=W;for(let Et=0;Et<R.textures.length;Et++){let kt=O.get(R.textures[Et]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Et,kt.__webglTexture,st,Mt)}}else if(R!==null&&st!==0){let Mt=O.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mt.__webglTexture,st)}X=-1};function g0(R){let W=O.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=He.textureFormatReadable(R.format),W.__typeReadable=He.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,st,Q,tt,bt,Pt,Mt=0){if(!(R&&R.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let kt=xt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,Et);try{let qt=R.textures[Mt],ge=qt.format,Nt=qt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let ue=g0(qt);if(ue.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt&&Y.readPixels(W,st,Q,tt,ht.convert(ge),ht.convert(Nt),bt)}finally{xt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,W,st,Q,tt,bt,Pt,Mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(W>=0&&W<=R.width-Q&&st>=0&&st<=R.height-tt){let kt=xt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,Et);let qt=R.textures[Mt],ge=qt.format,Nt=qt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let ue=g0(qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,an),Y.bufferData(Y.PIXEL_PACK_BUFFER,bt.byteLength,Y.STREAM_READ),Y.readPixels(W,st,Q,tt,ht.convert(ge),ht.convert(Nt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt);let qe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ip(Y,qe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,an),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,bt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(an),Y.deleteSync(qe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,st=0){let Q=Math.pow(2,-st),tt=Math.floor(R.image.width*Q),bt=Math.floor(R.image.height*Q),Pt=W!==null?W.x:0,Mt=W!==null?W.y:0;B.setTexture2D(R,0),xt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,Pt,Mt,tt,bt),xt.unbindTexture()},this.copyTextureToTexture=function(R,W,st=null,Q=null,tt=0,bt=0){let Pt,Mt,Et,kt,qt,ge,Nt,ue,an,qe=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(st!==null)Pt=st.max.x-st.min.x,Mt=st.max.y-st.min.y,Et=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,qt=st.min.y,ge=st.isBox3?st.min.z:0;else{let Se=Math.pow(2,-tt);Pt=Math.floor(R.width*Se),Mt=Math.floor(R.height*Se),R.isDataArrayTexture?Et=qe.depth:R.isData3DTexture?Et=Math.floor(qe.depth*Se):Et=1,kt=0,qt=0,ge=0}Q!==null?(Nt=Q.x,ue=Q.y,an=Q.z):(Nt=0,ue=0,an=0);let Ve=ht.convert(W.format),Fn=ht.convert(W.type),Dt;W.isData3DTexture?(B.setTexture3D(W,0),Dt=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(B.setTexture2DArray(W,0),Dt=Y.TEXTURE_2D_ARRAY):(B.setTexture2D(W,0),Dt=Y.TEXTURE_2D),xt.activeTexture(Y.TEXTURE0),xt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),xt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),xt.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);let Yn=xt.getParameter(Y.UNPACK_ROW_LENGTH),Ie=xt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Er=xt.getParameter(Y.UNPACK_SKIP_PIXELS),Un=xt.getParameter(Y.UNPACK_SKIP_ROWS),Hl=xt.getParameter(Y.UNPACK_SKIP_IMAGES);xt.pixelStorei(Y.UNPACK_ROW_LENGTH,qe.width),xt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,qe.height),xt.pixelStorei(Y.UNPACK_SKIP_PIXELS,kt),xt.pixelStorei(Y.UNPACK_SKIP_ROWS,qt),xt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ge);let Zs=R.isDataArrayTexture||R.isData3DTexture,Ar=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Se=O.get(R),Rn=O.get(W),Li=O.get(Se.__renderTarget),$e=O.get(Rn.__renderTarget);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,Li.__webglFramebuffer),xt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let vn=0;vn<Et;vn++)Zs&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,O.get(R).__webglTexture,tt,ge+vn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,O.get(W).__webglTexture,bt,an+vn)),Y.blitFramebuffer(kt,qt,kt+Pt,qt+Mt,Nt,ue,Nt+Pt,ue+Mt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),xt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||O.has(R)){let Se=O.get(R),Rn=O.get(W);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,L),xt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,k);for(let Li=0;Li<Et;Li++)Zs?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Se.__webglTexture,tt,ge+Li):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Se.__webglTexture,tt),Ar?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Rn.__webglTexture,bt,an+Li):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Rn.__webglTexture,bt),tt!==0?Y.blitFramebuffer(kt,qt,kt+Pt,qt+Mt,Nt,ue,Nt+Pt,ue+Mt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ar?Y.copyTexSubImage3D(Dt,bt,Nt,ue,an+Li,kt,qt,Pt,Mt):Y.copyTexSubImage2D(Dt,bt,Nt,ue,kt,qt,Pt,Mt);xt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),xt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ar?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Dt,bt,Nt,ue,an,Pt,Mt,Et,Ve,Fn,qe.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Dt,bt,Nt,ue,an,qe.width,qe.height,Et,Ve,qe.data):Y.texSubImage3D(Dt,bt,Nt,ue,an,Pt,Mt,Et,Ve,Fn,qe):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,bt,Nt,ue,Pt,Mt,Ve,Fn,qe.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,bt,Nt,ue,qe.width,qe.height,Ve,qe.data):Y.texSubImage2D(Y.TEXTURE_2D,bt,Nt,ue,Pt,Mt,Ve,Fn,qe);xt.pixelStorei(Y.UNPACK_ROW_LENGTH,Yn),xt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie),xt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Er),xt.pixelStorei(Y.UNPACK_SKIP_ROWS,Un),xt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Hl),bt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(R){O.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){q=0,V=0,U=null,xt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ye=matchMedia("(prefers-reduced-motion: reduce)").matches,se=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ht=(n,t,e)=>n+(t-n)*e,le=n=>(n=se(n))*n*(3-2*n),Gn=n=>(n=se(n))*n*n*(n*(n*6-15)+10);var sn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),nf=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Qb(){nf>=3||(location.replace(`#gently-${nf+1}`),location.reload())}function gm({step:n=()=>{},draw:t=()=>{},resize:e=()=>{},highest:i=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,i)*.6**nf),o=[],a=!1,l,c,u,h=[],d=0,p,g={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){g.idle=0},followAudio(S){c=S,u=void 0},during(S,M=()=>{}){return new Promise(x=>o.push({t:0,seconds:S,fn:M,done:x}))},wait:S=>g.during(S),until(S,M=1/0){return new Promise(x=>o.push({t:0,seconds:M,test:S,done:x}))},async run(S,M=1/30){g.seeking=!0;try{for(let x=0;x<S;x+=M){y(M);for(let T=0;T<6;T++)await null}m(M)}finally{g.seeking=!1}},sharpen(S=2){a=!0,r=S,_()},async start(S){_(),addEventListener("resize",_),document.addEventListener("visibilitychange",()=>{l=void 0}),addEventListener("webglcontextlost",Qb,{capture:!0});for(let M of["pointerdown","pointermove","keydown","wheel"])addEventListener(M,x=>(M!=="pointermove"||x.buttons||x.pointerType==="mouse")&&g.touched(),{capture:!0,passive:!0});S&&await f(S),requestAnimationFrame(b)}};function _(){g.W=innerWidth,g.H=innerHeight,g.isTall=innerWidth<innerHeight*.95,g.ratio=r,e({W:g.W,H:g.H,ratio:r}),g.paused&&m(0)}function m(S){if(t(S),!g.isBlind)for(let M of g.layers)M(g)}async function f(S){let{render:M,debug:x}=S;x.checkShaderErrors=!1,S.render=(I,A)=>S.compile(I,A);try{t(0)}finally{S.render=M,S.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!S.info.programs.every(I=>I.isReady());)await new Promise(I=>setTimeout(I,30))}function y(S){g.time+=S,g.idle+=S;let M=o;o=[];for(let x of M){if(x.t+=S,x.test){let T=!!x.test();T||x.t>=x.seconds?x.done(T):o.push(x);continue}x.fn(x.seconds>0?se(x.t/x.seconds):1,x.t),x.t>=x.seconds?x.done():o.push(x)}n(S,g.time)}function E(S){if(a||S>.4||(d+=S,h.push(S)<30&&(h.length<9||d<.8)))return;let M=h.sort((x,T)=>x-T)[h.length>>1];h=[],d=0,p&&M>p.usual*.9?(p.isAgain||r<=s?(r=p.ratio,a=!0):(p.isAgain=!0,r=Math.max(s,r*.65)),_()):M>.026&&r>s?(p={ratio:r,usual:M},r=Math.max(s,r*se(Math.sqrt(.018/M),.5,.85)),_()):p=void 0}function b(S){if(g.paused||document.hidden){l=void 0,requestAnimationFrame(b);return}let M=l===void 0?0:(S-l)/1e3,x=c?.state==="running"?Math.round(c.currentTime*c.sampleRate):void 0,I=M>0&&x!==void 0&&u!==void 0?Math.max(0,x-u)/c.sampleRate:Math.max(0,M);u=x,l=S,M>0&&E(M);let A=Math.min(2,I),D=Math.ceil(A/.05)||1;for(let P=0;P<D;P++)y(A/D);g.deferPaint||m(Math.min(.05,I)),requestAnimationFrame(b)}return g}var{abs:Wo,sin:ll,cos:xm,min:si,max:zr,floor:Ns}=Math;function qo(n,t){for(let[e,i]of t)n.addColorStop(e,i);return n}function t2(n,t,e,i){let s=t/2,r=e*.94,o=si(t,e);n.fillStyle=qo(n.createLinearGradient(0,0,0,e),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),n.fillRect(0,0,t,e),n.fillStyle=qo(n.createRadialGradient(s,r,0,s,r,zr(t*.43,e*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),n.fillRect(0,0,t,e);for(let a=0;a<140;a++){let l=i(),c=(.32+l*.44-.09*ll(l*3)+(i()-.5)*.11)*t,u=e*(1-l),h=o*(.033+i()*.16);n.fillStyle=qo(n.createRadialGradient(c,u,0,c,u,h),[[0,a%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),n.fillRect(c-h,u-h,2*h,2*h)}for(let a=0;a<3200;a++){let l=i(),c=a<1900?.32+l*.44-.09*ll(l*3)+(i()+i()+i()-1.5)*.14:i(),u=i()**6*(a<1900?1.1:1.68)*o/640+.66,h=c*t,d=e*(1-l);n.globalAlpha=si(.9,l*i()*(a<1900?.73:1.25)),n.fillStyle=a%4===1?"#ffe8b7":"#c3e3f7",n.fillRect(h,d,u,u),a>1900&&u>1.8&&i()<.3&&(n.globalAlpha*=.52,n.fillRect(h+u*.5,d-u*1.5,.85,u*4),n.fillRect(h-u*1.5,d+u*.5,u*4,.85))}n.globalAlpha=1}function e2(n,t,e,i){let s=new Float32Array(t+1);function r(a,l,c){if(l-a<2)return;let u=a+l>>1;s[u]=(s[a]+s[l])*.5+(i()-.5)*c,r(a,u,c*.62),r(u,l,c*.62)}let o=0;for(let[a,l]of n){let c=Ns(a*t);s[c]=l,r(o,c,e*Math.sqrt((c-o)/t)),o=c}return s}function n2(n,t,e,i,s){n.beginPath();let r=t+(s()-.5)*i*.074,o=si(18,3+Ns(i/6));for(let a of[-1,1]){n.moveTo(t,e),n.lineTo(r,e-i);for(let l=1;l<=o;l++){let c=l/o,u=e-i*(1-c),h=t+(1-c)*(r-t),d=i*a*Math.sqrt(c)*(.04+s()*.11);n.lineTo(h+d*.55,u-.31*Wo(d)),n.lineTo(h+d,u+(s()-.2)*Wo(d)*.44),n.lineTo(h+d*.2,u-i*.045)}}n.fill()}function i2(n,t,e,i){let s=si(t*.74,e),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],o=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((a,l)=>{let c=e2(a,t,[.16,.23,.081,.06,.045,.032][l],i);if(l>=4)for(let h=0;h<=t;h++)c[h]*=si(1,zr(0,(Wo(h/t-.5)-.06)*17));n.fillStyle=o[l],n.beginPath(),n.moveTo(0,e);for(let h=0;h<=t;h++)n.lineTo(h,e-c[h]*s);if(n.lineTo(t,e),n.fill(),l<=1)for(let h=1;h<t;h+=2){let d=h<t/2?1:-1,p=c[h]-c[si(t,zr(0,h+d*Ns(.047*s)))];if(c[h]<.22)continue;let g=e-c[h]*s,_=s*(.1+Wo(p))*(.19+i()*.82),m=-d*_*(.29+.17*ll(h*65/t));n.fillStyle=p>.028?"#ffb67315":"#160c2912",n.beginPath(),n.moveTo(h,g),n.lineTo(h+d*1.8,g+3),n.lineTo(h+m*.47+d*3,g+_*.3),n.lineTo(h+m,g+_),n.lineTo(h+m*.74,g+_*.38),n.fill()}else for(let h=0;h<t;h+=zr(1,Ns((.35+i())*s*.0043*(l-1)))){if(c[h]<=.002||Wo(h/t-.5)<.062)continue;let d=l===5?.045+.67*(2*Wo(h/t-.5))**12:.005*(l-1)**2,p=s*d*(.23+i()**2);n2(n,h,e-c[h]*s+p*.19,p,i)}if(l>=4)return;n.fillStyle=qo(n.createLinearGradient(0,e-s*.27,0,e),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),n.fillRect(0,e-s*.27,t,s*.27);let u=si(t*.39,e*.68)*(1-l*.14);n.fillStyle=qo(n.createRadialGradient(t/2,e,0,t/2,e,u),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),n.fillRect(t/2-u,e-u,2*u,u)})}function s2(n,t,e){n.width=t,n.height=e;let i=n.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=Ns(e*.599);t2(i,t,o,r),i2(i,t,o,r);let a=document.createElement("canvas"),l=e-o;a.width=t,a.height=l;let c=a.getContext("2d");c.translate(0,l),c.scale(1,-1),c.drawImage(n,0,o-l,t,l,0,0,t,l);let u=qo(i.createLinearGradient(0,o,0,e),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),h=Array.from({length:490},()=>{let d=r()**2,p=r()<.56;return{x:p?t/2+(r()+r()-1)*si(t,e)*(.045+d*.46):r()*t,v:d,bright:p,phase:r()*6.28,length:si(t,e)*(.004+d*.11)*r()}});return d=>{let p=si(t,e);for(let g=0;g<l;){let _=g/l,m=si(l-g,1+Ns(_*p*.015)),f=xm(g*.41+d*1.8)+ll(g*1.85-d*1.3),y=f*(1+p*_*.021),E=si(l-m,zr(0,g+Ns(f*(1+_*p*.009)))),b=1+p*_*.043;i.drawImage(a,0,E,t,m,y-b,o+g,t+b*2,m),g+=m}i.fillStyle=u,i.fillRect(0,o,t,l);for(let{x:g,v:_,bright:m,phase:f,length:y}of h){let E=m?.045+.8*(1-_)**14:.115;i.globalAlpha=(.4+.36*xm(d*1.7+f))*E,i.fillStyle=m?"#ffdb87":"#78959f",i.fillRect(g+p*.014*ll(d+f),o+l*_,y,1+_*p*.002)}i.globalAlpha=1}}function vm(n){let t=document.createElement("canvas");t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",t.setAttribute("aria-hidden","true"),n.append(t);let e=matchMedia("(prefers-reduced-motion: reduce)"),i=0,s=0,r=0,o;function a(h){h-r>=32&&(i+=si(.05,(h-r)/1e3),r=h,o(i)),s=requestAnimationFrame(a)}function l(){if(!n.isConnected||document.hidden||n.hidden||n.style.opacity==="0")return!1;let h=getComputedStyle(n);return h.opacity!=="0"&&h.display!=="none"&&h.visibility!=="hidden"}function c(){let h=l(),d=document.documentElement.hasAttribute("data-paused");if(h){let p=si(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),g=zr(1,Ns(innerWidth*p)),_=zr(4,Ns(innerHeight*p));(!o||t.width!==g||t.height!==_)&&(o=s2(t,g,_),o(i))}!h||d||e.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(a))}let u=new MutationObserver(c);u.observe(n,{attributeFilter:["style","class","hidden"]}),u.observe(document.body,{attributeFilter:["class"]}),u.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",c),document.addEventListener("visibilitychange",c),e.addEventListener("change",c),c()}var Vh=[62,69,71,66],a2=[67,69,64,62],Gh=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],l2={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Fs=n=>440*2**((n-69)/12),Rt,hl,bm,Mm,of,ul,dl,Vr,Hr=!1,ss,sf=new Map,zh=!1,Sm=[],wi={chord:"alone",loud:0,open:500},rf=new Map,_m,Ke=(n,t)=>{let e=new GainNode(Rt,{gain:n});return t&&e.connect(t),e};function wm(n){let t=Float32Array.from({length:4097},(r,o)=>{let a=(o/2048-1)*2,l=Math.abs(a);return l<=.596?a:Math.sign(a)*(.596+.081*Math.tanh((l-.596)/.081))}),e=new WaveShaperNode(n,{curve:t,oversample:"2x"}),i=new GainNode(n,{gain:Hr?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(n,{gain:.98});return s.connect(i),i.connect(new GainNode(n,{gain:.5})).connect(e).connect(n.destination),{master:i,voice:s,output:e}}function c2(){Rt=new AudioContext({latencyHint:"interactive"}),{master:hl,voice:bm,output:Mm}=wm(Rt),of=Ke(.37,hl);let n=new DynamicsCompressorNode(Rt,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});n.connect(of),ul=Ke(1,n);let t=Math.floor(Rt.sampleRate*4.6),e=Rt.createBuffer(2,t,Rt.sampleRate);Vr=Rt.createBuffer(1,Rt.sampleRate*3,Rt.sampleRate);let i=Vr.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;for(let o of[0,1]){let a=e.getChannelData(o),l=0;for(let c=0;c<t;c++){let u=c/Rt.sampleRate;u<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-u*1.5)),a[c]=l*Math.exp(-u*1.35)*(1-c/t))}}let s=new ConvolverNode(Rt,{buffer:e});dl=Ke(1,s),s.connect(Ke(.9,n));for(let o=0;o<7;o++){let a=Ke(0,ul);a.connect(Ke(.6,dl));let l=new BiquadFilterNode(Rt,{type:"lowpass",frequency:500,Q:.3});l.connect(a);let c=[-6,5].map((u,h)=>{let d=new OscillatorNode(Rt,{type:h?"triangle":"sawtooth",frequency:110,detune:u});return d.connect(Ke(h?.9:.42,l)),d.start(),d});Sm.push({loud:a,filter:l,tones:c})}let r=new AudioBufferSourceNode(Rt,{buffer:Vr,loop:!0});r.connect(new BiquadFilterNode(Rt,{type:"lowpass",frequency:650,Q:.2})).connect(Ke(.072,hl)),r.start(),Hh(.05)}function Hh(n){if(!Rt)return;let t=Array.isArray(wi.chord)?wi.chord:l2[wi.chord];Sm.forEach((e,i)=>{let s=t[i];if(e.loud.gain.setTargetAtTime(s===void 0?0:wi.loud*.055/(1+i*.28),Rt.currentTime,n),e.filter.frequency.setTargetAtTime(wi.open,Rt.currentTime,n),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(Fs(s),Rt.currentTime,.35)})}function h2(n,t){let e=`${n}:${t}`;if(rf.has(e))return rf.get(e);let i=Rt.sampleRate,s=Math.round(i/Fs(n)),r=Rt.createBuffer(1,i*3,i),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-t);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return rf.set(e,r),r}var ym={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},u2={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},d2={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function cl(n,t,e,i){let s=Ke(t),r=new StereoPannerNode(Rt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(ul),r.connect(Ke(i,dl)),s}var Ct={wake(){Rt||c2(),!zh&&Rt.state!=="running"&&!document.hidden&&Rt.resume()},hold(n){zh=n,Rt&&(zh||document.hidden?Rt.suspend():Rt.resume())},async shore(n=!1){let t=Rt.currentTime;_m??=fetch("shore.mp3").then(c=>c.arrayBuffer()).then(c=>Rt.decodeAudioData(c)).catch(()=>{});let e=await _m,i=n?8:3.8,s=Rt.currentTime-t;if(!e||s>=i-1||!Ct.isAwake)return;let r=new AudioBufferSourceNode(Rt,{buffer:e}),o=Ke(0,of);r.connect(o);let a=Rt.currentTime,l=t+i;o.gain.linearRampToValueAtTime(.27,a+.45),o.gain.setTargetAtTime(0,Math.max(a+.45,l-1.5),.28),r.start(a,(n?5:0)+s,l-a)},load(n){return sf.has(n)||sf.set(n,fetch("sound/"+n+".mp3").then(t=>{if(!t.ok)throw new Error("Missing cue "+n);return t.arrayBuffer()}).then(t=>Rt.decodeAudioData(t))),sf.get(n)},async cue(n,{level:t=1,late:e=0,offset:i=0,duration:s=1/0,fade:r=.04,pan:o=0}={}){let a=Rt.currentTime+e,l=await Ct.load(n);if(!Ct.isAwake)return;let c=Math.max(a,Rt.currentTime),u=Math.min(l.duration-i,s)-(c-a);if(u<=0)return;let h=new AudioBufferSourceNode(Rt,{buffer:l}),d=Ke(0,hl);o?h.connect(new StereoPannerNode(Rt,{pan:o})).connect(d):h.connect(d);let p=Math.min(u/2,r);d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(t,c+Math.min(p,.18)),d.gain.setValueAtTime(t,c+u-p),d.gain.linearRampToValueAtTime(0,c+u),h.start(c,i+c-a,u)},get isAwake(){return!!Rt&&Rt.state==="running"},get inside(){return Rt?{audio:Rt,out:bm,mix:Mm,dry:ul,hall:dl,noise:Vr,gain:Ke}:void 0},get muted(){return Hr},review(){if(!ss){let n=new AudioContext({latencyHint:"interactive"});ss={context:n,...wm(n)}}return ss.context.resume(),ss},finishReview(){ss&&ss.context.close(),ss=void 0},toggle(){return Hr=!Hr,hl?.gain.setTargetAtTime(Hr?0:1,Rt.currentTime,.08),ss&&ss.master.gain.setTargetAtTime(Hr?0:1,ss.context.currentTime,.02),!Hr},mood(n,{loud:t=.5,open:e=700,seconds:i=1.6}={}){wi={chord:n,loud:t,open:e},Hh(i)},hush(n=.25){wi={...wi,open:Math.min(wi.open,440)},Hh(n)},rest(){wi={...wi,open:Math.min(wi.open,510)},Hh(2.5)},note(n,t,{loud:e=.3,pan:i=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Rt||Rt.state!=="running")return;let l=Rt.currentTime+s;if(n in ym){let{partials:c,attack:u}=ym[n],h=cl(l,e,i,o);for(let[d,p,g]of c){let _=Fs(t)*d;if(_>15e3)continue;let m=new OscillatorNode(Rt,{frequency:_}),f=Ke(0,h),y=g*Math.min(1.4,(440/Fs(t))**.35);f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(p,l+u),f.gain.exponentialRampToValueAtTime(1e-4,l+u+y),m.connect(f),m.start(l),m.stop(l+u+y+.05)}}else if(n==="pluck"||n==="paper"){let c=cl(l,e*1.5,i,o),u=new AudioBufferSourceNode(Rt,{buffer:h2(t,n==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=n==="voice",{waves:u,cut:h,attack:d,shake:p,air:g}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:u2[n],_=cl(l,e*(c?1.4:1),i,o),m=Ke(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+d),m.gain.setValueAtTime(1,l+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let f=new BiquadFilterNode(Rt,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[E,b,S]of d2[a])f.connect(new BiquadFilterNode(Rt,{type:"bandpass",frequency:E,Q:S})).connect(Ke(b,m));else f.connect(m);m.connect(_);let y=l+r+1.4;for(let[E,b,S]of u){let M=new OscillatorNode(Rt,{type:E,frequency:Fs(t)*b});if(M.connect(Ke(S,f)),p){let x=new OscillatorNode(Rt,{frequency:p}),T=Ke(0,M.detune);T.gain.setValueAtTime(0,l),T.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),x.connect(T),x.start(l),x.stop(y)}M.start(l),M.stop(y)}if(g){let E=new AudioBufferSourceNode(Rt,{buffer:Vr,loop:!0});E.connect(new BiquadFilterNode(Rt,{type:"bandpass",frequency:Fs(t)*2,Q:4})).connect(Ke(g,m)),E.start(l),E.stop(y)}}},theme(n,{beat:t=.62,loud:e=.34,answer:i=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=i?[...Vh,...a2]:Vh,c=l.map((u,h)=>h*t+(h>=4?t*.5:0));return l.forEach((u,h)=>Ct.note(n,u+s,{loud:e,pan:o,wet:a,late:r+c[h],long:h%4===3?t*2.2:t*1.05})),r+c.at(-1)+t*2.5},air({from:n=800,to:t=n,seconds:e=.5,loud:i=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Rt||Rt.state!=="running")return;let u=Rt.currentTime+r,h=Ke(0,cl(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(i,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+e);let d=new BiquadFilterNode(Rt,{type:l,frequency:n,Q:o});d.frequency.setValueAtTime(n,u),d.frequency.exponentialRampToValueAtTime(t,u+a+e);let p=new AudioBufferSourceNode(Rt,{buffer:Vr,loop:!0});p.connect(d).connect(h),p.start(u,Math.random()*2),p.stop(u+a+e+.1)},thump({note:n=38,loud:t=.8,seconds:e=1.4,late:i=0}={}){if(!Rt||Rt.state!=="running")return;let s=Rt.currentTime+i,r=Ke(0,cl(s,ye?t*.5:t,0,.3)),o=new OscillatorNode(Rt,{frequency:Fs(n)*2.4});o.frequency.setValueAtTime(Fs(n)*2.4,s),o.frequency.exponentialRampToValueAtTime(Fs(n),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:n=500,loud:t=0,q:e=.5,type:i="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:n,loud:t,pan:o},l,c=()=>{if(l||!Rt)return;let u=new StereoPannerNode(Rt,{pan:o});u.connect(ul),u.connect(Ke(r,dl));let h=Ke(0,u),d=new BiquadFilterNode(Rt,{type:i,frequency:n,Q:e}),p=new AudioBufferSourceNode(Rt,{buffer:Vr,loop:!0});if(p.connect(d).connect(h),p.start(0,Math.random()*2),s){let g=new OscillatorNode(Rt,{frequency:s}),_=Ke(1,u);h.disconnect(),h.connect(_),g.connect(Ke(.45,_.gain)),g.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Rt.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,Rt.currentTime,h),l.side.pan.setTargetAtTime(a.pan,Rt.currentTime,h))}}}};for(let n of["pointerdown","pointerup","keydown"])addEventListener(n,()=>Ct.wake(),{capture:!0});Ct.wake();document.addEventListener("visibilitychange",()=>Ct.hold(zh));var Xo=Object.assign(document.createElement("div"),{id:"together-night"}),Wh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Xo,Wh);vm(Xo);var rs=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),af=document.querySelector("#together-wait");function f2(){let n=af;af=null,n&&(n.style.opacity=0,setTimeout(()=>n.remove(),500))}var Us={...rs(),light:0,turn:0};function dr(n){Us={...Us,...n},Wh.style.transform=`translate(${Us.x}px, ${Us.y}px) rotate(${Us.turn}rad) scale(${Math.max(1e-4,Us.size/86)})`,Wh.style.opacity=Us.light,Wh.style.visibility=Us.light>.003?"visible":"hidden",af&&Us.light>.97&&f2()}dr({});var Tm=(n,t,e,i)=>{let s=Math.sin(e*Math.PI)*i;return{x:Ht(n.x,t.x,e)+s*(t.y-n.y)*.35,y:Ht(n.y,t.y,e)-s*Math.abs(t.x-n.x)*.35,size:n.size*(t.size/n.size)**e}};async function Em(n,{to:t=rs,hold:e=1,seconds:i=1.7,bend:s=.6,stays:r=!1}={}){Ct.shore(),performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await n.during(.5,a=>dr({...rs(),light:a,turn:0,size:rs().size*Ht(.86,1,Gn(a))})),await n.during(e,a=>dr({...rs(),light:1,size:rs().size*(1+Math.sin(a*Math.PI)*(ye?0:.05))})),await n.during(ye?.9:i,a=>{let l=Gn(a);dr({...Tm(rs(),o(),ye?a<.5?0:1:l,s),light:ye?Math.abs(a*2-1):1,turn:ye?0:l*Math.PI*.5}),Xo.style.opacity=1-Gn(se((a-.25)/.75))}),Xo.style.opacity=0,r||await n.during(.5,a=>dr({...o(),light:1-a}))}async function Am(n,{from:t=rs,seconds:e=2.2,bend:i=-.5}={}){Ct.shore(!0);let s=typeof t=="function"?t():t;await n.during(.6,r=>dr({...s,light:Gn(r),turn:0})),await n.during(ye?1:e,r=>{let o=Gn(r);dr({...Tm(s,rs(),ye?r<.5?0:1:o,i),light:ye?Math.abs(r*2-1):1,turn:ye?0:o*Math.PI*.5}),Xo.style.opacity=Gn(se(r/.8))}),dr({...rs(),light:1,turn:0}),Xo.style.opacity=1}var p2={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},m2={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function tn(n,t,e=""){let i=document.createElement(n);return i.className=e,t&&(i.textContent=t),i}function Yo(n,t){let e=tn("button");return e.type="button",e.id="together-"+n,e.onclick=t,e}function Gr(n,t,e){n.title=e,n.setAttribute("aria-label",e),n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${m2[t]}"/></svg>`}function Rm(n,t,e,i,s){let r=typeof $t>"u"?null:$t,o={};if(!r)return o;let a=tn("div");a.id="together-tools";let l=tn("dialog");l.id="together-reader";let c=Yo("pause",()=>{T=!T,N()}),u=Yo("captions",()=>{let U=document.documentElement.toggleAttribute("data-no-captions");u.setAttribute("aria-pressed",String(!U))});u.setAttribute("aria-pressed","true");let h=Yo("read",()=>{I="notes",l.showModal(),N(),V(),d.focus({preventScroll:!0})}),d=Yo("return",()=>l.close()),p=Yo("notes",()=>q("notes")),g=Yo("transcript",()=>q("transcript")),_=tn("div","","reader-tabs"),m=tn("article"),f=tn("header"),y=tn("div","","reader-cover"),E=tn("h2"),b=tn("p"),S=tn("span");S.setAttribute("role","status");let M=new Image;M.alt="",M.loading="lazy",M.src="preview.webp",y.append(M,b,E),_.append(p,g),f.append(_,d);let x=tn("section");x.append(f,S,m),l.append(y,x),a.append(u,h,c),document.body.append(a,l);let T=!1,I,A,D,P;function N(){P=p2[e.language];let U=T||l.open;n.paused!==U&&(n.paused=U,document.documentElement.toggleAttribute("data-paused",U),t.hold(U)),Gr(c,T?"play":"pause",T?P.resume:P.pause),Gr(u,"cc",P.cc),Gr(h,"read",P.read),Gr(d,"back",P.close),l.open&&l.setAttribute("aria-label",e.of("title")),p.textContent=P.notes,g.textContent=P.transcript}function L(){A&&(A.source?.stop(),A=void 0,D.setAttribute("aria-pressed","false"),Gr(D.firstElementChild,"play",P.listen))}async function k(U,X){let et=A&&D===U;if(L(),et||(S.textContent=t.muted?P.muted:"",t.muted))return;D=U;let{context:dt,voice:gt}=t.review(),Lt=A={};U.setAttribute("aria-pressed","true"),Gr(U.firstElementChild,"stop",P.stop);try{let j=await s(e.language,X);if(A!==Lt)return;if(!j)throw new Error("Missing speech");let pt=Lt.source=new AudioBufferSourceNode(dt,{buffer:j});pt.connect(gt),pt.onended=()=>A===Lt&&L(),pt.start()}catch{if(A!==Lt)return;L(),S.textContent=P.unavailable}}function q(U){I!==U&&(I=U,V())}function V(){L(),S.textContent="";let{question:U,simple:X,detail:et,tryIt:dt}=r[e.language];b.textContent=e.of("title"),E.textContent=U;let gt=I==="notes";if(p.setAttribute("aria-pressed",String(gt)),g.setAttribute("aria-pressed",String(!gt)),m.replaceChildren(),x.scrollTop=l.scrollTop=0,gt){m.append(tn("p",X,"reader-intro")),m.append(tn("h3",P.detail),tn("p",et));for(let[j,pt]of r[e.language].evidence??[])m.append(tn("h3",j),tn("p",pt));m.append(tn("h3",P.tryIt),tn("p",dt));let Lt=tn("div","","reader-links");for(let[j,pt]of r.sources){let yt=tn("a",j+" \u2197");yt.href=pt,yt.rel="noopener noreferrer",Lt.append(yt)}m.append(tn("h3",P.sources),Lt);return}for(let Lt of Object.keys(i[e.language])){let j=tn("button");j.type="button",j.dataset.line=Lt,Lt===o.current&&j.setAttribute("aria-current","true"),j.setAttribute("aria-pressed","false");let pt=tn("span");Gr(pt,"play",P.listen),j.append(pt,tn("span",e.printed(Lt))),j.onclick=()=>k(j,Lt),m.append(j)}m.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return l.onclose=()=>{L(),t.finishReview(),N()},l.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Escape"&&(U.preventDefault(),l.close())}),a.addEventListener("keydown",U=>U.stopPropagation()),document.addEventListener("keydown",U=>{U.code!=="Space"||U.repeat||document.querySelector("dialog[open]")||U.target.closest("button, a, input, textarea, [contenteditable]")||(U.preventDefault(),c.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&L()),e.onChange(()=>{N(),l.open&&V()}),N(),o}var g2=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),x2={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function lf(n,t,e=[]){let i=n.match(/\S+/gu),s=[],r=[],o=i.map(a=>a.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let a=0;a<i.length;){let l=1,c=i[a];for(let u=Math.min(5,i.length-a);u>0;u--){if(u>1&&i.slice(a,a+u-1).some(m=>/[,.?!]$/.test(m)))continue;let h=o.slice(a,a+u).join(" "),d=x2[t],p=Object.hasOwn(d,h)?d[h]:t==="de"?g2.get(h):null;if(!p)continue;l=u;let g=a+l-1,_=i[g].slice(o[g].length);c=p+(p==="4 October"&&_===","?"":_);break}s.push(c);for(let u=0;u<c.split(" ").length;u++)r.push(e[a+u]);a+=l}return{text:s.join(" "),timing:r}}var Cm=(n,t)=>lf(n,t).text;var Im=typeof Jt>"u"?{}:Jt;function Lm(n,t,e){return Array.from(n.matchAll(/\S+/gu),(i,s)=>({word:i[0],index:i.index,at:e?.[s]!=null?e[s]/100:t*i.index/n.length}))}function Pm(n,t,e,i,s){let r=typeof s=="number"?s:n.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+t+"/"+e+" \xB7 "+s);return r>=n.length?i:Lm(n,i,Im[t]?.[e]).findLast(o=>o.index<=r)?.at??0}var v2=/[.!?…][’”»"]?$/u,_2=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),y2=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,b2=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function M2(n,t){return _2.has(n.toLowerCase())||b2.test(n)&&y2.test(t)||n==="United"&&t.startsWith("States")||n==="checking"&&t.startsWith("accounts")||n==="eigenen,"&&t==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(n)&&/^\d/.test(t)||n==="more"&&t.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(n)&&t==="sich"}var S2=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function w2(n,t,e,i=t){let s=Lm(n,t,e),r=s.length;if(!r)return[];let o=[];o[r]=[{at:i,score:0}];for(let c=r-1;c>=0;c--){let u=s[c],d=(c?[-.36,-.22,-.08,.04,.16,.28,.4].map(g=>u.at+g):[0]).map(g=>({at:g,score:1/0})),p=0;for(let g=c+1;g<=r;g++){let _=s[g],m=s[g-1].word,f=_?.index??n.length,y=f-u.index-+!!_;if(g>c+1&&y>65)break;let E=!_||v2.test(m),S=(E?0:M2(m,_.word)?24:/[,–—:;]$/u.test(m)||S2.test(_.word)?2:7)+2.4+((y-41)/21)**2+.065*Math.max(0,y-54)**2+p*(E?2:11);E&&p++;for(let M of d)for(let x of o[g]){let T=x.at-M.at;if(T<.3||x.score===1/0)continue;let I=y/T,A=S+x.score+29*Math.max(0,1.65-T)**2+1.9*Math.max(0,T-4.7)**2+1.6*Math.max(0,I-17.4)**2+8*Math.max(0,I-19.5)**2+(c?42*(M.at-u.at+.08)**2:0);A<M.score&&Object.assign(M,{score:A,end:f,j:g,next:x})}}o[c]=d}let a=[],l=o[0][0];for(let c=0;c<r;){if(!l?.next)return[{at:0,text:n}];a.push({at:l.at,text:n.slice(s[c].index,l.end)}),c=l.j,l=l.next}return a}function Dm(n,t,e,i,s,r=i){let o=Im[t]?.[e],a=!r||r===i?o:o?.map(c=>c*i/r),l=lf(n,t,a);return w2(l.text,i,l.timing,s)}function Nm(n,t,e,i){let s=new Map,r=t.inside.audio;n.followAudio(r);let o,a,l=()=>o&&!n.seeking&&t.isAwake&&r.currentTime<a,c,u=0,h=(y,E)=>{let b=`voice/${y}/${E}.mp3`;return s.has(b)||s.set(b,(async()=>{let S=await fetch(b);if(!S.ok)throw new Error(`${b} is missing`);return t.inside.audio.decodeAudioData(await S.arrayBuffer())})().catch(S=>console.warn(S.message))),s.get(b)},d=Rm(n,t,e,i,h),p=y=>{let E=Object.keys(i[e.language]),b=Math.max(0,E.indexOf(y));for(let S of E.slice(b,b+3))h(e.language,S)};p();for(let y of jt)t.load(y);let g=()=>{o?.stop(),o=void 0};async function _(y){let E=++u;g();let b=n.time,S=await h(e.language,y);if(E!==u||!S||n.seeking)return;let{audio:M,out:x}=t.inside;t.isAwake||await n.until(()=>E!==u||t.isAwake,S.duration);let T=n.time-b;E!==u||T>=S.duration||!t.isAwake||(o=new AudioBufferSourceNode(M,{buffer:S}),o.connect(x),o.start(0,T),a=M.currentTime+S.duration-T)}let m=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(m);function f(y,E){c={keys:y,now:E},m.hidden=!1,m.replaceChildren(...y.map((b,S)=>{let M=Object.assign(document.createElement("li"),{textContent:e.of(b)});return M.dataset.order=String(S+1).padStart(2,"0"),S+1===E?M.setAttribute("aria-current","step"):S+1<E&&(M.className="done"),M})),requestAnimationFrame(()=>m.classList.add("shown"))}return e.onChange(()=>{p(d.current),c&&f(c.keys,c.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...y)=>y.forEach(E=>{h(e.language,E)}),at(y,E){return Pm(e.of(y),e.language,y,i[e.language][y],E)},async tell(y,{at:E,rest:b=.25,fill:S,isShown:M=!0}={}){l()&&await n.until(()=>!l());let x=i[e.language]?.[y];if(!x)throw new Error(`Nobody has spoken the line ${y}`);d.current=y,p(y),_(y),await(M?e.say(y,{seconds:x+b,at:E,fill:S,spokenFor:x,times:i}):n.wait(x+b))},steps:f,noSteps(){c=void 0,m.classList.remove("shown")},stop(){u++,g()}}}var Fm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},fr=(n,t,e={})=>Object.assign(document.createElement(n),{id:t,...e});function Um(n,t,e,i=()=>{}){let s=fr("p","together-line");s.setAttribute("aria-live","polite");let r=fr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Fm.en,...e.en},l,c=0,u=0,h=0,d,p=[],g=0,_=[],m=0,f=!0,y=()=>{r.setAttribute("aria-label",f?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(f))},E=setInterval(()=>{!t.isAwake&&f&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(E)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),f=t.toggle(),y()};function b(T){for(h=T;p[g+1]?.at<=T;)s.children[g].hidden=!0,s.children[++g].hidden=!1}function S(T,I){let A=typeof a[T]=="function"?a[T](I):a[T];return s.dataset.key=T,s.toggleAttribute("data-voiced",!!c),p=c?Dm(A,o,T,c,u,d?.[o]?.[T]):[],g=0,p.length>1?s.replaceChildren(...p.map((D,P)=>fr("span","",{textContent:D.text,hidden:P>0}))):s.textContent=p[0]?.text??A,A}function M(T){let I=o,[A]=T.map(D=>D.slice(0,2).toLowerCase()).filter(D=>e[D]);if(o=A??"en",a={...Fm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(S(l,x.fill),b(h)),y(),i(o,a),o!==I)for(let D of _)D(o)}let x={onChange:T=>_.push(T),fill:{},get language(){return o},of:T=>a[T],printed:T=>Cm(a[T],o),async say(T,{seconds:I,at:A="low",fill:D={},spokenFor:P=0,times:N}={}){let L=++m;if(!P&&s.classList.contains("shown")&&(s.classList.remove("shown"),await n.wait(.7),L!==m))return;if(!(T in a))throw new Error(`No line is called ${T}`);l=T,x.fill=D,c=P,d=N,u=Math.min(P+.75,(I??P)+.34),h=0;let k=S(T,D);s.dataset.at=A,s.classList.add("shown");let q=I??Math.max(3.2,1.6+k.length*.062);q!==1/0&&(await n.during(q,(V,U)=>{L===m&&b(U)}),L===m&&(u<=q?(s.classList.remove("shown"),await n.wait(.6)):await n.during(.6,(V,U)=>{L===m&&(U+q<u?b(U+q):s.classList.remove("shown"))})))},hush(){m++,s.classList.remove("shown")},async end({from:T,again:I=()=>location.reload()}={}){x.hush(),t.rest?.(),await Am(n,{from:T});let A=fr("div","together-end"),D=fr("button","together-ask",{type:"button",textContent:a.truth}),P=fr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),N=fr("dialog","together-truth"),L=fr("button","together-back",{type:"button",textContent:a.back}),k=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});function q(){D.textContent=k.textContent=a.truth,P.textContent=a.again,L.textContent=a.back,N.replaceChildren(k,...a.truth_.map(U=>Object.assign(document.createElement("p"),{textContent:U})),L),N.setAttribute("aria-label",a.truth)}q(),x.onChange(q),A.append(D,P),document.body.append(A,N),requestAnimationFrame(()=>A.classList.add("shown"));let V=!0;D.onclick=()=>{V=!1,N.showModal(),k.focus({preventScroll:!0}),N.scrollTop=0},L.onclick=()=>N.close(),N.oncancel=U=>U.stopPropagation(),N.addEventListener("keydown",U=>U.key==="Escape"&&(U.preventDefault(),N.close())),N.onclose=()=>V=!0,P.onclick=I,await n.wait(6.5),await n.until(()=>V),x.isOver=!0,globalThis.ascent?.finished().catch(U=>console.warn(U.message)),P.hidden=!1}};for(let T of Object.values(e))T.truth_??=T.truth,delete T.truth;return globalThis.ascent?ascent.onLanguages(M):M(navigator.languages),x}var T2=Ct.bed({frequency:2400,loud:0,q:.3,breath:.09,wet:.1}),E2=Ct.bed({frequency:210,loud:0,q:.7,breath:.06,wet:.3}),A2=Ct.bed({frequency:420,loud:0,q:.4,breath:.13,wet:.2}),ln=n=>se(n*2-1,-.9,.9),Om=0,Bm=-1,Ae={weather(n,t,e=.12){let i=se(Math.abs(n))**.5,s=Math.round(i*40)+Math.round(t*40)*100+(Ct.isAwake?1e6:0);s!==Bm&&(Bm=s,T2.set({frequency:Ht(190,2900,i),loud:t*Ht(.031,.021,i)},e),E2.set({loud:.045+.031*t,frequency:Ht(90,230,i)},e),A2.set({loud:.035+.02*i,frequency:Ht(120,460,i)},e))},step(n,t,e){e-Om<.045||(Om=e,Ct.note("grain",Gh[Gh.length-1-Math.round(se(t)*11)],{loud:.05+Math.random()*.05,pan:ln(n),wet:.7}),Ct.air({from:5200-t*2600,to:2400,seconds:.03,loud:.05,pan:ln(n),q:3,attack:.002}))},thunder(n,t=0,e=1){ye&&(n*=.5),e>.5&&(Ct.air({from:2600,to:240,seconds:.55,loud:.5*n,late:t,q:.4,attack:.004,wet:.7}),Ct.air({from:900,to:130,seconds:.9,loud:.45*n,late:t+.09,q:.5,attack:.01,wet:.7}),Ct.thump({note:26,loud:.9*n,seconds:2.2,late:t}),Ct.thump({note:31,loud:.5*n,seconds:1.4,late:t+.31}));for(let i=0,s=t+.05;i<11;i++,s+=.22+Math.random()*.4)Ct.air({from:60+Math.random()*120,to:42,seconds:.7+Math.random()*1.4,loud:n*1.3*.86**i*(.5+Math.random()*.6),late:s,q:.6,type:"lowpass",attack:.09,wet:.5,pan:Math.random()*1.2-.6})},rise(n=1.4,t=.16){Ct.air({from:160,to:5200,seconds:n,loud:t,attack:n*.7,q:1.4,wet:.6})},rewind(){Ct.air({from:4200,to:180,seconds:1.3,loud:.13,attack:.5,q:2.2,wet:.6}),[81,78,74,69,66].forEach((n,t)=>Ct.note("glass",n,{loud:.05,late:t*.16,wet:.9}))},hop(n,t){Ct.note("pluck",[62,64,66,69,71,74,76,78,81][n%9],{loud:.13,pan:ln(t),wet:.6}),Ct.note("wood",50+n%3*2,{loud:.2,pan:ln(t),late:.05,wet:.3})},back(n,t){Ct.note("pluck",[78,74,71,69,66,64,62][n%7],{loud:.08,pan:ln(t),wet:.8})},paper(n){Ct.air({from:3600,to:1500,seconds:.16,loud:.12,pan:ln(n),q:1.2,attack:.02}),Ct.air({from:2200,to:4200,seconds:.1,loud:.06,late:.12,pan:ln(n),q:1.6,attack:.02})},scratch(n){Ct.air({from:4300+n%3*500,to:3e3,seconds:.07,loud:.05,q:4,attack:.01,pan:(n%5-2)*.1})},stamp(){Ct.note("wood",45,{loud:.6}),Ct.thump({note:36,loud:.45,seconds:.5})},no(n){Ct.note("wood",40,{loud:.4,pan:ln(n)}),Ct.note("gong",49,{loud:.14,pan:ln(n)})},coin(n,t,e=0){Ct.note("ice",86+n*2%7,{loud:.13,pan:ln(t),late:e,wet:.35}),Ct.note("grain",93,{loud:.1,pan:ln(t),late:e+.01,wet:.2})},snap(n){Ct.note("wood",57,{loud:.35,pan:ln(n)}),Ct.note("ice",74,{loud:.16,pan:ln(n),late:.03,wet:.2})},click(n){Ct.note("wood",64,{loud:.4,pan:ln(n)}),Ct.note("ice",81,{loud:.2,pan:ln(n),late:.05,wet:.3}),Ct.note("wood",48,{loud:.28,pan:ln(n),late:.18})},rattle(n){for(let t=0;t<5;t++)Ct.note("wood",52+t%2*3,{loud:.22,pan:ln(n),late:t*.085})},word(n){[74,78,81].forEach((t,e)=>Ct.note("glass",t,{loud:.09,pan:ln(n),late:e*.07,wet:.8}))},right(n,t){let e=Vh[n%4];Ct.note("string",e,{loud:.32,pan:ln(t)*.6,long:.7,wet:.8}),Ct.note("pluck",e+12,{loud:.22,pan:ln(t),wet:.7})},paid(n,t,e=.12){let i=Gh[5+Math.round(se(n)*13)];Ct.note("pluck",i,{loud:e,pan:ln(t),wet:.55}),Math.random()<.25&&Ct.note("string",i-12,{loud:e*.7,pan:ln(t),long:.7,wet:.8})}};function R2(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function cf(n,t,e=""){let i=R2(n),s=n?.length,r=t!==void 0;if(!i||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",l=i?`length=${s}`:`type=${typeof n}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return n}function hf(n,t=!0){if(n.destroyed)throw new Error("Hash instance has been destroyed");if(t&&n.finished)throw new Error("Hash#digest() has already been called")}function km(n,t){cf(n,void 0,"digestInto() output");let e=t.outputLen;if(n.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function fl(...n){for(let t=0;t<n.length;t++)n[t].fill(0)}function qh(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function ki(n,t){return n<<32-t|n>>>t}function zm(n,t={}){let e=(s,r)=>n(r).update(s).digest(),i=n(void 0);return e.outputLen=i.outputLen,e.blockLen=i.blockLen,e.create=s=>n(s),Object.assign(e,t),Object.freeze(e)}var Hm=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});function Vm(n,t,e){return n&t^~n&e}function Gm(n,t,e){return n&t^n&e^t&e}var Xh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,i,s){this.blockLen=t,this.outputLen=e,this.padOffset=i,this.isLE=s,this.buffer=new Uint8Array(t),this.view=qh(this.buffer)}update(t){hf(this),cf(t);let{view:e,buffer:i,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=qh(t);for(;s<=r-o;o+=s)this.process(l,o);continue}i.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){hf(this),km(t,this),this.finished=!0;let{buffer:e,view:i,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,fl(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(i,0),o=0);for(let h=o;h<s;h++)e[h]=0;i.setBigUint64(s-8,BigInt(this.length*8),r),this.process(i,0);let a=qh(t),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let i=t.slice(0,e);return this.destroy(),i}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:i,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(i),t}clone(){return this._cloneInto()}},Os=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var C2=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),pr=new Uint32Array(64),uf=class extends Xh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:i,D:s,E:r,F:o,G:a,H:l}=this;return[t,e,i,s,r,o,a,l]}set(t,e,i,s,r,o,a,l){this.A=t|0,this.B=e|0,this.C=i|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(t,e){for(let h=0;h<16;h++,e+=4)pr[h]=t.getUint32(e,!1);for(let h=16;h<64;h++){let d=pr[h-15],p=pr[h-2],g=ki(d,7)^ki(d,18)^d>>>3,_=ki(p,17)^ki(p,19)^p>>>10;pr[h]=_+pr[h-7]+g+pr[h-16]|0}let{A:i,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=ki(a,6)^ki(a,11)^ki(a,25),p=u+d+Vm(a,l,c)+C2[h]+pr[h]|0,_=(ki(i,2)^ki(i,13)^ki(i,22))+Gm(i,s,r)|0;u=c,c=l,l=a,a=o+p|0,o=r,r=s,s=i,i=p+_|0}i=i+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(i,s,r,o,a,l,c,u)}roundClean(){fl(pr)}destroy(){this.set(0,0,0,0,0,0,0,0),fl(this.buffer)}},df=class extends uf{A=Os[0]|0;B=Os[1]|0;C=Os[2]|0;D=Os[3]|0;E=Os[4]|0;F=Os[5]|0;G=Os[6]|0;H=Os[7]|0;constructor(){super(32)}};var pl=zm(()=>new df,Hm(1));var I2=document.querySelector("#papers"),Yh=new Set,Zh=Object.assign(document.createElement("canvas"),{width:290,height:290});function Wm(n){let t=Zh.getContext("2d"),[e,i,s]=[25,10,20],r=[0,1,2].flatMap(l=>[...pl(Uint8Array.of(l,...n))]);t.fillStyle="#fbf4e4",t.fillRect(0,0,290,290),t.fillStyle="#15172a";let o=(l,c,u=1,h=u)=>t.fillRect(s+l*i,s+c*i,u*i,h*i),a=(l,c)=>l<8&&c<8||l>e-9&&c<8||l<8&&c>e-9;for(let l=0;l<e*e;l++){let[c,u]=[l%e,Math.floor(l/e)];!a(c,u)&&r[(l>>3)%r.length]>>(l&7)&1&&o(c,u)}for(let[l,c]of[[0,0],[e-7,0],[0,e-7]])o(l,c,7),t.fillStyle="#fbf4e4",o(l+1,c+1,5),t.fillStyle="#15172a",o(l+2,c+2,3)}var ff=Object.assign(document.createElement("canvas"),{width:256,height:256});function qm(n){let t=ff.getContext("2d"),e=5+n[0]%4,[i,s]=[["#3b2a86","#e8663c"],["#8c1f3f","#2f7f8f"],["#17577a","#e0912c"],["#26603f","#b8417c"]][n[1]%4],[r,o]=[22+n[2]%12,.35+n[3]/255*.4];t.fillStyle="#fbf1da",t.fillRect(0,0,256,256),t.translate(128,128);for(let a=0;a<e;a++)t.rotate(Math.PI*2/e),t.fillStyle=i,t.beginPath(),t.moveTo(0,-16),t.bezierCurveTo(r*1.6,-100*o,r,-98,0,-106),t.bezierCurveTo(-r,-98,-r*1.6,-100*o,0,-16),t.fill();t.fillStyle="#fbf1da",t.beginPath(),t.arc(0,0,38,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(0,0,27,0,7),t.fill(),t.setTransform(1,0,0,1,0,0)}var Pn=(n,t,e="")=>Object.assign(document.createElement(n),{className:t,textContent:e});function Wr(n,t,{text:e,build:i,lean:s=0,late:r=0}={}){let o=Pn("div",`paper ${n}`),a=Pn("div","in");a.style.setProperty("--lean",`${s}deg`),o.append(a);let l={box:o,inner:a,at:t,filled:[],isName:n==="name"},c=(u,h)=>(l.filled.push(()=>u.textContent=h()),u.textContent=h(),u);return e&&c(a,e),i?.(a,c),I2.append(o),Yh.add(l),setTimeout(()=>o.classList.add("shown"),30+r*1e3),l}function Ti(...n){for(let t of n)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),Yh.delete(t)),500))}function Xm(){for(let n of Yh)for(let t of n.filled)t()}function Ym(n,t,e){for(let{box:i,at:s,isName:r}of Yh){let{x:o,y:a,k:l=1}=s();i.style.visibility=o<-30||o>n+30||r&&a>e?"hidden":"";let c=i.offsetWidth*l/2+6,u=c*2>n?n/2:se(o,c,n-c);i.style.transform=`translate(${u.toFixed(1)}px, ${se(a,6,t).toFixed(1)}px) scale(${l.toFixed(3)}) translate(-50%, -50%)`}}function pf(n,t,{isLater:e=!1}={}){let i=[],s=Wr(e?"page later":"page",n,{lean:-1.5,build(r,o){o(r.appendChild(Pn("b","")),()=>t.of(e?"book":"page"));let a=r.appendChild(Pn("p","clock"));a.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10"/><path class="hand" d="M0 0V-7.5"/><path d="M0 0V-4.5" transform="rotate(130)"/></svg>',o(a.appendChild(Pn("span","")),()=>t.of("minutes"));let l=r.appendChild(Pn("div","rows"));for(let c=0;c<72;c++)i.push(l.appendChild(Pn("i","")));o(r.appendChild(Pn("strong","full")),()=>t.of("full"))}});return s.fillUp=r=>{i.forEach((o,a)=>o.classList.toggle("on",a<r*i.length)),s.box.classList.toggle("isFull",r>=1)},s}function Zm(n,t,e){let i=Wr("card",n,{lean:-1.5,build(s,r){r(s.appendChild(Pn("small","")),()=>t.of("secret")),r(s.appendChild(Pn("b","")),e)}});return i.show=s=>i.box.classList.toggle("shown",s),i.brief=()=>i.box.classList.add("brief"),i}function $m(n,t){let e="scans",i=Wr("phone",n,{lean:2,build(s,r){let o=s.appendChild(Pn("div","screen")),a=o.appendChild(Pn("div","frame"));a.appendChild(Object.assign(document.createElement("canvas"),{width:290,height:290})).getContext("2d").drawImage(Zh,0,0),a.append(Pn("i","beam"));let c=o.appendChild(Pn("div","dots"));for(let u=0;u<3;u++)c.append(Pn("i",""));o.appendChild(Pn("div","tick")).innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.4"/></svg>',r(o.appendChild(Pn("p","")),()=>t.of({scans:"scan",waits:"wait",done:"done"}[e]))}});return i.show=s=>{i.box.dataset.is=e=s;for(let r of i.filled)r()},i.show("scans"),i}var $h=()=>crypto.getRandomValues(new Uint8Array(32)),Jh=n=>pl(n),L2=(n,t)=>pl(n).every((e,i)=>e===t[i]),Zo=class{constructor(t,e,i){this.channels=e.map(([s,r],o)=>{let a=2e8*(.6+i()),l=a*(.25+i()*.5);return{id:o,a:s,b:r,money:{[s]:Math.round(l),[r]:Math.round(a-l)}}}),this.at=Array.from({length:t},()=>[]);for(let s of this.channels)for(let r of[s.a,s.b])this.at[r].push(s);this.fee=Array.from({length:t},()=>({base:1e3,part:20+Math.round(i()*180)})),this.dark=new Set}between(t,e){return this.at[t].find(i=>i.a===e||i.b===e)}neighbours(t){return this.at[t].map(e=>e.a===t?e.b:e.a).filter(e=>!this.dark.has(e))}toll(t,e){return this.fee[t].base+Math.ceil(e*this.fee[t].part/1e6)}search(t,e,i,{avoid:s=new Set,dear:r=()=>0}={}){let o=new Map([[e,{cost:0,amount:i,next:void 0}]]),a=new Set([e]),l=[];for(;a.size>0;){let u;for(let d of a)(u===void 0||o.get(d).cost<o.get(u).cost)&&(u=d);if(a.delete(u),l.push(u),u===t)break;let h=o.get(u);for(let d of this.at[u]){let p=d.a===u?d.b:d.a;if(this.dark.has(p)||s.has(p)||d.money[p]<h.amount)continue;let g=p===t?0:this.toll(p,h.amount),_=h.cost+g+400+r(p,u);o.has(p)&&o.get(p).cost<=_||(o.set(p,{cost:_,amount:h.amount+g,next:u,channel:d,moves:h.amount}),a.add(p))}}if(!o.has(t))return{steps:void 0,seen:l};let c=[];for(let u=t;u!==e;){let{next:h,channel:d,moves:p}=o.get(u);c.push({from:u,to:h,channel:d,amount:p}),u=h}return{steps:this.withDeadlines(c),seen:l}}withDeadlines(t){return t.map((e,i)=>({...e,until:40*(t.length-i)}))}along(t,e){let i=[],s=e;for(let r=t.length-1;r>0;r--)i.unshift({from:t[r-1],to:t[r],channel:this.between(t[r-1],t[r]),amount:s}),r>1&&(s+=this.toll(t[r-1],s));return this.withDeadlines(i)}lock(t,e){return t.channel.money[t.from]<t.amount?!1:(t.channel.money[t.from]-=t.amount,t.box={lock:e,state:"shut"},!0)}open(t,e){return t.box?.state!=="shut"||!L2(e,t.box.lock)?!1:(t.box.state="open",t.channel.money[t.to]+=t.amount,!0)}giveBack(t){return t.box?.state!=="shut"?!1:(t.box.state="returned",t.channel.money[t.from]+=t.amount,!0)}owns(t){return this.at[t].reduce((e,{money:i})=>e+i[t],0)}get all(){return this.channels.reduce((t,{money:e,a:i,b:s})=>t+e[i]+e[s],0)}};var mf=5,P2=[[0,1],[1,2],[2,3],[0,3]],Jm=[9,7,10,2],D2=12,Km=n=>[n.channel.money[n.from],n.channel.money[n.to]];function gf(){let n=new Zo(4,P2,()=>.5);for(let{id:c,a:u,b:h,money:d}of n.channels)d[u]=Jm[c],d[h]=D2-Jm[c];for(let c of n.fee)Object.assign(c,{base:1,part:0});let t=$h(),e=Jh(t),{steps:i}=n.search(0,3,mf),s=n.between(0,3),r=[s.money[0],s.money[3]],o=i.map(Km),a=[0,1,2,3].map(c=>n.owns(c));function l(){return{before:o,after:i.map(Km),delta:a.map((c,u)=>n.owns(u)-c),fees:i.slice(1).map((c,u)=>i[u].amount-c.amount),amounts:i.map(({amount:c})=>c),channel:r}}return{hands:n,deal:{word:t,lock:e,steps:i},receipt:l,channel:r}}function $o(n=3711){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var mr=Math.PI*2;function ri(n,t){for(let[e,i]of t)n.addColorStop(e,i);return n}function ve(n,t,e,i=1,s=!1){n.beginPath();for(let r=0;r<t.length;r+=2)r?n.lineTo(t[r],t[r+1]):n.moveTo(t[r],t[r+1]);s?(n.closePath(),n.fillStyle=e,n.fill()):(n.lineWidth=i,n.strokeStyle=e,n.stroke())}var Sn=(n,t,e)=>ve(n,t,e,0,!0);function Ye(n,t,e,i,s,r,o=0){n.beginPath(),n.ellipse(t,e,i,s,o,0,mr),n.fillStyle=r,n.fill()}function os(n,t,e,i,s,r="transparent",o=i){n.save(),n.translate(t,e),n.scale(1,o/i),n.fillStyle=ri(n.createRadialGradient(0,0,0,0,0,i),[[0,s],[1,r]]),n.fillRect(-i,-i,2*i,2*i),n.restore()}function ml(n,t,e,i,s="#ffda88"){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle=s,n.beginPath(),n.moveTo(0,-1.32);for(let r=0;r<4;r++)n.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),n.rotate(Math.PI/2);n.fill(),n.restore()}function Kh(n,t,e,i=.06){let r=document.createElement("canvas");r.width=r.height=173;let o=r.getContext("2d"),a=o.createImageData(173,173),l=$o(794);for(let c=0;c<a.data.length;c+=4)a.data[c]=a.data[c+1]=a.data[c+2]=l()<.5?255:0,a.data[c+3]=255*l()*i;o.putImageData(a,0,0),n.fillStyle=n.createPattern(r,"repeat"),n.fillRect(0,0,t,e)}function xf(n,t,e,i=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=t,s.style.opacity=i;let r=s.getContext("2d"),o=new Map,a=n.time,l,c,u,h,d;function p(){l=Math.min(n.W,n.H)/800,c=n.W/l,u=n.H/l,h=l*Math.min(n.ratio??1,2,Math.sqrt(27e5/(n.W*n.H)));let f=Math.round(c*h),y=Math.round(u*h);(s.width!==f||s.height!==y)&&(s.width=f,s.height=y,o.clear())}function g(f,y,E=0,b=1){let S=Math.min(h*b,Math.sqrt(42e5/(c*u)));if(!o.has(f)){let x=document.createElement("canvas");x.width=Math.ceil((c+2*E)*S),x.height=Math.ceil((u+2*E)*S);let T=x.getContext("2d");T.lineJoin=T.lineCap="round",T.setTransform(S,0,0,S,E*S,E*S),y(T),o.set(f,x)}let M=o.get(f);r.drawImage(M,-E,-E,M.width/S,M.height/S)}function _(){p();let f=n.time-a;d===f&&o.size&&n.paused||(d=f,r.save(),r.setTransform(h,0,0,h,0,0),r.clearRect(0,0,c+1,u+1),r.lineJoin=r.lineCap="round",e({c:r,w:c,h:u,t:f,cache:g,unit:l,tall:c<.95*u}),r.restore())}p(),document.body.append(s),n.layers.add(_);let m={paint:_,get size(){return{w:c,h:u,unit:l}},opacity(f){s.style.opacity=se(f)},fade(f,y=.8){let E=Number(s.style.opacity);return n.during(y,b=>m.opacity(Ht(E,f,le(b))))},remove(){n.layers.delete(_),s.remove(),s.width=s.height=1,o.clear()}};return m}var N2="Fraunces",gr="Plex Sans";function Dn(n,t,e,i,s,r,o=800,a=N2,l="center",c=510){n.fillStyle=r,n.textAlign=l,n.textBaseline="middle",n.font=c+" "+s+'px "'+a+'", sans-serif',n.fillText(t,e,i,o)}function vf(n,t,e,i,s,r,o,a,l=2){n.strokeStyle=a,n.lineWidth=l,n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(i,s,r,o),n.stroke()}function jm(n,t,e){return(i,s=[],r=.8)=>{let o=e.language==="de",a=s.map(([u,h])=>t.at(i,o?u:h)),l=n.time;return{done:t.tell(i,{rest:r}),times:a,until(u,h=0){return n.wait(Math.max(0,l+a[u]-h-n.time))}}}}var{sin:IA,cos:LA,abs:PA,min:DA,max:NA,floor:FA,pow:UA,PI:OA}=Math;function Qm(n,t,e,i,s,r,o){let a=(o()-.5)*.13;n.save(),n.translate(t,e),n.rotate(a),n.scale(i/100,i/100),Sn(n,[-1.6,2,0,-102,1.8,2],s);for(let l=0;l<11;l++)for(let c of[-1,1]){let u=-103+l*7.1+o()*2,h=(4+1.28*l)*(.72+o()*.46)*c,d=u+12+o()*8;Sn(n,[0,u,h*.62,d-3,h,d,h*.72,d+1,h*1.15,d+4,h*.65,d+3,h*.78,d+6,0,d+1],s),r&&o()>.46&&Sn(n,[0,u,h*.65,d-3,h,d,h*.56,d-.7],r)}n.restore()}function tg(n,t,e,i,s,r,o=!1){n.save(),n.translate(t,e),n.scale(i/108,i/108),Sn(n,[-73,1,-32,-6,74,-9,88,-3,5,6],"#23394b"),Sn(n,[-80,2,-13,-3,84,-7,68,3,-31,11],"#bcd2d3");let a=s?"#ffd689":"#9bc5cb";Sn(n,[-52,-63,23,-72,72,-58,72,-7,18,0,-52,-5],"#392f37"),Sn(n,[-52,-60,-16,-99,22,-58,22,0,-52,-4],"#775044"),Sn(n,[-52,-13,22,-8,72,-13,72,-6,22,1,-52,-3],"#2a2731");for(let c=-53;c<-12;c+=5)ve(n,[-51,c-2,22,c+2,71,c-4],"#11142780",1.1),ve(n,[-50,c-3,21,c+1],"#ffd59b3b",.55);let l=(c,u,h,d,p=!0)=>{n.fillStyle="#201e2b",n.fillRect(c-2.3,u-2.4,h+4.6,d+5),n.fillStyle=ri(n.createLinearGradient(c,u,c,u+d),[[0,a],[1,s?"#ff8c35":"#64878f"]]),n.fillRect(c,u,h,d),p&&(ve(n,[c+h/2,u,c+h/2,u+d],"#412632",.92),ve(n,[c,u+d*.46,c+h,u+d*.46],"#412632",1.2)),ve(n,[c-3,u+d+2,c+h+3,u+d+2],"#bcd2cf",1.2),s&&os(n,c+h*.5,u+d*.45,d*1.6,"#ffb13b71","#ff8b1800")};l(-25,-69,13,13),l(-43,-37,18,15),l(-12,-38,17,33,!1),l(32,-40,10,16),l(55,-41,9,15),Sn(n,[-72,-51,-17,-112,38,-111,85,-61,31,-52,-17,-99,-61,-47],"#152538"),Sn(n,[-73,-53,-18,-113,36,-113,85,-64,34,-57,-17,-106],"#87aebc"),Sn(n,[-72,-54,-18,-115,36,-115,40,-110,-18,-108],"#f7e1be");for(let c=0;c<25;c++){let u=r();ve(n,[-17+50*u,-111,35+48*u,-57-7*u],r()<.5?"#47657d52":"#e6eee453",r()*1.6)}if(Sn(n,[26,-91,26,-127,37,-126,37,-92],"#413640"),ve(n,[24,-127,39,-127],"#92adba",3),ve(n,[-54,-4,21,0,73,-8],"#dbe6dd",2),o){ve(n,[-43,-53,-78,-53,-78,-49],"#181c27",2.4),ve(n,[-53,-44,-62,-53],"#181c27",2),ve(n,[-63,-51,-63,-44,-74,-44,-74,-51],"#8f603c",1.6),Ye(n,-68,-36,12.5,12.5,"#312432"),Ye(n,-68,-36,11.6,11.6,"#e29c57"),Ye(n,-68,-36,10.7,10.7,"#56332d"),Ye(n,-68,-36,8.5,4.7,"#ffda8b",-.5);for(let c=-1;c<=1;c++)ve(n,[-70+c*3,-39.5-c*1.5,-68+c*3,-36-c*1.5],"#9d502a",1.15);for(let c=0;c<7;c++){let u=-47+c*4;Sn(n,[u,-43,u+4,-43,u+3,-37,u-1,-37],c%2?"#aa4633":"#fad59e"),Ye(n,u+1,-37,2,1.6,c%2?"#8f3c2b":"#efb97e")}for(let c=0;c<3;c++)Ye(n,-40+c*5,-24,3.2,2,"#89421f",-.2);ve(n,[-12,-17,5,-17,5,-5,-12,-5,-12,-17],"#593832",1.2),ve(n,[-11,-16,4,-16,4,-6,-11,-6,-11,-16],"#864d31",1.1),n.fillStyle="#794237",n.fillRect(-10.5,-15.6,14.5,9.2),ve(n,[-7,-37,-7,-18],"#694332",1.2),ve(n,[-1,-37,-1,-18],"#694332",1.2),ve(n,[-12,-29,5,-29],"#694332",1.2),Ye(n,-10,-19,1,1,"#972f18");for(let c=0;c<5;c++)ve(n,[21+c,-10+c*2,70,-16+c*2],"#513e3b",1.1)}s&&(Sn(n,[-13,-4,5,-4,-26,11,-78,13],"#ffca7048"),os(n,-10,-5,79,"#ffbf5d7c","#ff842300",21)),n.restore()}var{sin:qr,cos:_f}=Math;function F2(n,t){let e=$o(7401+t*17),i=.96+e()*.06,s=new Path2D;for(let r=0;r<=138;r++){let o=r/138*mr,a=.99+qr(o*3)*.025+_f(o*8)*.011+e()*.009;s.lineTo(204*a*_f(o),135*a*qr(o)*i)}s.closePath(),n.save(),n.shadowBlur=20,n.shadowColor="#1a0909bf",n.shadowOffsetY=16,n.fillStyle="#512015",n.fill(s),n.restore(),n.save(),n.clip(s),n.fillStyle=ri(n.createRadialGradient(-52,-64,18,5,0,164),[[0,"#ffe1a0"],[.31,"#eeb467"],[.56,"#d6893d"],[.81,"#b35926"],[1,"#632a1b"]]),n.fillRect(-220,-145,440,290);for(let r=0;r<570;r++){let o=e()*413-206,a=e()*280-140,l=2.2+e()**2*18;Ye(n,o,a,l,l*.69,e()<.5?"#74341711":"#ffeab413",e()-.5)}for(let r=0;r<9800;r++){let o=e()*411-206,a=e()*280-140,l=.21+e()**3*1.65,c=e()+.22*qr(o*.06+a*.033)-.12*a/140;Ye(n,o,a,l,l*.84,c>.68?"#fff0c27d":c>.33?"#ffcd8654":"#5c251431")}for(let[r,o]of[-98,0,99].entries()){n.save(),n.translate(o,r===1?-5:-1),n.rotate(.45+t*.013+.092*r),n.scale(1,r===1?1:.79);let a=new Path2D;a.moveTo(6,-105),a.bezierCurveTo(-40,-57,-38,63,10,102);for(let l=0;l<45;l++){let c=l/44;a.lineTo(7+7*qr(c*Math.PI)+2.6*(e()-.5),102-c*207)}a.closePath(),n.lineWidth=6,n.strokeStyle="#f4bb72",n.stroke(a),n.fillStyle=ri(n.createLinearGradient(-34,0,19,0),[[0,"#9d481c"],[.07,"#40170b"],[.33,"#a44d21"],[.67,"#cb7429"],[.89,"#efae58"],[1,"#a9532e"]]),n.fill(a),n.clip(a);for(let l=0;l<221;l++){let c=e()*50-33,u=e()*192-96,h=.6+e()**2*4;Ye(n,c,u,h,h*.73,"#ffdfa464",-.5),Ye(n,c-1,u-1.7,h,h*.78,"#56220c82",-.5)}n.restore()}for(let r=0;r<76;r++){let o=e()*mr,a=e()*3.2,l=(160+e()*46)*_f(o),c=(101+e()*38)*qr(o),u=3+e()*5;Ye(n,l,c+1.9,u,2.8,"#52250c86",a),Ye(n,l-1,c,u,2.3,"#e5ba79",a),Ye(n,l-1,c-.4,u*.87,.8,"#f7e0b0",a)}n.fillStyle=ri(n.createLinearGradient(0,-135,0,130),[[0,"#ffe0a247"],[.64,"#94361900"],[1,"#480e04a6"]]),n.fillRect(-220,-160,440,320),n.restore()}var yf=new Map;function eg(n,t,e,i,s=0,r=0){let o=r%4;if(!yf.has(o)){let a=document.createElement("canvas");a.width=784,a.height=584;let l=a.getContext("2d");l.translate(392,292),l.scale(1.6,1.6),F2(l,o),yf.set(o,a)}n.save(),n.translate(t,e),n.rotate(s),n.scale(i/406,i/406),n.drawImage(yf.get(o),-245,-182.5,490,365),n.restore()}function ng(n,t,e,i,s){n.save();for(let r=0;r<5;r++){let o=(r*3.75+s*.28)%1,a=i*(.03+o*.13);n.globalAlpha=.16*qr(o*Math.PI);let l=t+qr(r*5+o*4)*i*.25;os(n,l,e-i*.45*o,a,"#fffad7","transparent",a*2.82)}n.restore()}var{sin:as,cos:ig,min:mi,max:rg,abs:sg,PI:gl}=Math,xr="#ffc374",jh="#81eddd",gi="#fff3d4",bf="#d2dfef",tu=["#ffba61","#f7e288","#a0ead0","#86dcfc"];function Mf(n,t,e,i){let s=$o(527),r=e*.531;n.fillStyle=ri(n.createLinearGradient(0,0,0,e),[[0,"#0b1329"],[.23,"#342f54"],[.43,"#806881"],[.545,"#eea780"],[.563,"#50586e"],[.71,"#1c2b43"],[1,"#0c1123"]]),n.fillRect(0,0,t,e),os(n,t/2,r,.49*t,"#ffe199b0","transparent",e*.168);for(let o=0;o<140;o++){let a=t*s(),l=e*s()*.47,c=.35+s()**3*1.65;Ye(n,a,l,c,c,"#f9ffff83"),c>1.6&&ml(n,a,l,4,"#ffeac1a8")}for(let o=0;o<21;o++){let a=t*s(),l=e*(.32+s()*.11);os(n,a,l,(.18+s()*.27)*t,"#3b365833","#46405200",e*(.033+s()*.073))}for(let o=0;o<4;o++){let a=[0,r+15],l=0;for(let h=0;h<t+18;h+=14){let d=h/t,p=sg(d-.5),g=.54*(1-(o+1)*.132);l=l*.77+(s()-.5)*.026;let _=r-e*rg(0,l+p*g+.046*as(18*d+1.87*o)*(1-o*.126));a.push(h,_)}let c=["#615b74","#413f61","#262e49","#17273d"][o],u=r-.26*e;Sn(n,[...a,t,r+18],ri(n.createLinearGradient(0,u,0,r),[[0,c],[.8,c],[1,"#4b5364"]]))}for(let o=0;o<2;o++){n.save(),o&&(n.translate(t,0),n.scale(-1,1));let a=t*(o?.41:.36),l=[0,r+22];for(let c=0;c<=a;c+=13){let u=1-c/a,h=r-e*u**2*.122+4*as(c*.046)+3*s();Qm(n,c,h+9,17+s()*(e*.144*u),"#122336","#9d94802d",s),l.push(c,h)}Sn(n,[...l,a,r+18],"#112034"),n.restore()}n.fillStyle=ri(n.createLinearGradient(0,r,0,e),[[0,"#8b7882"],[.11,"#475975"],[.49,"#1f2944"],[1,"#0b182c"]]),n.fillRect(0,r,t,e-r);for(let o=0;o<1940;o++){let a=s()*t,l=s()**1.8,c=Ht(r,e,l),u=sg(a/t-.5)<.1*s()+.025&&l<.36,h=(3+.06*t*l)*s()+1;ve(n,[a,c,a+h,c+.6-s()],u?"#ffcc8974":s()<.5?"#e3d8d137":"#1217362d",.35+s()**2*2)}for(let o of[.137,.863]){let a=t*o,l=mi(t*.122,e*.145),c=r-14;Sn(n,[-1.4,0,-.78,-.2,-.24,-.11,.7,-.18,1.45,.03,.31,.19,-.33,.18].map((h,d)=>h*l+(d%2?c:a)),"#141b31"),tg(n,a,c,l,!0,s,o>.5);for(let h=0;h<73;h++){let d=s()**1.65,p=r+9+d*.17*e,g=a+as(h*2.6)*l*.24;ve(n,[g-s()*25,p,g+s()*17,p+s()],"#ffe397"+(d>.5?"13":"59"),s()*2.8)}}i&&(n.fillStyle="#0e1b34d6",n.fillRect(0,0,t,e)),n.fillStyle=ri(n.createLinearGradient(0,0,0,e),[[0,"#08142682"],[.39,"#1216314a"],[.64,"#0c132904"],[.845,"#080c21bb"],[1,"#101527"]]),n.fillRect(0,0,t,e),Kh(n,t,e,.044)}function eu(n,t,e,i,s,r=0,o=0){let a=i*(1+.025*as(r));os(n,t,e,a*(3+o),s+(o>0?"9e":"57")),Ye(n,t,e,a+1.5,a+2.4,"#342036"),Ye(n,t,e,a,a,s);let l=ri(n.createRadialGradient(t,e,0,t,e,a),[[0,"#ffffffed"],[.35,"#fffae096"],[.7,"#1c335014"],[1,"#30245268"]]);Ye(n,t,e,a,a,l),vf(n,t-.75*a,e,t-.67*a,e-.72*a,t-.2*a,e-.74*a,"#ffffffca",rg(1.05,i*.135)),o>.6&&ml(n,t,e,1.13*a,gi)}function U2(n,t,e,i,s,r,o,a){if(o===0)return;let l=Ht(t,e,o),c=i-s*as(gl*o),u=[t,i];for(let h=1;h<=54;h++){let d=h/54*o;u.push(Ht(t,e,d),i-s*as(gl*d))}ve(n,u,r+"39",9),ve(n,u,r,2.35),eu(n,l,c,a,r,3.8,o<1?1:.2)}function Qh(n,t,e,i,s,r,o){n.save(),n.shadowBlur=12,n.shadowColor="#070c1e",n.shadowOffsetY=3,Dn(n,t,e,i,s,r,o),n.restore()}function og({c:n,w:t,h:e,tall:i,cache:s,t:r},o,a){let[l,c]=o.channel,{price:u}=o,h=l+c,d=t/2,p=e*.549,g=[t*.135,t*.865],_=mi(t/860,e/801),m=ye?3.6:r,f=mi(23*_,t*.024);s("bay",P=>Mf(P,t,e,!1));let y=o.liquidity>=.64?a?"Liquidit\xE4t":"Liquidity":a?"Ein Kanal":"One channel";Dn(n,y,d,e*.102,i?68:51,gi,t*.93);let E=h+(a?" Lichtpunkte":" points of light");Dn(n,E,d,e*.187,i?35:28,bf,t*.81,gr);let b=mi(t*.403,499),S=d-b,M=d+b,x=2*b/(h+.6),T=2*b-x*(h-1),I=P=>S+x*P+(P>=l?T:0),A=e*.649;ve(n,[S-x*.55,A,M+x*.55,A],"#0f172b",9.5*_),ve(n,[S-x*.55,A-2,M+x*.55,A-2],"#7a90a8",2*_);for(let P=0;P<2;P++){let N=P?M+x*.55:S-x*.55;ve(n,[N,A-11*_,N,A+11*_],"#ccb283",7)}for(let P=0;P<h;P++){let N=P<l?o.left:o.right,L=P<l?l-1-P:h-P-1,k=I(P),q=le(N*(P<l?l+1:c+1)-L);n.save(),n.globalAlpha*=.16+q*.84;let V=P<l?xr:jh,U=P<l?0:o.direction*(P>=h-u?.97:.14);eu(n,k,A,f,V,m*1.1+P*.52,U),n.restore()}for(let P of[0,1]){let N=g[P],L=t*.227,k=P?"Tom\xE1s":"Ida",q=P?jh:xr;Qh(n,k,N,e*(i?.391:.315),(i?51:38)*_,gi,L),n.save(),n.globalAlpha=P?o.right:o.left,Qh(n,String(o.channel[P]),N,p+.023*e,i?57:48,q,L),n.restore()}let D=mi(t*.26,245);if(o.loaf>0){n.save(),n.globalAlpha*=o.loaf;let P=d,N=e*.336,L=mi(D,e*.247),k=(1-o.loaf)*(ye?0:53);eg(n,P,N-k,L*.9,.04,1),ng(n,P,N-L*.28,L,m),Qh(n,u+(a?" Punkte":" points"),P,N+.43*L,i?42:31,gi,t*.31),n.restore()}if(o.direction>0){let P=a?"Tom\xE1s kann 5 senden":"Tom\xE1s can send 5",N=a?"Ida fehlen "+(u-l):"Ida needs "+(u-l)+" more";n.save(),n.globalAlpha*=o.direction,Dn(n,P,t*.714,e*.742,i?33:31,jh,t*.44,gr),n.globalAlpha*=o.short,Dn(n,N,t*.226,e*.742,i?33:31,xr,t*.368,gr),n.restore()}if(o.detour>0){let P=o.detour;n.save(),n.globalAlpha=P;let N=e*.522,L=e*.232,k=[[t*.175,N],[t*.29,N-L],[t*.71,N-L],[t*.825,N]];for(let q=0;q<3;q++){let[V,U]=k[q],[X,et]=k[q+1],dt=le(P*3-q),gt=Ht(V,X,dt),Lt=Ht(U,et,dt);ve(n,[V,U,gt,Lt],xr+"54",8),ve(n,[V,U,gt,Lt],gi,2),dt>0&&eu(n,gt,Lt,q===2?8:15,xr,m,dt)}n.restore()}}function O2(n,t,e,i,s,r,o,a,l,c,u,h,d){let p=a[0]+a[1],g=i/(p+1),_=mi(19,g*.39),m=(N,L)=>t-i/2+g*(N+(N<L?0:2)),f=1.33*g,y=t-i/2-f,E=t+i/2+f,b=tu[u],S=tu[u+1],M=a[0]-Math.round(le(h)*c),x=mi(g*(s?1.17:.91),s?55:44);Dn(n,r,y,e-x*.88,x*.73,gi,2.71*g,gr),Dn(n,o,E,e-x*.88,x*.73,gi,2.71*g,gr),Dn(n,String(M),y,e+x*.21,x,b,2.27*g),Dn(n,String(p-M),E,e+x*.21,x,S,2.27*g);let T=g*.4;ve(n,[m(0,M)-T,e,m(p-1,M)+T,e],bf+"9b",2);for(let N=0;N<p;N++){let k=N>=l[0]&&N<a[0]?le((h*(c+1.24)-(a[0]-N-1))/2.24):1,q=Ht(m(N,a[0]),m(N,l[0]),k),V=as(k*gl),U=e-_*V*(ye?0:1.74),X=N<l[0]||k<.5?b:S;eu(n,q,U,_,X,d*1.5+N,V)}n.save(),n.globalAlpha*=le(h*3-1.98);let I=mi(3*g,145),D=e+(s?58:40),P=N=>N+"bd";ve(n,[t-I-g,D,t-1.34*g,D],P(b),2),ve(n,[t+I+g,D,t+1.34*g,D],P(S),2),Dn(n,String(p),t,D,s?37:28,gi,g*1.58),n.restore()}function ag({c:n,w:t,h:e,tall:i,t:s,cache:r},o,a){r("night",f=>Mf(f,t,e,!0));let l=t/2,c=mi(t*.647,e*.986),{amounts:u,before:h,after:d,fees:p}=o.data,g=["Ida","A","B","Tom\xE1s"],_=o.same>.5?a?"12 je Kanal":"12 in each channel":a?"Die Geb\xFChr":"The fee";Dn(n,_,l,e*.097,i?61:47,gi,.87*t);let m=mi(t*.237,c*.43);for(let f=0;f<2;f++){let y=l+(f?m:-m),E=u[f]+" \u2212 "+u[f+1]+" = "+p[f],b=g[f+1]+"   "+E;n.save(),n.globalAlpha*=le(o.fee*2.5-f*1.18),Dn(n,b,y,e*.198,i?43:35,tu[f+1],m*1.93),n.restore()}for(let f=0;f<3;f++){let y=le(o.show*3.35-f*.98),E=le(o.move*2.83-(2-f)*.913);n.save(),n.globalAlpha*=y,O2(n,l,e*(.353+f*.19),c,i,g[f],g[f+1],h[f],d[f],u[f],f,E,ye?1:s),n.restore()}}function B2(n,t,e,i,s,r){n.save(),n.scale(t/101,t/101);let o=r?"#ffc37e":"#71e5d6",a=-gl/2+mr*s*e;os(n,-2,4,163,o+"51"),Ye(n,0,3,104,104,"#071325");for(let h=0;h<5;h++){let d=["#988764","#5a403c","#e7bb72","#5b473f","#e2d5a5"][h];Ye(n,0,0,101-h*2,101-h*2,d)}Ye(n,0,0,92,92,"#082136");for(let h=0;h<60;h++){let d=h*mr/60,p=as(d),g=-ig(d),_=h%5===0;ve(n,[p*87,g*87,p*(_?74:81),g*(_?74:81)],_?gi:"#a47959",_?2.91:1.65)}let l=ri(n.createLinearGradient(-33,-66,12,72),[[0,"#83f7e5"],[.82,"#54a3ae"],[1,"#3e8995"]]);n.strokeStyle=r?"#f3b568":l,n.lineWidth=9,n.beginPath(),n.arc(0,0,63,-gl/2,a),n.stroke();let c=ig(a),u=as(a);ve(n,[-c*21,-u*21,c*71,u*71],gi,3.55),Ye(n,0,0,9.5,9.5,"#a26e42"),Ye(n,0,-2,6,6,xr),ml(n,c*65,u*65,9+as(i)*2),vf(n,-87,-4,-72,-91,4,-88,"#bad5ed33",6),n.restore()}function lg({c:n,w:t,h:e,tall:i,t:s,cache:r},o,a){r("twilight",m=>Mf(m,t,e,!0));let l=t/2,c=mi(t*.302,345),u=mi(.367*c,e*.132),h=a?"Wer hat noch Zeit?":"Who still has time?",d=a?"Fristen im Beispiel \xB7 Bitcoin-Bl\xF6cke":"Example deadlines \xB7 Bitcoin blocks";Dn(n,h,l,e*.103,i?61:47,gi,t*.872),Dn(n,d,l,e*.187,i?34:29,bf,t*.842,gr);let p=e*.428,g=ye?0:s,_=["Ida","A","B","Tom\xE1s"];for(let m=0;m<3;m++){let f=le(o.lives*3-(2-m)),y=l+(m-1)*c;n.save(),n.globalAlpha*=.29+f*.71,n.translate(y,p);let E=_[m]+" \u2192 "+_[m+1];Qh(n,E,0,-u-(i?61:34),i?36:28,tu[m+1],c*.963),B2(n,u,o.ends[m]/o.ends[0],g+m,f,m===2),Dn(n,"+"+o.ends[m],0,u+(i?79:57),i?59:44,m===2?xr:jh,c*.94),n.restore()}if(o.buffer>0){let m=e*(i?.666:.741);for(let E=0;E<2;E++){let b=l+(1-E)*c;U2(n,b,b-c,m,u*.275,xr,le(o.buffer*2.3-E*1.3),u*.101)}let f=o.ends[1]-o.ends[2],y=a?f+" Bl\xF6cke Vorsprung je Station":f+" extra blocks per stop";n.save(),n.globalAlpha*=o.buffer,Dn(n,y,l,m+.068*e,i?38:32,gi,t*.865,gr),n.restore()}}var k2={direct:og,shares:ag,deadlines:lg};async function cg(n,{film:t,sound:e,teller:i,words:s,data:r,here:o}){let a=k2[n],l={price:mf,data:r,channel:r.channel,ends:r.ends,left:0,right:0,loaf:0,direction:0,short:0,liquidity:0,detour:0,same:0,fee:0,show:0,move:0,lives:0,buffer:0},c=xf(t,n,p=>a(p,l,s.language==="de")),u=(p,g,_=1,m=le)=>{let f=l[p];return t.during(g,y=>l[p]=Ht(f,_,m(y)))},h=jm(t,i,s),d=(p,g,_=0)=>e.note("glass",p,{loud:.092,pan:g,late:_,wet:1.24,long:1.06});if(e.mood("night",{open:710,loud:.17,seconds:1.42}),t.canal=l,await c.fade(1,.94),t.reading=!0,n==="direct"){o("bank"),e.cue("ripple");let p=h("bank",[["Zehn geh\xF6ren","Tom\xE1s has"],["zwei geh\xF6ren","Ida has"],["Das Brot","The loaf"]],1.35);await p.until(0,.54);for(let _=0;_<5;_++)d([62,69,71,74,78][_],.49-.106*_,.93*_/5);await u("right",1.05),await p.until(1,.3),d(62,-.5),await u("left",.61),await p.until(2,.35),e.cue("crust",{level:.48}),await u("loaf",.95),await p.done,o("route");let g=h("route",[["Ida fehlen","Ida is"],["Liquidit\xE4t","liquidity"],["Aber da","But there"]],1.28);await u("direction",.98),await g.until(0,.32),await u("short",.8),await g.until(1,.31),await u("liquidity",.64),await g.until(2,.85),await u("loaf",.49,0);for(let _=0;_<3;_++)d([69,71,78][_],(_-1)*.33,(_+.85)*.65);await u("detour",2,1,_=>_),await g.done}else if(n==="shares"){o("fees");let p=h("fees",[["einen Punkt","one more"],["Die Anteile","balances"],["Summe","total"]],1.68);await u("show",1.33),await p.until(0,.25);for(let g=0;g<2;g++){let _=g?.34:-.34;e.cue("token",{level:.42,pan:_,late:g*.88})}await u("fee",1.93),await p.until(1,.54);for(let g=0;g<3;g++)d([69,66,62][g],(1-g)*.21,.95*g);await u("move",Math.max(2.6,p.times[2]-p.times[1]+.56),1,g=>g),await p.until(2),await u("same",.82),await p.done}else{o("time");let p=h("time",[["Station davor","previous stop"]],1.1);for(let g=0;g<3;g++)e.note("wood",[78,71,66][g],{late:(g+1)*.8,pan:(1-g)*.35,loud:.13});await u("lives",2.75,1,g=>g),await p.until(0,.46),await u("buffer",2.31),await p.done}t.reading=!1,await c.fade(0,.88),c.remove()}function gn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var nu=(n,t)=>{let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},hg=n=>n*n*n*(n*(n*6-15)+10);function wn(n,t){let[e,i]=[Math.floor(n),Math.floor(t)],[s,r]=[hg(n-e),hg(t-i)];return(nu(e,i)*(1-s)+nu(e+1,i)*s)*(1-r)+(nu(e,i+1)*(1-s)+nu(e+1,i+1)*s)*r}function ug(n,t,e=5){let i=0,s=.5;for(let r=0;r<e;r++)i+=s*wn(n,t),[n,t]=[n*1.62+t*1.17+5.2,t*1.62-n*1.17+1.3],s*=.5;return i}function Jo(n,t,e=5){let i=0,s=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(wn(n,t)*2-1);i+=s*a*a*r,r=a,[n,t]=[n*1.62+t*1.17+5.2,t*1.62-n*1.17+1.3],s*=.5}return i}var dg=[];for(let n=-1;n<=1;n++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(e||t||n)&&dg.push([e,t,n]);var xl=class{constructor({from:t,to:e,cell:i,seed:s=1,pull:r=.5,sharp:o=2.2,most:a=2e3}){Object.assign(this,{from:t,to:{...e},cell:i,pull:r,sharp:o,most:a}),this.random=gn(s),this.sites=[],this.taken=new Set,this.edge=new Map,this.nearest=0,this.add(0,0,0,-1)}distance(t){return Math.hypot(t.x-this.to.x,t.y-this.to.y,t.z-this.to.z)}add(t,e,i,s){let{cell:r,from:o,sites:a,random:l}=this,c=s<0?0:r*.92,u={i:t,j:e,k:i,parent:s,x:o.x+t*r+(l()-.5)*c,y:o.y+e*r+(l()-.5)*c,z:o.z+i*r+(l()-.5)*c,depth:s<0?0:a[s].depth+1},h=a.push(u)-1,d=`${t},${e},${i}`;this.taken.add(d),this.edge.delete(d);for(let p of this.edge.values())p.field+=1-.5/Math.hypot(p.i-t,p.j-e,p.k-i);for(let[p,g,_]of dg){let[m,f,y]=[t+p,e+g,i+_],E=`${m},${f},${y}`;if(this.taken.has(E))continue;let b=this.edge.get(E);if(b){l()<.4&&(b.parent=h);continue}let S=0;for(let M of a)S+=1-.5/Math.hypot(M.i-m,M.j-f,M.k-y);this.edge.set(E,{i:m,j:f,k:y,name:E,field:S,parent:h,weak:Math.exp((l()-.5)*2.6),x:o.x+m*r,y:o.y+f*r,z:o.z+y*r})}return this.distance(u)<this.distance(a[this.nearest])&&(this.nearest=h),h}step(){if(this.sites.length>=this.most)return;let t=1/0,e=-1/0,i=1/0;for(let a of this.edge.values())t=Math.min(t,a.field),e=Math.max(e,a.field),a.far=this.distance(a),i=Math.min(i,a.far);let s=e-t||1,r=0;for(let a of this.edge.values()){let l=(a.far-i)/this.cell;a.chance=l>26?0:(.02+(a.field-t)/s)**this.sharp*a.weak*Math.exp(-l*this.pull)*(a.far>this.distance(this.sites[a.parent])?.1:1),r+=a.chance}let o=this.random()*r;for(let a of this.edge.values())if(o-=a.chance,o<=0&&a.chance>0)return this.sites[this.add(a.i,a.j,a.k,a.parent)]}reach(t=1.6){for(;this.distance(this.sites[this.nearest])>this.cell*t&&this.step(););return this}chain(t=this.nearest){let e=[];for(let i=t;i>=0;i=this.sites[i].parent)e.push(i);return e}};function vl(n,t,e,i,s,r,o=0,a=1){if(e===0)return r(n,t,o,a);let l=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)*i,c={x:(n.x+t.x)/2+(s()-.5)*l,y:(n.y+t.y)/2+(s()-.5)*l,z:(n.z+t.z)/2+(s()-.5)*l},u=(o+a)/2;vl(n,c,e-1,i,s,r,o,u),vl(c,t,e-1,i,s,r,u,a)}var oi=10,Tn={x:-1e3,z:-440,wide:2e3,deep:1160,nx:128,nz:80},z2=(()=>{let t=new Uint8Array(262144),e=gn(11);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.55){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[p,g]=[d/256*l,h/256*l],[_,m]=[Math.floor(p),Math.floor(g)],[f,y]=[p-_,g-m].map(b=>b*b*(3-2*b)),E=(b,S)=>u[S%l*l+b%l];r[h*256+d]+=c*((E(_,m)*(1-f)+E(_+1,m)*f)*(1-y)+(E(_,m+1)*(1-f)+E(_+1,m+1)*f)*y)}}let o=9,a=-9;for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let i=new ti(t,256,256);return i.wrapS=i.wrapT=ws,i.magFilter=Qe,i.minFilter=Ps,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i})(),Oe={time:{value:0},noise:{value:z2},eye:{value:new G},lampAt:{value:Array.from({length:oi},()=>new be(0,700,0,40))},lampIs:{value:Array.from({length:oi},()=>new G)},lampCount:{value:0},glow:{value:new G},wet:{value:1},laid:{value:void 0}},iu=new Float32Array(Tn.nx*Tn.nz),_l=new ti(new Uint8Array(Tn.nx*Tn.nz*4),Tn.nx,Tn.nz);_l.magFilter=_l.minFilter=Qe;Oe.laid.value=_l;var su={begin:()=>iu.fill(0),put({x:n,z:t},e){let i=(n-Tn.x)/Tn.wide*Tn.nx-.5,s=(t-Tn.z)/Tn.deep*Tn.nz-.5,[r,o]=[Math.round(i),Math.round(s)];for(let a=Math.max(0,o-3);a<=Math.min(Tn.nz-1,o+3);a++)for(let l=Math.max(0,r-3);l<=Math.min(Tn.nx-1,r+3);l++){let c=(l-i)**2+(a-s)**2;iu[a*Tn.nx+l]+=e*Math.exp(-c*.42)}},end(){let{data:n}=_l.image;for(let t=0;t<iu.length;t++)n[t*4]=255*Math.sqrt(Math.min(1,iu[t]/3));_l.needsUpdate=!0}},zi=`
uniform float time, wet;
uniform sampler2D noise;
uniform vec3 eye, glow;
uniform int lampCount;
uniform vec4 lampAt[${oi}];
uniform vec3 lampIs[${oi}];
uniform sampler2D laid;
const vec3 VIOLET = vec3(.50, .36, 1.);
vec3 fallsOn(vec3 p, vec3 n, float wrap){
  vec3 c = mix(vec3(.009,.011,.024), vec3(.030,.038,.070), n.y * .5 + .5);
  c += glow * (.30 + .70 * max(n.y * .6 + .4, 0.));
  for (int i = 0; i < ${oi}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    c += lampIs[i] * max((dot(n, v) / sqrt(d2) + wrap) / (1. + wrap), 0.) * 19000. / d2;
  }
  float l = texture2D(laid, (p.xz - vec2(${Tn.x}., ${Tn.z}.)) / vec2(${Tn.wide}., ${Tn.deep}.)).r;
  c += vec3(.74,.62,1.) * l * l * 2.6 * (.45 + .55 * max(n.y, 0.));
  return c;
}
/** The wet shine. */
vec3 shines(vec3 p, vec3 n, float sharp){
  vec3 to = normalize(eye - p), c = vec3(0.);
  for (int i = 0; i < ${oi}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    vec3 half_ = normalize(normalize(v) + to);
    c += lampIs[i] * pow(max(dot(n, half_), 0.), sharp) * 10000. / d2;
  }
  return c;
}`;var Bs=560;function H2(){let t=new Uint8Array(1048576),e=gn(5),i=d=>d*d*(3-2*d),s=new Float32Array(64**3);for(let d=4,p=1;d<=32;d*=2,p*=.5){let g=Float32Array.from({length:d**3},e),_=(f,y,E)=>g[(E%d*d+y%d)*d+f%d],m=d/64;for(let f=0,y=0;f<64;f++){let E=Math.floor(f*m),b=i(f*m-E);for(let S=0;S<64;S++){let M=Math.floor(S*m),x=i(S*m-M);for(let T=0;T<64;T++,y++){let I=Math.floor(T*m),A=i(T*m-I),D=(_(I,M,E)*(1-A)+_(I+1,M,E)*A)*(1-x)+(_(I,M+1,E)*(1-A)+_(I+1,M+1,E)*A)*x,P=(_(I,M,E+1)*(1-A)+_(I+1,M,E+1)*A)*(1-x)+(_(I,M+1,E+1)*(1-A)+_(I+1,M+1,E+1)*A)*x;s[y]+=p*(D*(1-b)+P*b)}}}}let r=d=>{let p=Array.from({length:d**3},()=>[e(),e(),e()]),g=new Float32Array(64**3),_=d/64;for(let m=0,f=0;m<64;m++)for(let y=0;y<64;y++)for(let E=0;E<64;E++,f++){let[b,S,M]=[E*_,y*_,m*_],[x,T,I]=[Math.floor(b),Math.floor(S),Math.floor(M)],A=9;for(let D=-1;D<=1;D++)for(let P=-1;P<=1;P++)for(let N=-1;N<=1;N++){let L=p[((I+D+d)%d*d+(T+P+d)%d)*d+(x+N+d)%d],[k,q,V]=[x+N+L[0]-b,T+P+L[1]-S,I+D+L[2]-M];A=Math.min(A,k*k+q*q+V*V)}g[f]=1-Math.min(1,Math.sqrt(A))}return g},[o,a,l]=[4,8,16].map(r),c=9,u=0;for(let d of s)c=Math.min(c,d),u=Math.max(u,d);for(let d=0;d<s.length;d++)t[d*4]=255*(s[d]-c)/(u-c),t[d*4+1]=255*(o[d]*.62+a[d]*.38),t[d*4+2]=255*(a[d]*.45+l[d]*.55),t[d*4+3]=255;let h=new Nr(t,64,64,64);return h.format=Ln,h.wrapS=h.wrapT=h.wrapR=ws,h.magFilter=h.minFilter=Qe,h.unpackAlignment=1,h.needsUpdate=!0,h}var yl=new Ee({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...Oe,block:{value:H2()},back:{value:new Gt},calmer:{value:0},frame:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D;
varying vec2 uv_;
uniform sampler3D block; uniform mat4 back; uniform float calmer, frame;
${zi}
const float BASE = ${Bs}., TOP = 1900.;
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
    for (int k = 0; k < ${oi}; k++) {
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
      for (int k = 0; k < ${oi}; k++) {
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
}`});var wf=1024,Sf=new Float32Array(wf*2*4),Tf=new ti(Sf,wf,2,Ln,Hn);Tf.needsUpdate=!0;var vr={time:Oe.time,telling:{value:Tf},shape:{value:new At(1280,800)},depth:{value:null},isMirror:{value:0},thin:{value:1},near:{value:1}},V2=new Ee({uniforms:vr,transparent:!0,depthTest:!1,depthWrite:!1,side:Cn,blending:lr,blendEquation:qc,blendSrc:ji,blendDst:ji,vertexShader:`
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
  seen *= 1. - .985 * smoothstep(${Bs-130}., ${Bs+90}., side_);
  float core = exp(-r * r * 1.6), skin = exp(-r * 1.15), air = 1. / (1. + r * r * .55) * smoothstep(1., .0, length(vec2(x, at.y)) / (wide * 3. + min(lit.y, 3.) * shape.y * .028 + lit.x * 3.));
  vec3 cold = mix(vec3(.50, .42, 1.), vec3(1., .72, .36), warm);
  vec3 c = lit.x * (mix(cold, vec3(1.), .45) * core * 1.1 + cold * skin * .35);
  float e = lit.y;
  // The brighter it is, the whiter. A small one keeps its colour.
  vec3 tint = mix(vec3(.58, .44, 1.), vec3(1., .62, .24), warm);
  c += e * (mix(tint * 1.1, vec3(1., .97, 1.), smoothstep(.25, .95, e)) * core * mix(4., 6.5, smoothstep(.3, 1., e)) + tint * (skin * 1.5 + air * .13));
  to = vec4(c * seen, 0.);
}`,glslVersion:il}),G2=()=>{let n=new ni;return n.setAttribute("position",new Xe(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n},ru=class{constructor(t){this.most=t,this.count=0,this.geometry=G2();for(let[e,i]of[["a",3],["b",3],["along",4],["kind",4]])this[e]=new Float32Array(t*i),this.geometry.setAttribute(e,new Mi(this[e],i).setUsage(zo));this.geometry.instanceCount=0,this.mesh=new _e(this.geometry,V2),this.mesh.frustumCulled=!1}put(t,e,i,s,r,o,a){let l=this.count;return l>=this.most?-1:(this.a.set([t.x,t.y,t.z],l*3),this.b.set([e.x,e.y,e.z],l*3),this.along.set(i,l*4),this.kind.set([s,r,o,a],l*4),this.count++,l)}sent(t=["a","b","along","kind"]){for(let e of t)this.geometry.attributes[e].needsUpdate=!0;this.geometry.instanceCount=this.count}};function fg(n,{out:t=0,back:e=0,faint:i=0,bright:s=0,isTurned:r=0,long:o=1,tail:a=200,warm:l=0}){Sf.set([t,e,i,s],n*4),Sf.set([r,o,a,l],(wf+n)*4),Tf.needsUpdate=!0}function pg(n,t=n.nearest){let{sites:e}=n,i=n.chain(t),s=new Uint8Array(e.length);for(let h of i)s[h]=1;let r=new Float32Array(e.length),o=new Float32Array(e.length),a=new Float32Array(e.length).fill(1);for(let h=e.length-1;h>0;h--)a[e[h].parent]+=a[h];let l=h=>Math.hypot(e[h].x-e[e[h].parent].x,e[h].y-e[e[h].parent].y,e[h].z-e[e[h].parent].z);for(let h=1;h<i.length;h++)r[i[h]]=r[i[h-1]]+l(i[h-1]);for(let h=1;h<e.length;h++)o[h]=o[e[h].parent]+l(h),s[h]||(r[h]=r[e[h].parent]+l(h));let c=Math.max(1,...e.map((h,d)=>!s[d]&&h.parent>=0&&s[h.parent]?a[d]:0));return{main:i,isMain:s,back:r,out:o,strong:h=>s[h]?1:.05+.38*se(a[h]/c)**.55,long:r[0]}}var ou=class{constructor(t,e=1500){this.way=t,this.fine=4,this.bundle=new ru(e*this.fine),this.mesh=this.bundle.mesh,this.state={out:0,back:0,faint:0,bright:0,long:1,tail:260}}begin(t){return this.growth=new xl(t),this.random=gn((t.seed??1)+99),this.bundle.count=0,this.drawn=1,this.length=0,this.isMet=!1,Object.assign(this.state,{out:0,back:0,faint:1,bright:0}),this}get tip(){return this.growth.sites[this.growth.nearest]}grow(t){let{growth:e,bundle:i}=this,s=0;for(let r=0;r<t;r++)e.step()&&s++;for(;this.drawn<e.sites.length;this.drawn++){let r=e.sites[this.drawn],o=e.sites[r.parent];this.length+=e.cell*.34,vl(o,r,2,.34,this.random,(a,l)=>i.put(a,l,[this.length,this.length,1e6,1e6],this.way,.5,this.random(),0))}return this.state.out=this.length,this.glint(),i.sent(),s}glint(){let{bundle:t,growth:e,fine:i}=this;for(let s=0;s<t.count;s++)t.kind[s*4+3]*=.86;for(let s of e.chain())if(s>0)for(let r=0;r<i;r++)t.kind[((s-1)*i+r)*4+3]=Math.min(1,t.kind[((s-1)*i+r)*4+3]+.3)}meet(){let{bundle:t,growth:e,fine:i}=this,{back:s,strong:r,isMain:o,long:a,main:l}=pg(e);this.state.long=a,this.path=l.map(c=>({...e.sites[c],back:s[c]}));for(let c=1;c<e.sites.length;c++){let u=e.sites[c].parent;for(let h=0;h<i;h++){let d=(c-1)*i+h;t.along[d*4+2]=s[u]+(s[c]-s[u])*h/i,t.along[d*4+3]=s[u]+(s[c]-s[u])*(h+1)/i,t.kind[d*4+1]=r(c),t.kind[d*4+3]=o[c]}}return this.isMet=!0,t.sent(["along","kind"]),a}place(t){let{path:e}=this,i=1;for(;i<e.length-1&&e[i].back<t;)i++;let[s,r]=[e[i-1],e[i]],o=se((t-s.back)/(r.back-s.back||1));return{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o,z:s.z+(r.z-s.z)*o}}show(){fg(this.way,this.state)}},au=class{constructor(t,e){this.first=t,this.bundle=new ru(e.length*160),this.mesh=this.bundle.mesh,this.long=[],this.paths=[];let i=Array.from({length:26},(s,r)=>{let o=new xl({from:{x:0,y:0,z:0},to:{x:1,y:0,z:0},cell:1/(r<20?13:30),seed:40+r,pull:.85,sharp:1.6,most:260}).reach(1.2);return{growth:o,...pg(o)}});e.forEach(([s,r],o)=>{let a=gn(o+700),l=Math.hypot(r.x-s.x,r.y-s.y,r.z-s.z),c=l>190?i[20+o%6]:i[o*7%20],u=new G(r.x-s.x,r.y-s.y,r.z-s.z).normalize(),h=new G().crossVectors(u,new G(0,1,0)).normalize(),d=new G().crossVectors(h,u),p=a()*Math.PI*2,[g]=c.main,_=c.growth.sites[g],m=c.growth.sites.map(y=>{let E=y.x/_.x,[b,S]=[y.y-_.y*E,y.z-_.z*E],[M,x]=[b*Math.cos(p)-S*Math.sin(p),(b*Math.sin(p)+S*Math.cos(p))*.7],T=4*E*(1-E)*Math.min(l*.17,60);return{x:s.x+(u.x*E+d.x*M+h.x*x)*l,y:s.y+(u.y*E+d.y*M+h.y*x)*l+(E>0&&E<1?T:0),z:s.z+(u.z*E+d.z*M+h.z*x)*l}}),f=l/c.long;for(let y=1;y<m.length;y++){let{parent:E}=c.growth.sites[y],[b,S,M,x]=[c.out[E],c.out[y],c.back[E],c.back[y]].map(T=>T*f);vl(m[E],m[y],l>190?2:1,.3,a,(T,I,A,D)=>this.bundle.put(T,I,[b+(S-b)*A,b+(S-b)*D,M+(x-M)*A,M+(x-M)*D],t+o,c.strong(y),a(),c.isMain[y]))}this.long.push(l),this.paths.push(c.main.map(y=>m[y]).reverse())}),this.bundle.sent()}place(t,e){let i=this.paths[t],s=se(e)*(i.length-1),r=Math.min(i.length-2,Math.floor(s)),[o,a,l]=[i[r],i[r+1],s-r];return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,z:o.z+(a.z-o.z)*l}}tell(t,e){fg(this.first+t,{long:this.long[t],tail:this.long[t],...e})}};var mg=(n,t,e)=>{let i=se(.5+(t-n)/(2*e));return Ht(t,n,i)-e*i*(1-i)},gg=n=>le((-n-170)/120)*(120*(wn(n*.013+4,1.3)-.5)+60*(wn(n*.041,7.7)-.5));function xg(n,t){let e=9e-4*n*n+46*(wn(n*.011+3.1,.5)-.5)+16*(wn(n*.043,8.2)-.5)-t,i=n+205+gg(t)+.1*t+90*(wn(t*.008+1.7,4.4)-.5)+30*(wn(t*.03,2.2)-.5)+le((-t-190)/110)*(110*(wn(n*.021+5,t*.012)-.5)+60*(wn(n*.06+2,t*.03)-.5))-170*le((-t-340)/220);return mg(e,i,60)}function vg(n,t){let e=-n-470+.3*Math.max(0,t-200)+120*(wn(t*.007+8,1.1)-.5)+34*(wn(t*.026,5.7)-.5);return mg(e,t+190+60*(wn(n*.01,3.3)-.5),70)}var bl=(n,t)=>Math.max(xg(n,t),vg(n,t));function ks(n,t){let[e,i]=[xg(n,t),vg(n,t)],s=Math.max(e,i);if(s<-90)return-40;let r=le((s-8)/150),o;if(e>=i){let a=le((n-190)/420);o=Ht(315*le((e+6)/330)**1.02,170*le(e/300),a);let l=le((e-40)/330);o+=760*Math.exp(-(((n+gg(t)*.8-300)/235)**2)-((t+640)/230)**2)*l,o+=340*Math.exp(-(((n-620)/230)**2)-((t+520)/260)**2)*l;let c=le((n+230)/80)*le((290-n)/120)*le((t+420)/90);o+=(Jo(n*.0052+4,t*.0052+7,6)-.3)*Ht(230,46,c)*r+(Jo(n*.013+1,t*.013+2,5)-.3)*Ht(60,170,le((-t-330)/150))*(1-c)*r}else o=105*le(i/260)*(.55+.9*wn(n*.004+9,t*.004))+(Jo(n*.007+4,t*.007+7,5)-.3)*70*r;return o+=(ug(n*.019,t*.019,5)-.47)*Ht(6,30,r),s<0?s*.42+o*.18:Math.max(o,.35+s*.05)}function Ml(n,t,e=3){return new G(ks(n-e,t)-ks(n+e,t),e*2,ks(n,t-e)-ks(n,t+e)).normalize()}var Ef={x:1500,near:660,far:-1050};function _g(n){let[t,e]=[430,330],i=new Float32Array(t*e*3),s=new Float32Array(t*e);for(let l=0,c=0;l<e;l++)for(let u=0;u<t;u++,c++){let h=u/(t-1)*2-1,d=Math.sign(h)*(.42*Math.abs(h)+.58*Math.abs(h)**2.4)*Ef.x,p=l/(e-1),g=p<.62?Ht(Ef.far,-330,p/.24>1?1:p/.24)+(p>.24?(p-.24)/.38*350:0):Ht(20,Ef.near,(p-.62)/.38);i[c*3]=d,i[c*3+1]=ks(d,g),i[c*3+2]=g}for(let l of n){let[c,u]=[6.2*l.size,11.5*l.size],h=46,d=Math.max(h+8,u+1.6*l.size),p=[];for(let g=0;g<e;g++)if(!(Math.abs(i[g*t*3+2]-l.z)>d))for(let _=0;_<t;_++)Math.abs(i[_*3]-l.x)<=d&&p.push(g*t+_);for(let g of p){let _=Math.hypot(i[g*3]-l.x,i[g*3+2]-l.z-1.6*l.size);_<u&&(i[g*3+1]=Ht(l.y+.1*l.size,i[g*3+1],le((_-c)/(u-c))))}for(let g of p){let[_,m,f]=[i[g*3]-l.x,i[g*3+1]-l.y-5,i[g*3+2]-l.z-8];if(Math.abs(_)>h||Math.abs(f)>h)continue;let y=_*_+m*m+f*f;s[g]+=80/(y+130)*Math.max(0,1-Math.sqrt(y)/h)}}let r=new Uint32Array((t-1)*(e-1)*6);for(let l=0,c=0;l<e-1;l++)for(let u=0;u<t-1;u++){let h=l*t+u;for(let d of[h,h+t,h+1,h+1,h+t,h+t+1])r[c++]=d}let o=new hn;o.setAttribute("position",new Xe(i,3)),o.setAttribute("warm",new Xe(s,1)),o.setIndex(new Xe(r,1)),o.computeVertexNormals();let a=new _e(o,new Ee({uniforms:{...Oe},vertexShader:"attribute float warm; varying vec3 p, n; varying float w; void main(){ p = position; n = normal; w = warm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p, n; varying float w; ${zi}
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
}`}));return a.frustumCulled=!1,a}function yg(n,t=7500){let e=[],i=[],s=[],r=gn(77);for(let h=0;h<5;h++){let[d,p,g]=[.1+h*.17,.42+h*.155,.235*(1-h*.175)],_=9,m=Array.from({length:_},(f,y)=>{let E=(y+h%2*.5)/_*Math.PI*2,b=g*(y%2?.68:1.1)*(.85+r()*.3);return[Math.cos(E)*b,d-(y%2?0:.035)+r()*.02,Math.sin(E)*b]});for(let f=0;f<_;f++){let[y,E]=[m[f],m[(f+1)%_]];e.push(...y,0,p,0,...E);for(let b of[y,[(y[0]+E[0])/2,0,(y[2]+E[2])/2],E]){let S=Math.hypot(b[0],b[2])||1;i.push(b[0]/S*.85,.5,b[2]/S*.85)}s.push(.5,1,.5)}}let o=new ni;o.setAttribute("position",new Qt(e,3)),o.setAttribute("normal",new Qt(i,3)),o.setAttribute("tone",new Qt(s,1));let a=[],l=gn(31);for(let h=0;a.length<t&&h<t*14;h++){let d=l()*2-1,p=Math.sign(d)*Math.abs(d)**1.2*1e3,g=Ht(640,-760,l()**.9);if(bl(p,g)<6)continue;let _=ks(p,g);_<7||_>560||wn(p*.013+40,g*.013)<.4+l()*.16||Ml(p,g).y<.45||n.some(m=>Math.hypot(m.x-p,(m.z-g)*(g>m.z?.55:1))<24)||a.push(p,_-1.2,g,9+l()**2*15)}o.setAttribute("spot",new Mi(new Float32Array(a),4)),o.instanceCount=a.length/4;let c=o.instanceCount,u=new _e(o,new Ee({uniforms:{...Oe},side:Cn,vertexShader:`attribute vec4 spot; attribute float tone; varying vec3 p, n; varying float t; uniform float time;
void main(){
  float a = fract(sin(spot.x * 12.98 + spot.z * 4.1) * 43758.5) * 6.283, c = cos(a), s = sin(a);
  vec3 q = position; q.xz = mat2(c, -s, s, c) * q.xz; n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  q *= vec3(spot.w * 1.05, spot.w, spot.w * 1.05);
  q.x += q.y * q.y * .0016 * (1.6 + sin(time * 1.7 + spot.x * .02) + .5 * sin(time * 4.1 + spot.z));
  p = q + spot.xyz; t = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:`varying vec3 p, n; varying float t; ${zi}
void main(){
  vec3 N = normalize(n);
  float ragged = texture2D(noise, vec2(p.x + p.z, p.y) * .09).r;
  vec3 col = mix(vec3(.020,.034,.028), vec3(.050,.074,.052), ragged) * (.35 + t * .9);
  gl_FragColor = vec4(col * fallsOn(p, N, .25) * 1.4 + shines(p, N, 9.) * .012 * ragged, 1.);
}`}));return u.frustumCulled=!1,u.userData.thin=h=>o.instanceCount=Math.floor(c*h),u}var Xr={mirror:{value:null},mirrorBy:{value:new Gt},heights:{value:null},sky:{value:null},skyBy:{value:new Gt}};function bg(){let t=new Float32Array(65536);for(let r=0;r<256;r++)for(let o=0;o<256;o++)t[r*256+o]=ks(((o+.5)/256-.5)*2400,(r+.5)/256*1500-700);let e=new ti(t,256,256,Ja,mn),i=new Uint16Array(256*256);for(let r=0;r<t.length;r++)i[r]=Uo.toHalfFloat(se(t[r],-60,900));e.image.data=i,e.magFilter=e.minFilter=Qe,e.needsUpdate=!0,Xr.heights.value=e;let s=new _e(new Si(9e3,9e3,1,1).rotateX(-Math.PI/2),new Ee({uniforms:{...Oe,...Xr},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p; ${zi}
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
}`}));return s.frustumCulled=!1,s}var W2=2.2,zs=gn(2140),wl=(n,t,e=W2)=>({x:n,z:t,y:ks(n,t+3)+.4,size:e,turn:0,luck:zs()}),Sl=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),ee=[wl(120,-246),wl(-70,-24)],lu=0;function Af(n,t,e,i){for(let s=0;s<9e3&&n>0;s++){let r=e();!i(r)||ee.some(o=>Sl(r,o)<t||Math.hypot(r.x-o.x,(r.z-o.z)*.6)<31)||(ee.push(r),n--)}}Af(34,57,()=>wl(-205+zs()*420,30-zs()*350),n=>bl(n.x,n.z)>7&&n.y>3.5&&n.y<312&&Ml(n.x,n.z,8).z>.22&&(n.x<150||n.y<250));lu=ee.length;Af(60,50,()=>wl(210+zs()*620,560-zs()*760,2),n=>bl(n.x,n.z)>6&&n.y<190&&Ml(n.x,n.z,8).y>.5);Af(75,46,()=>wl(-960+zs()*560,620-zs()*800,2),n=>bl(n.x,n.z)>6&&n.y<150&&Ml(n.x,n.z,8).y>.6);for(let[n,t]of[[-208,592],[-92,470],[44,330],[196,430],[-24,176],[-360,210],[-196,318],[330,250],[96,545],[-372,-30],[150,160],[-300,452]])ee.push({x:n,z:t,y:0,size:2.1,turn:(zs()-.5)*1.5,luck:zs(),isBoat:!0});var Rf=({x:n,y:t,z:e,size:i,isBoat:s})=>s?{x:n,y:3,z:e}:{x:n+2.1*i,y:t+1.4*i,z:e+5.2*i},Yr=[];for(let n=0;n<ee.length;n++)for(let t=n+1;t<ee.length;t++){let e=Sl(ee[n],ee[t]);e>(t<lu?128:ee[t].isBoat?250:175)||ee.some((i,s)=>s!==n&&s!==t&&Sl(ee[n],i)**2+Sl(ee[t],i)**2<e**2)||Yr.push([n,t])}var q2=(n,t)=>ee.map((e,i)=>[e,i]).filter(([e,i])=>i>=n&&i<t&&e.y<30).map(([,e])=>e),[Mg,Sg,wg]=[q2(0,lu),ee.map((n,t)=>t).filter(n=>n>=lu&&ee[n].x>0),ee.map((n,t)=>t).filter(n=>ee[n].x<-400)];function Cf(n,t,e,i){let s=n.flatMap(o=>t.map(a=>[o,a,Sl(ee[o],ee[a])])).filter(([,,o])=>o<i).sort((o,a)=>o[2]-a[2]),r=new Set;for(let[o,a]of s){if(e===0)break;r.has(o)||r.has(a)||Yr.some(([l,c])=>l===o&&c===a||l===a&&c===o)||(r.add(o).add(a),Yr.push([o,a]),e--)}}Cf(Mg,wg,5,620);Cf(Sg,wg,5,1100);Cf(Mg,Sg.filter(n=>ee[n].y<40),3,420);var Re=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),vt=(n,t,e)=>n+(t-n)*e,yr=n=>(n=Re(n))*n*(3-2*n),It=(n,t,e)=>yr((e-n)/(t-n)),fe=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),un=Math.PI*2;function Al(n){let t=(Math.floor(n*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var J=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((n,t)=>[n,t])),KR=Object.keys(J).length,Ig=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ft=Object.fromEntries(Ig.map((n,t)=>[n,t])),X2={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Y2={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Z2={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},mira:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},$2=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],If=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],J2=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],K2=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],ls=(n,t)=>n[Math.floor(t*n.length)%n.length];function j2(n,t){let e=Al(n+11),i=ls(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=ls(["none","none","flat","beanie","none","hat","flat","none","beanie"],e()),r=!t&&e()<.2,o={skin:ls($2,e()),coat:ls(If,e()),legs:ls(J2,e()),accent:ls(If,e()),hair:r?"#e9e2d6":ls(K2,e()),trim:ls(If,e()),shoe:ls(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:vt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:i,hem:i==="jacket"?.78:i==="dress"?.06+e()*.3:.28+e()*.35,flare:i==="jacket"?.03:.05+e()*.09,head:s,hair:ls(["short","bob","bun","long","curls","short"],e()),beard:!t&&i!=="dress"&&s!=="hat"&&e()<.3?.4+e()*.6:0,scarf:e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:i==="dress"&&e()<.25,bands:i==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function Q2({who:n,seed:t=1,child:e=!1,height:i,look:s={},colors:r={},props:o=!0}){let a=n?Z2[n]:j2(t,e);if(!a)throw new Error(`Nobody here is called ${n}`);let l={...X2,...a,...s,child:e};return i&&(l.height=i),o||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...Y2,...a.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(n?n.length*13+n.charCodeAt(0):0),l}function tM(n){let t=n.height,e=n.child?Re((1.5-t)/.5):0,i=vt(.136,.121,e),s=t-i*2,r=s*vt(.606,.575,e),o=s*vt(.958,.945,e),a=t/1.68,l=vt(.158,.142,e)*n.wide*vt(1,a,.8),c=(o-r)*vt(.55,.6,e),u=c*.86,h=1+n.belly*.1,d=[l+c*.16*h,o-.03-c*.985,-.02],p=[d[0]+u*.03,d[1]-u*.985,d[2]+u*.15],g=([E,b,S])=>[-E,b,S],_=.078*vt(1,a,.7)*(1+n.belly*.2),m=.07*vt(1,a,.6),f=vt(m,r,.515),y=[];y[J.pelvis]=[0,r+.03*a,0],y[J.spine]=[0,vt(r,o,.3),-.01],y[J.chest]=[0,vt(r,o,.62),-.015],y[J.neck]=[0,o+.01,-.012],y[J.head]=[0,s+.03*a,0],y[J.armL]=[l,o-.03,-.012],y[J.foreL]=d,y[J.handL]=p,y[J.armR]=g(y[J.armL]),y[J.foreR]=g(d),y[J.handR]=g(p),y[J.legL]=[_,r,0],y[J.shinL]=[_,f,.012],y[J.footL]=[_,m,-.01],y[J.legR]=g(y[J.legL]),y[J.shinR]=g(y[J.shinL]),y[J.footR]=g(y[J.footL]);for(let E of["skirtF","skirtB","skirtL","skirtR"])y[J[E]]=[0,r+.03*a,0];return y[J.skirtF2]=[0,f,.09],y[J.skirtB2]=[0,f,-.09],y[J.tail]=[.05*a,o+.02,.1*a],y[J.tail2]=[.06*a,o-.17*a,.13*a],y[J.lamp]=[0,0,0],y[J.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:i,top:s,hip:r,shoulder:o,sw:l,arm:c,fore:u,hx:_,ankle:m,knee:f,thigh:r-f,shin:f-m,wide:n.garment==="jacket"||n.garment==="shirt"?.05+n.belly*.08:.06+n.flare*1.6+n.belly*.08}}var Nf=class{constructor(t,e){this.detail=t,this.random=Al(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:i,paint:s,bind:r,flip:o=!1,open:a=!1,rough:l=.0016,from:c=0,to:u=un}){let h=Array.isArray(e)?e:Array.from({length:e+1},(E,b)=>b/e),d=a?t+1:t,p=this.points.length/3,g=[];for(let E of h)for(let b=0;b<d;b++)g.push(i(c+(u-c)*b/t,E,b,t));let _=[];for(let E=0;E+1<h.length;E++)for(let b=0;b<t;b++){let S=E*d+b,M=E*d+(b+1)%d,x=S+d,T=M+d,I=(b+E)%2?[S,M,x,M,T,x]:[S,M,T,S,T,x];_.push(...o?I.reverse():I)}let m=()=>{let E=g.map(()=>[0,0,0]);for(let b=0;b<_.length;b+=3){let[S,M,x]=[g[_[b]],g[_[b+1]],g[_[b+2]]],[T,I,A,D,P,N]=[M[0]-S[0],M[1]-S[1],M[2]-S[2],x[0]-S[0],x[1]-S[1],x[2]-S[2]],L=[I*N-A*P,A*D-T*N,T*P-I*D];for(let k=0;k<3;k++)for(let q=0;q<3;q++)E[_[b+k]][q]+=L[q]}for(let b of E){let S=Math.hypot(...b)||1;for(let M=0;M<3;M++)b[M]/=S}return E},f=m();l>0&&(g.forEach((E,b)=>{let S=g[b+(b%d===d-1?-1:1)],M=(this.random()-.5)*2*l*Re(Math.hypot(S[0]-E[0],S[1]-E[1],S[2]-E[2])/.009);for(let x=0;x<3;x++)E[x]+=f[b][x]*M}),f=m());let y=0;for(let E of h)for(let b=0;b<d;b++,y++){let S=c+(u-c)*b/t,[M,x=1,T=0]=s(S,E,g[y]);this.points.push(...g[y]),this.normals.push(...f[y]),this.slots.push(M),this.shades.push(x),this.warms.push(T);let I=r(g[y],S,E).filter(([,D])=>D>.004).sort((D,P)=>P[1]-D[1]).slice(0,4),A=I.reduce((D,[,P])=>D+P,0)||1;for(let D=0;D<4;D++)this.bones.push(I[D]?.[0]??0),this.weights.push((I[D]?.[1]??0)/A)}for(let E of _)this.index.push(p+E)}ball(t,e,{cols:i=12,rows:s=8,paint:r,bind:o,turn:a,rough:l}){let c=a?new _n().setFromEuler(new bi(...a)):void 0,u=new G;this.net({cols:this.count(i,5),rows:this.count(s,3),paint:r,bind:o,rough:l,at:(h,d)=>{let p=.02+d*(Math.PI-.04);return u.set(Math.sin(h)*Math.sin(p)*e[0],-Math.cos(p)*e[1],Math.cos(h)*Math.sin(p)*e[2]),c&&u.applyQuaternion(c),[t[0]+u.x,t[1]+u.y,t[2]+u.z]}})}tube(t,{cols:e=12,rows:i,paint:s,bind:r,flat:o=1,rough:a,shape:l,inside:c=!1}){let u=Vs(t.map(m=>[m[0],m[1],m[2],m[3],m[4]??1])),[h,d,p,g,_]=[new G,new G,new G,[],[]];this.net({cols:this.count(e,4),rows:i??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!c,at:(m,f)=>{u(f,g),u(Math.min(1,f+.01),_);let y=u(Math.max(0,f-.01),[]);h.set(_[0]-y[0],_[1]-y[1],_[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(h.x)>.9&&d.set(0,1,0),d.addScaledVector(h,-d.dot(h)).normalize(),p.crossVectors(h,d);let E=g[3],b=l?l(m,f):1,[S,M]=[Math.sin(m)*E*b,Math.cos(m)*E*g[4]*o*b];return[g[0]+d.x*S+p.x*M,g[1]+d.y*S+p.y*M,g[2]+d.z*S+p.z*M]}})}patch(t,[e,i],[s,r],{lift:o=.006,cols:a=6,rows:l=6,paint:c,bind:u,round:h=0}){let[d,p]=[this.count(a,2)+2,this.count(l,2)+2],g=.01,_=(f,y)=>Re((f-1)/(y-2)),m=(f,y,E)=>{let b=vt(e,i,f),S=vt(s,r,y);h&&(b=vt(b,(e+i)/2,h*(1-y)**4));let M=t(b,S),[x,T]=[t(b+g,S),t(b,S+g)],[I,A,D,P,N,L]=[x[0]-M[0],x[1]-M[1],x[2]-M[2],T[0]-M[0],T[1]-M[1],T[2]-M[2]],k=[A*L-D*N,D*P-I*L,I*N-A*P],q=Math.hypot(...k)||1;return M.map((V,U)=>V+k[U]/q*E)};this.net({cols:d,rows:p,open:!0,from:0,to:1,paint:c,bind:u,rough:6e-4,at:(f,y)=>{let[E,b]=[Math.round(f*d),Math.round(y*p)],S=E===0||b===0||E===d||b===p;return m(_(E,d),_(b,p),S?-.004:o)}})}};function Vs(n){let t=n.length-1;return(e,i=[])=>{let s=Re(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,l,c,u]=[n[Math.max(0,r-1)],n[r],n[r+1],n[Math.min(t,r+2)]];for(let h=0;h<l.length;h++)i[h]=.5*(2*l[h]+(c[h]-a[h])*o+(2*a[h]-5*l[h]+4*c[h]-u[h])*o*o+(3*l[h]-a[h]-3*c[h]+u[h])*o*o*o);return i}}function eM(n,t){let e=new Nf(t,n.seed),i=tM(n),{at:s,k:r,hip:o,shoulder:a,knee:l,ankle:c,top:u,skull:h,sw:d,arm:p,fore:g}=i,_=t>.6,m=Al(n.seed+3),f=n.garment==="coat"||n.garment==="dress"||n.garment==="cloak",y=vt(1,r,.75)*vt(1,n.wide,.7),E=(O,B=1,w=0)=>()=>[O,B,w],b=(...O)=>()=>O.map(B=>[B,1/O.length]),S=Math.max(.03,n.hem*o),M=vt(o,a,.7),x=vt(o,a,.36),T=n.belly,I=n.hunch,A=n.garment==="dress"?.93:1,D=n.flare*(f?1.6:1),P=[o+.02,.158+T*.035+D*.35,.122+T*.07+D*.25,.128+T*.02+D*.3,.2],N=[...f?[[S,.165+D,.15+D*.8,.155+D,1],[vt(S,o,.45),.162+D*.75+T*.02,.14+D*.6+T*.035,.148+D*.7,.75]]:[[S,.163+D+T*.03,.128+D+T*.06,.132+D+T*.02,.35]],P,[x,(.138+T*.066)*A,.108+T*.105,.098+T*.01+I*.02,.05],[M,.158+T*.022,.118+T*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+T*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([O,B,w,v,C])=>[O,B*y*(O>M-.01?d/(.158*y):1),w*y,v*y,C]),L=Vs(N),k=[5+Math.floor(m()*3),8+Math.floor(m()*4),m()*9,m()*9],q=O=>.55*Math.sin(k[0]*O+k[2])+.45*Math.sin(k[1]*O+k[3]+Math.sin(O)*1.3),V=[],U=(O,B,w=1)=>{L(B,V);let[v,C,H,z,K]=V,[nt,Z]=[Math.sin(O),Math.cos(O)],$=.86,rt=w*(1+K*(n.garment==="dress"?.1:f?.07:.05)*q(O));return[Math.sign(nt)*Math.abs(nt)**$*C*rt,v+(f?K*.012*q(O+.4):0),Math.sign(Z)*Math.abs(Z)**$*(Z>0?H:z)*rt-.006-I*.012*It(x,M,v)]},X=O=>{let[B,w]=[0,1];for(let v=0;v<18;v++)L((B+w)/2,V)[0]<O?B=(B+w)/2:w=(B+w)/2;return B},et=(O,B)=>{let w=O[1],v=It(vt(o,a,.42),vt(o,a,.75),w),C=It(o+.02,vt(o,a,.36),w)-v,H=It(a-.005,a+.05,w)*.7,z=It(o+.07*r,o-.1*r,w)*(f?1:.8),K=It(l+.1*r,l-.07*r,w),[nt,Z]=[Math.sin(B)**2,Math.cos(B)],$=Z>0?Z*Z:0,rt=Z<0?Z*Z:0;return[[J.neck,H],[J.chest,v-H],[J.spine,C],[J.pelvis,Math.max(0,1-v-C)*(1-z)],[J.skirtF,z*$*(1-K)],[J.skirtB,z*rt*(1-K)],[dt(B)?J.skirtL:J.skirtR,z*nt*(1-K*.88)],[J.skirtF2,z*K*($+(Z>0?nt*.88:0))],[J.skirtB2,z*K*(rt+(Z>0?0:nt*.88))]]},dt=O=>Math.sin(O)>=0,gt=(O,B)=>1-.2*Math.abs(Math.sin(O))**3*It(o-.1,o+.1,B)*It(a,M,B),Lt=N.length,j=ft.coat,pt=n.belt?[X(x-.022*r),X(x+.022*r)]:[2,2],yt=O=>{if(!n.bands)return!1;let B=(O-S)/r;return B>.045&&B<.075||B>.095&&B<.16||B>.18&&B<.195},Ut=[];if(n.bands)for(let O of[.045,.075,.095,.16,.18,.195])Ut.push(X(S+O*r)-.002,X(S+O*r)+.002);if(n.piping)for(let O of[.018,.038])Ut.push(X(S+O*r)-.002,X(S+O*r)+.002);let St=Array.from({length:e.count(f?26:20,8)+1},(O,B,w)=>B/e.count(f?26:20,8)),Yt=[...new Set([...St,..._?Ut:[]])].filter(O=>O>=0&&O<=1).sort((O,B)=>O-B);e.net({cols:e.count(44,9),rows:Yt,at:(O,B)=>U(O,B),bind:et,rough:.0022*r,paint:(O,B,w)=>{let v=w[1],C=gt(O,v)*(.8+.2*It(S,S+.45*r,v))*(1-.3*rn(q(O))*It(o+.05,S,v));if(yt(v-(f?.012*q(O+.4):0)))return[ft.trim,C];let H=v-S-.012*q(O+.4)*(f?1:0);return n.piping&&H>.018*r&&H<.038*r?[ft.trim,C]:[j,C]}});function rn(O){return Re(-O)}t>.15&&e.net({cols:e.count(28,8),rows:_?2:1,flip:!0,rough:0,at:(O,B)=>{let w=U(O,B*.16,.965);return B===0?U(O,0,1):w},bind:et,paint:(O,B)=>[ft.lining,.9-B*.5]});let Bt=(O,B,w,v,C)=>e.patch(U,[w,v],[X(O),X(B)],{bind:et,...C});if((_||n.belt)&&n.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:et,at:(O,B)=>U(O,vt(pt[0],pt[1],B),B===0||B===1?.99:_?1.085:1.12),paint:E(n.garment==="dress"?ft.accent:ft.trim,.95)}),_){if(n.garment==="coat"||n.garment==="jacket"){Bt(S+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:E(ft.coat,1.06)});for(let O=0;O<(n.buttons?5:4);O++){let B=U(.085,X(vt(o-.02,a-.07*r,O/(n.buttons?4:3))));e.ball([B[0],B[1],B[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(B,.05),paint:E(n.buttons?ft.metal:ft.trim,1.1)})}if(n.buttons)for(let O=0;O<5;O++){let B=U(-.42,X(vt(o-.02,a-.07*r,O/4)));e.ball([B[0],B[1],B[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(B,-.4),paint:E(ft.metal,1.1)})}}if(n.pockets){for(let O of[1,-1]){let B=f?o-.1*r:o-.075*r;Bt(B-.02*r,B+.095*r,O*.42,O*1,{lift:.009,paint:(w,v)=>[ft.coat,v>.8?.8:1.05],round:.12}),Bt(B+.075*r,B+.1*r,O*.4,O*1.02,{lift:.013,rows:2,paint:E(ft.trim,1)})}f||Bt(M-.06*r,M+.03*r,.45,.86,{lift:.008,paint:E(ft.coat,1.06)})}}if(n.apron){let O=f?Math.max(S+.1,o*.35):o*.56,B=f?U:(H,z)=>{let K=vt(O,a-.08*r,z),nt=U(H,X(Math.max(K,S))),Z=Re((o+.06-K)/(o*.5));return[nt[0]*(1+Z*.06),K,nt[2]+.012+Z*.012*(1+Math.sin(H*7))-Z*Z*.03]},w=(H,z)=>vt(.52,1.18,It(.78,.66,z))*(H*2-1),v=e.count(16,4)+2,C=e.count(20,5)+2;if(e.net({cols:v,rows:C,open:!0,from:0,to:1,rough:.001,bind:(H,z,K)=>et(H,w(z,K)),at:(H,z)=>{let[K,nt]=[Re((H*v-1)/(v-2)),Re((z*C-1)/(C-2))],Z=H===0||H===1||z===0||z===1,$=B(w(K,nt),f?vt(X(O),X(M+.02),nt):nt),rt=Math.hypot($[0],$[2])||1,ot=Z?-.004:.012;return[$[0]+$[0]/rt*ot,$[1],$[2]+$[2]/rt*ot]},paint:(H,z)=>[ft.apron,(.9+.12*z)*(Math.abs(H-.5)>.47?.92:1)]}),_){f||e.net({cols:30,rows:[0,.3,.7,1],bind:et,at:(H,z)=>{let K=U(H,X(x+(z-.5)*.028*r+.005),z===0||z===1?1:1.075);return[K[0],K[1],K[2]+.004]},paint:E(ft.apron,.82)});for(let H of[1,-1])e.tube([0,.35,.7,1].map(z=>{let K=vt(a-.09*r,a+.03*r,z),nt=U(H*vt(.5,1.7,z),X(K));return[nt[0]*1.03,nt[1]+.006,nt[2]+.012*(1-z),.0085,.6]}),{cols:6,bind:he(J.chest),paint:E(ft.apron,.85)})}}function he(O){return()=>[[O,1]]}let Le=.062*y*(1+T*.25),ae=n.garment==="dress";for(let O of[1,-1]){let[B,w,v]=O>0?[J.legL,J.shinL,J.footL]:[J.legR,J.shinR,J.footR],C=i.hx*O,H=$=>{let rt=It(l+.05*r,l-.05*r,$[1]);return[[B,1-rt],[w,rt]]},z=ae?.7:1;e.tube([[C,o-.01,0,Le*1.12],[C,vt(o,l,.5),.004,Le*1.02*z],[C,l,.012,Le*.9*z],[C,vt(l,c,.5),-.004,Le*.86*z],[C,c+.01,-.012,Le*(ae?.6:.88)]],{cols:13,rows:e.count(12,5),bind:H,paint:($,rt)=>[ft.legs,.72+.28*rt-(rt>.97?.3:0)],rough:.002});let K=.95*vt(1,r,.85),nt=Vs([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[v,1]],rough:.001,flip:!0,at:($,rt)=>{nt(rt,Z);let[ot,F]=[Math.sin($),Math.cos($)],it=rt>.4?.008*It(.4,1,rt):0;return[C+ot*Z[1]*K*(F<0?1.04:.95)+O*.012*It(.3,1,rt),(F>0?Z[2]*F**.8*K+.02:.02+F*.02)+it,(Z[0]+.004)*K]},paint:($,rt,ot)=>[ft.shoe,ot[1]<.016?.55:.95+.12*fe(rt,.85,.12)]}),e.tube([[C,c+.045*r,-.012,.045*K],[C,c+.01,-.01,.043*K],[C,.03,-.004,.036*K]],{cols:11,rows:_?3:[0,1],bind:()=>[[v,1]],paint:E(ft.shoe,.9)})}let je=n.sleeves==="rolled",Ne=n.sleeves==="wide"?1:n.garment==="cloak"?.7:0;for(let O of[1,-1]){let[B,w,v]=O>0?[J.armL,J.foreL,J.handL]:[J.armR,J.foreR,J.handR],[C,H,z]=[s[B],s[w],s[v]],K=.05*y*(1+T*.12)*(n.shawl||n.garment==="cloak"?.86:1),nt=(ht,mt,_t)=>ht.map((Ot,ut)=>vt(Ot,mt[ut],_t)),Z=ht=>{let mt=It(H[1]+.045*r,H[1]-.045*r,ht[1]);return[[B,1-mt],[w,mt]]},rt=[[...[C[0]-O*.05*r,C[1]+.014*r,C[2]],.004],[C[0]-O*.026*r,C[1]-.004*r,C[2],K*.86,1.2],[...nt(C,H,.13),K*1.12,1.16],[...nt(C,H,.55),K*1.04,1.08],[...H,K*.96],...je?[[...nt(H,z,.1),K*1.08]]:[[...nt(H,z,.5),K*vt(.92,1.1,Ne),vt(1,1.25,Ne)],[...nt(H,z,.93),K*vt(.84,1.25,Ne),vt(1,1.6,Ne)]]];e.tube(rt,{cols:13,rows:e.count(18,6),bind:Z,rough:.002,paint:(ht,mt)=>[ft.coat,(.86+.16*It(0,.4,mt))*(Math.sin(ht)*O<-.3?.82:1)*(je&&mt>.93?1.12:1)]});let ot=rt[rt.length-1];if(_){let ht=je?nt(H,z,.02):nt(H,z,.78),mt=n.cuffs||n.piping||n.bands?ft.trim:ft.coat;(!Ne||n.bands)&&e.tube([[...ht,ot[3]*.985],[...nt(ht,ot.slice(0,3),.1),ot[3]*1.1],[...nt(ht,ot.slice(0,3),.95),ot[3]*1.1],[...nt(ht,ot.slice(0,3),1.04),ot[3]*.9]].map(_t=>[..._t,ot[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:E(je?ft.coat:mt,1.05),rough:8e-4}),e.tube([[...ot.slice(0,3),ot[3]*.98,ot[4]??1],[...nt(ot.slice(0,3),H,.06),ot[3]*.8,ot[4]??1],[...nt(ot.slice(0,3),H,.2),.002]],{cols:13,rows:3,bind:Z,paint:E(ft.lining,.8),rough:0,inside:!0})}e.tube([[...nt(H,z,je?.02:.6),.034*y*(je?1.05:1)],[...nt(H,z,.6),.032*y],[...z,.0235*y],[z[0],z[1]-.014,z[2]+.002,.024*y]],{cols:10,rows:_?4:[0,1],bind:he(w),paint:E(ft.skin,.96)});let F=1*vt(1,r,.75),it=-O,ct=[[z[0],z[1]+.012,z[2],.021*F,1.05],[z[0],z[1]-.024*F,z[2]+.004,.0205*F,1.75],[z[0]+it*.002,z[1]-.06*F,z[2]+.008,.019*F,2.05],[z[0]+it*.012*F,z[1]-.094*F,z[2]+.012,.0165*F,2],[z[0]+it*.028*F,z[1]-.122*F,z[2]+.012,.0125*F,1.95],[z[0]+it*.036*F,z[1]-.132*F,z[2]+.012,.003,1.6]];e.tube(ct,{cols:14,rows:e.count(12,4),bind:he(v),rough:8e-4,paint:(ht,mt)=>[ft.skin,1-.1*It(.5,1,mt)*(.5+.5*Math.cos(Math.cos(ht)*9)),.25*It(.6,1,mt)]}),_&&e.tube([[z[0]+it*.004,z[1]-.018*F,z[2]+.02*F,.012*F],[z[0]+it*.012*F,z[1]-.045*F,z[2]+.041*F,.0125*F],[z[0]+it*.022*F,z[1]-.072*F,z[2]+.047*F,.01*F],[z[0]+it*.026*F,z[1]-.082*F,z[2]+.046*F,.002]],{cols:8,rows:7,bind:he(v),paint:E(ft.skin,.98),rough:5e-4})}let Kt=[0,u+h*.98,.012*r],Pe=h*.76,dn=h*.86,pe=he(J.head),Nn=n.child,on=(O,B,w=0,v=1)=>{let C=Math.sqrt(Math.max(0,1-Math.abs(B)**2.25)),H=Math.cos(O),z=Math.sin(O),K=Math.atan2(z,H),nt=vt(Nn?.86:.74,1,It(-1,.05,B)),Z=z*Pe*C*nt,$=H*dn*C*(H>0?vt(.93,1,It(-1,-.2,B)):vt(.72,1.06,It(-.9,.2,B)));if(v&&H>0){let ot=fe(K,0,.17)*(B<-.16?It(-.27,-.16,B):It(.3,-.16,B))*h*(Nn?.13:.235),F=(fe(K,.4,.2)+fe(K,-.4,.2))*fe(B,.02,.12)*h*.014,it=fe(K,0,.75)*fe(B,.27,.09)*h*.045,ct=fe(K,0,.3)*(fe(B,-.43,.05)-.8*fe(B,-.5,.03)+fe(B,-.56,.05))*h*.028,ht=fe(K,0,.4)*fe(B,-.8,.16)*h*.07,mt=(fe(K,.72,.3)+fe(K,-.72,.3))*fe(B,-.2,.2)*h*.03;$+=ot+it+ht+ct-F+mt*.6,Z+=Math.sign(z)*mt}let rt=Math.hypot(Z/Pe,$/dn,B)||1;return[Kt[0]+Z+Z/Pe/rt*w,Kt[1]+B*h+B/rt*w,Kt[2]+$+$/dn/rt*w]},Xn=O=>O-.6*Math.sin(O),Y=(O,B=1)=>Array.from({length:O+1},(w,v)=>-Math.cos((.02+v/O*(1-.03))*Math.PI)*B);if(e.net({cols:e.count(48,9),rows:Y(_?e.count(44,8):e.count(18,6)),rough:3e-4,bind:pe,at:(O,B)=>on(Xn(O),B),paint:(O,B)=>{let w=Xn(O),v=Math.atan2(Math.sin(w),Math.cos(w)),C=(fe(v,.4,.17)+fe(v,-.4,.17))*fe(B,.075,.075),H=_?fe(v,0,.19)*fe(B,-.5,.03):0,z=(fe(v,.62,.28)+fe(v,-.62,.28))*fe(B,-.2,.17);return[ft.skin,1-C*.2-H*.4-.22*It(-.6,-1,B),z*.62+C*.3+.1+fe(v,0,.16)*fe(B,-.14,.1)*.5+H*.7]}}),_)for(let O of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([w,v,C])=>[...on(O*w,v,3e-4),.0021*C*h/.13]),{cols:6,rows:10,bind:pe,paint:E(ft.skin,.2),rough:0});let B=n.moustache||n.beard?1.7:1;(!n.glasses||B>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([w,v,C])=>[...on(O*w,v,5e-4),.0031*B*C*h/.13,1.2]),{cols:6,rows:9,bind:pe,paint:E(ft.hair,.9),rough:0})}if(e.tube([[0,u+h*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:_?4:[0,1],bind:O=>[[J.neck,.6],[O[1]>a+.05?J.head:J.chest,.4]],paint:(O,B)=>[ft.skin,.72+.1*B]}),_&&!["bob","long"].includes(n.hair))for(let O of[1,-1]){let B=on(O*1.62,0,.004);e.ball(B,[h*.07,h*.2,h*.13],{cols:9,rows:7,turn:[.12,O*-.35,O*.12],bind:pe,paint:(w,v)=>[ft.skin,.9,.5],rough:4e-4}),n.earrings&&e.ball([B[0]+O*.006,B[1]-h*.33,B[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:pe,paint:E(ft.trim,1.15),rough:0})}let An=(O,B,w,{rows:v=36,cols:C=56,paint:H,bind:z=pe,low:K=-1,move:nt,rough:Z=.0018}={})=>{let $=e.count(v,8),rt=ot=>_?ot-.42*Math.sin(ot):ot;e.net({cols:e.count(C,9),rows:Y($).map(ot=>Math.max(K,ot)),rough:Z*(_?1:.5),bind:z,at:(ot,F)=>{ot=rt(ot);let it=Math.atan2(Math.sin(ot),Math.cos(ot)),ct=O(it,F),ht=on(ot,F,vt(-.018,typeof B=="function"?B(it,F):B,ct),0);return nt?nt(ht,it,F):ht},paint:H?(ot,F)=>(ot=rt(ot),H(Math.atan2(Math.sin(ot),Math.cos(ot)),F)):(ot,F)=>[w,.86+.16*It(-.2,.9,F)+.06*Math.sin(ot*13)]})},ze=(O,B)=>{let w=Math.sin(O)*Math.sqrt(Math.max(0,1-B*B));return Math.abs(w)<.035?-1.6:Math.sin(Math.abs(w)*34+B*2)},He=(O,B=11)=>.0026*Math.sin(O*B+1.3*Math.sin(O*3))*(_?1:0);if(n.hair!=="none"||n.head==="none"){let O=n.hair==="none"?"short":n.hair,B=["cap","flat","beanie","hat","toque"].includes(n.head)?.55:1;if(O==="short"&&An((w,v)=>{let C=Math.abs(w),H=C<.95?.44+.1*Math.sin(w*1.5+.6):C<1.42?vt(.42,-.16,It(.95,1.3,C)):C<1.85?.2:vt(0,-.62,It(1.85,2.3,C));return It(H-.05,H+.09,v)},(w,v)=>h*B*(.11+.12*It(.2,.8,v)+.1*fe(w,.45,.9)*fe(v,.66,.26))+(_?.0042*Math.sin(w*7+v*6)*It(.98,.7,v)*It(.1,.5,v+Math.abs(w)*.3):0),ft.hair,{rows:42,move:(w,v,C)=>[w[0]+.01*It(.3,1,C),w[1],w[2]],paint:(w,v)=>[ft.hair,.88+.1*It(0,.9,v)+.12*Math.sin(w*7+v*6)*It(.98,.7,v)]}),O==="bob"||O==="long"){let w=O==="bob"?-.72:-1;An((v,C)=>{let H=Math.abs(v),z=H<.78?.36:vt(.36,-1.2,It(.78,.98,H));return It(z-.03,z+.07,C)},(v,C)=>h*(B*.12+.1*It(.5,-.5,C)+.05)+He(v,14),ft.hair,{rows:40,low:w,move:(v,C,H)=>{let z=It(.55,.95,Math.abs(C)),K=It(0,-1,H)*z,nt=O==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,H)**2)),$=vt(1,Re(.95/Z,1,O==="bob"?2.4:2.1),K);return[v[0]*$,v[1]-K*h*nt,(v[2]-Kt[2])*$+Kt[2]-K*(O==="bob"?0:.012)]},paint:(v,C)=>[ft.hair,.9+.3*fe(C,.42,.13)+.08*Math.sin(v*14)-(C<-.93?.4:0)]})}O==="bun"&&(An((w,v)=>{let C=Math.abs(w),H=C<1.25?vt(.5,.2,It(0,1.2,C)):vt(.1,-.5,It(1.25,2.2,C));return It(H-.05,H+.1,v)},(w,v)=>h*(.1+.05*fe(v,.55,.3))*B+(_?.003*ze(w,v):0),ft.hair,{rows:44,rough:8e-4,paint:(w,v)=>[ft.hair,.9+.09*ze(w,v)]}),e.ball([0,Kt[1]+h*.62,Kt[2]-dn*1.12],[h*.42,h*.38,h*.36],{cols:14,rows:9,turn:[.5,0,0],bind:pe,paint:(w,v)=>[ft.hair,.9+.12*Math.sin(w*3+v*9)]}),_&&e.tube([[-.05*r,Kt[1]+h*.8,Kt[2]-dn*1.2,.002],[-.045*r,Kt[1]+h*.78,Kt[2]-dn*1.2,.004],[.06*r,Kt[1]+h*.45,Kt[2]-dn*1.12,.0035],[.066*r,Kt[1]+h*.43,Kt[2]-dn*1.12,.002]],{cols:6,rows:5,bind:pe,paint:E(ft.trim,1),rough:0})),O==="curls"&&An((w,v)=>{let C=Math.abs(w),H=C<.9?.42:vt(.42,-.55,It(.9,1.3,C));return It(H-.06,H+.12,v)},(w,v)=>h*(B<1?.03+.3*It(.3,.05,v):1)*(.42+.05*Math.sin(w*7+v*5)+.05*Math.sin(v*13-w*4)),ft.hair,{rough:.006})}if(n.beard){let O=n.beard;An((B,w)=>{let v=Math.abs(B),C=v<.36?-.4+.1*It(0,.36,v):vt(-.3,.18,It(.36,1.3,v)),H=fe(B,0,.17)*fe(w,-.5,.045);return It(C+.06,C-.08,w)*It(1.62,1.42,v)*(1-H*.9)},(B,w)=>h*(.1+.3*O*fe(w,-.75,.4))+He(B,17),ft.hair,{rows:40,move:(B,w,v)=>{let C=It(-.4,-1,v)*It(1.4,.5,Math.abs(w));return[B[0]*(1+.1*C),B[1]-C*h*.5*O,B[2]+C*h*.1]},paint:(B,w)=>[ft.hair,.94+.09*Math.sin(B*17+w*4)]})}if(n.moustache||n.beard)for(let O of[1,-1]){let B=n.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*B,-.42+(n.moustache?.03:-.05),.04,.012]].map(([w,v,C,H])=>[...on(w*O,v,C*h),H*h*B]),{cols:8,rows:e.count(8,3),bind:pe,paint:E(ft.hair,n.beard?1.04:1),rough:8e-4})}if(n.roll&&_){let[O,B]=[on(1.45,.2,.008),on(2,.24,.02)].map(([C,H,z])=>[-C,H,z]),[w,v]=[O.map((C,H)=>C+(O[H]-B[H])*.62),O.map((C,H)=>C+(O[H]-B[H])*.84)];e.tube([[...B,.0045],[...O,.0045],[...w,.0045]],{cols:6,rows:3,bind:pe,paint:E(ft.trim,2.1),rough:0}),e.tube([[...w,.0045],[...v,8e-4]],{cols:6,rows:2,bind:pe,paint:(C,H)=>[H>.9?ft.lining:ft.paper,1],rough:0})}if(n.glasses)for(let O of[1,-1]){if(!_)break;let B=on(O*.42,.06,.018),[w,v]=[h*.235,O*.24];e.tube(Array.from({length:13},(H,z)=>{let K=z/12*un,nt=Math.cos(K)*w;return[B[0]+nt*Math.cos(v),B[1]+Math.sin(K)*w*.96,B[2]-nt*Math.sin(v)+.004,.0034]}),{cols:6,rows:26,bind:pe,paint:E(ft.metal),rough:0});let C=[B[0]+O*w*Math.cos(v),B[1]+.008,B[2]-w*Math.abs(Math.sin(v))];e.tube([[...C,.003],[O*(Pe+.008),Kt[1]+.012,Kt[2]+.02,.003],[O*(Pe+.004),Kt[1]+.005,Kt[2]-.03,.002]],{cols:5,rows:4,bind:pe,paint:E(ft.metal),rough:0}),O>0&&e.tube([[-.016,B[1]+.006,B[2]+.004,.003],[0,B[1]+.012,B[2]+.01,.003],[.016,B[1]+.006,B[2]+.004,.003]],{cols:5,rows:4,bind:pe,paint:E(ft.metal),rough:0})}let xt=(O,B,w)=>{let[v,C]=[O[1]-Kt[1],O[2]-Kt[2]];return[O[0]+w*v,O[1]-B*C-w*O[0],O[2]+B*v]},Fe=(O,{cols:B=30,slot:w,bind:v=pe,turn:C=[0,0],squash:H=[1,1],paint:z,wave:K=()=>0,rows:nt})=>{let Z=Vs(O.map(([rt,ot,F=0])=>[rt,ot,F])),$=[];e.net({cols:e.count(B,7),rows:nt??e.count(O.length*3.2,O.length),bind:v,rough:.0014,at:(rt,ot)=>{Z(ot,$);let F=1+K(rt,ot);return xt([Math.sin(rt)*$[1]*h*H[0]*F,Kt[1]+$[0]*h,Kt[2]+Math.cos(rt)*$[1]*h*H[1]*F+$[2]*h],...C)},paint:z??((rt,ot)=>[w,.86+.2*ot])})};if(n.head==="flat"){Fe([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ft.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(B,w)=>[ft.accent,.78+.26*w+.05*Math.sin(B*8)]});let O=e.count(14,5);for(let B of[0,1])e.net({cols:O,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!B,rough:6e-4,bind:pe,at:(w,v)=>[Math.sin(w)*h*.95,Kt[1]+h*(.52-v*.16-B*.05),Kt[2]+Math.cos(w)*h*(1+v*.4*Math.cos(w))],paint:E(ft.accent,B?.45:.9)})}if(n.head==="cap"){Fe([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ft.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(B,w)=>[ft.trim,.95]}),Fe([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ft.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(B,w)=>[ft.accent,.72+.4*w]});let O=e.count(16,6);for(let B of t>.15?[0,1]:[0])e.net({cols:O,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!B,rough:6e-4,bind:pe,at:(w,v)=>{let C=.92+v*.52*Math.cos(w*.9)**.7;return xt([Math.sin(w)*h*.95*(.92+v*.1),Kt[1]+h*(.42-v*.17-(1-Math.cos(w))*.05-B*.035),Kt[2]+Math.cos(w)*h*C*1.1],-.12,0)},paint:E(ft.lining,B?.6:1.5)});_&&e.ball(xt([0,Kt[1]+h*.86,Kt[2]+h*1.2],-.12,0),[h*.13,h*.13,h*.05],{cols:10,rows:6,bind:pe,paint:E(ft.metal,1.1),rough:0})}if(n.head==="toque"&&(Fe([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ft.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(O,B)=>[ft.accent,.92]}),Fe([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ft.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(O,B)=>.05*Math.sin(O*9)*fe(B,.35,.35),paint:(O,B)=>[ft.accent,.78+.26*B+.07*Math.sin(O*9)]})),n.head==="beanie"&&(Fe([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*24),paint:O=>[ft.accent,.85+.1*Math.sin(O*24)]}),Fe([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*16)}),e.ball([0,Kt[1]+h*1.36,Kt[2]-.016],[h*.22,h*.2,h*.22],{cols:9,rows:6,bind:pe,paint:E(ft.trim),rough:.004})),n.head==="hat"){let O=(B,w)=>w<.4?.03*Math.sin(B*2+1):0;Fe([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ft.accent,squash:[.95,1.08],turn:[-.14,.05],wave:O,paint:(B,w)=>w>.5&&w<.66?[ft.trim,.9]:[ft.accent,w<.2?.55:.95]})}if(n.collar&&_&&e.net({cols:34,rows:7,open:!0,from:.3,to:un-.3,rough:8e-4,bind:O=>[[J.chest,.7],[J.neck,.3]],at:(O,B)=>{let w=Math.min(O,un-O),v=fe(w,.42,.28),C=Math.sin(B*Math.PI*.5),H=Math.sin(B*Math.PI)*.034*r;return[Math.sin(O)*(.06+C*.044)*y*1.02,a+.026*r+H-B*B*(.032+.045*v)*r,Math.cos(O)*(.056+C*(.032+.036*v))*y+.004]},paint:(O,B)=>[n.piping?ft.trim:ft.coat,.85+.22*B]}),n.scarf){let O=e.count(12,5),B=(K,nt,Z,$,rt)=>e.net({cols:e.count(36,8),rows:O,rough:.0025,bind:ot=>[[J.neck,.45],[J.chest,.4],[J.head,.15]],at:(ot,F)=>{let it=F*un,ct=$*(1+.1*Math.sin(ot*5+rt)+.08*Math.sin(it*3+ot*4));return[Math.sin(ot)*(nt+Math.cos(it)*ct)*1.05,Z+Math.sin(it)*ct*1.15+.012*r*Math.sin(ot*2+rt)-.012*r*Math.cos(ot),Math.cos(ot)*(nt+Math.cos(it)*ct)*1.02-.004]},paint:(ot,F)=>[ft.accent,.84+.14*Math.cos(F*un)+.08*Math.sin(ot*5+rt+F*12)]});B(0,.084*r,a+.02*r,.04*r,0),B(1,.074*r,a+.07*r,.034*r,2.2);let[w,v,C]=s[J.tail],H=.4*r,z=.42;e.tube([[w-.01,v+.02,C-.02,.012*r,z],[w,v-.01,C+.004,.036*r,.62],[w+.006,v-H*.4,C+.03*r,.046*r,z],[w+.01,v-H*.8,C+.028*r,.05*r,z*.8],[w+.01,v-H*.99,C+.026*r,.05*r,z*.7],[w+.01,v-H,C+.026*r,.004*r,z]],{cols:12,rows:e.count(16,6),bind:K=>{let nt=It(v-.12*r,v-.24*r,K[1]);return[[J.tail,1-nt],[J.tail2,nt]]},shape:(K,nt)=>1+.07*Math.sin(K*4+nt*3),paint:(K,nt)=>_&&(nt>.74&&nt<.79||nt>.84&&nt<.89)?[ft.paper,.98]:[ft.accent,.86+.14*nt]})}if(n.shawl){let O=[],B=Vs([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[vt(a,o,.4),.262,.162,.185],[vt(a,o,.64),.272,.172,.19],[vt(a,o,.655),.262,.165,.18]].map(([w,...v])=>[w,...v.map(C=>C*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(w,v)=>{B(v,O);let[C,H]=[Math.sin(w),Math.cos(w)],z=It(.3,1,v),K=z*(.24*r*Math.max(0,-H)**5+.13*r*fe(Math.atan2(C,H),.16,.34)-.05*r*Math.abs(C)),nt=1+z*.04*Math.sin(w*8+v*2)+.03*fe(Math.atan2(C,H)+v*.3,.2,.2);return[C*O[1]*nt,O[0]-K,H*(H>0?O[2]:O[3])*nt-.012-I*.02*(1-z*.6)]},bind:(w,v)=>{let C=It(vt(o,a,.3),vt(o,a,.66),w[1]),H=It(.35,.8,Math.abs(Math.sin(v)))*It(a+.03,a-.07,w[1])*.9;return[[J.chest,C*(1-H)],[J.spine,(1-C)*(1-H)],[dt(v)?J.armL:J.armR,H]]},paint:(w,v)=>{let C=_&&(v>.72&&v<.77||v>.81&&v<.9),H=Math.sin(w*24)>0;return C&&(v<.8||H)?[ft.trim,.97]:[ft.accent,.8+.2*It(0,.5,v)+.05*Math.sin(w*8+v*2)]}}),_)for(let w=0;w<44;w++){let v=w/44*un,C=Math.cos(v);B(.97,O);let H=.24*r*Math.max(0,-C)**5+.13*r*fe(Math.atan2(Math.sin(v),C),.16,.34)-.05*r*Math.abs(Math.sin(v)),z=[Math.sin(v)*O[1]*.985,O[0]-H,C*(C>0?O[2]:O[3])*.985-.014],K=It(.35,.8,Math.abs(Math.sin(v)))*.9;e.tube([[...z,.0055],[z[0]*1.01,z[1]-.022*r,z[2]*1.01,.005],[z[0]*1.015,z[1]-.045*r,z[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[J.spine,1-K],[dt(v)?J.armL:J.armR,K]],paint:E(ft.accent,.75)})}}if(n.garment==="cloak"){let O=[],B=Vs([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[x,.255,.165,.19],[vt(o,x,.1),.275,.185,.215],[vt(o,x,.07),.262,.175,.2]].map(([w,...v])=>[w,...v.map(C=>C*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(w,v)=>{B(v,O);let C=1+.05*It(.3,1,v)*Math.sin(w*7+1);return[Math.sin(w)*O[1]*C,O[0],Math.cos(w)*(Math.cos(w)>0?O[2]:O[3])*C-.008]},bind:(w,v)=>{let C=It(vt(o,a,.3),vt(o,a,.7),w[1]),H=Math.sin(v)**2*It(a,a-.12,w[1])*.45;return[[J.chest,C*(1-H)],[J.spine,(1-C)*(1-H)],[dt(v)?J.armL:J.armR,H]]},paint:(w,v)=>[ft.coat,1.06-.12*v+.05*Math.sin(w*7+1)]})}if(n.satchel){let O=(.19+n.flare*.5)*y,B=o-.03*r,w=C=>[[J.pelvis,.75],[J.skirtL,.25]],v=(C,H,z,K,nt,Z,$,rt,ot=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:w,at:(F,it)=>{let ct=it*Math.PI,[ht,mt]=[Math.sin(F),Math.cos(F)],_t=Math.sin(ct)**ot,Ot=ut=>Math.sign(ut)*Math.abs(ut)**.4;return[C+Ot(ht)*K*_t,H-Ot(Math.cos(ct))*nt,z+Ot(mt)*Z*_t]},paint:E($,rt)});v(O+.02*r,B-.03*r,.01,.036*r,.09*r,.12*r,ft.wood,.88),v(O+.032*r,B+.012*r,.01,.034*r,.052*r,.127*r,ft.wood,1.08),_&&e.ball([O+.068*r,B-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:w,paint:E(ft.trim,2.2),rough:0});for(let[C,H,z]of[[1.25,-.75,1],[1.9,3.85,-1]]){let K=Array.from({length:9},(nt,Z)=>{let $=Z/8,rt=vt(B+.05*r,a+.012*r,$),ot=U(vt(C,H,$),X(rt),1.05);return[ot[0]+($<.15?.012:0),ot[1]+.008*$,ot[2]+z*.004,.0125*r,.35]});e.tube(K,{cols:6,rows:e.count(20,8),rough:0,bind:nt=>et(nt,0).filter(([Z])=>![J.neck,J.skirtF,J.skirtF2].includes(Z)).concat([[J.chest,.01]]),paint:E(ft.wood,.8)})}}if(n.roll){let O=d+.022*r,B=a-.155*r,w=C=>[O+.02*C,B+C*.1,C-.02],v=()=>[[J.chest,1]];e.tube([[...w(-.27),.03*r],[...w(-.26),.034*r],[...w(0),.0335*r],[...w(.33),.034*r],[...w(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:v,rough:8e-4,paint:(C,H)=>[ft.paper,.92+.08*Math.cos(C*1+1)]});for(let[C,H]of[[.34,-.05],[-.27,.05]])e.tube([[...w(C),.031*r],[...w(C+H*.1),.022*r],[...w(C+H),.012*r],[...w(C+H*1.1),.001]],{cols:14,rows:4,bind:v,rough:0,paint:(z,K)=>[K>.5?ft.lining:ft.paper,K>.3?.55:.8]});if(_)for(let C of[-.12,.2])e.tube([[...w(C),.034*r],[...w(C+.004),.037*r],[...w(C+.012),.037*r],[...w(C+.016),.034*r]],{cols:16,rows:3,bind:v,rough:0,paint:E(ft.trim,1.1)})}if(n.cup){let O=he(J.tool),B=Vs([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),w=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:O,rough:4e-4,at:(v,C)=>(B(C,w),[Math.sin(v)*w[1],w[0],Math.cos(v)*w[1]]),paint:(v,C)=>C>.86?[ft.wood,.7]:C>.45&&C<.72?[ft.accent,.95]:[ft.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:O,paint:E(ft.paper),rough:0})}if(n.stick){let O=o*.93,B=he(J.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-O*.5,-.01,.0115],[0,-O+.02,0,.01],[0,-O,0,.007]],{cols:8,rows:e.count(24,8),bind:B,paint:(w,v)=>[v>.96?ft.lining:ft.wood,1-.1*Math.sin(v*40)],rough:.0014})}{let O=n.child?.8:1,B=he(J.lamp),w=e.points.length/3,v=(C,H,z=16)=>{let K=Vs(C),nt=[];e.net({cols:e.count(z,6),rows:e.count(C.length*2.4,C.length-1),bind:B,rough:4e-4,at:(Z,$)=>(K($,nt),[Math.sin(Z)*nt[1]*O,nt[0]*O,Math.cos(Z)*nt[1]*O]),paint:H})};if(_&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(C=>C.map(H=>H*O)),{cols:6,rows:18,bind:B,paint:E(ft.metal,.9),rough:0}),v([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(C,H)=>[ft.metal,.75+.5*H]),v([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ft.glass,1]),v([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(C,H)=>[ft.metal,.6+.4*H]),_)for(let C=0;C<4;C++){let H=C/4*un+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([z,K])=>[Math.sin(H)*K*O,z*O,Math.cos(H)*K*O,.0032*O]),{cols:5,rows:4,bind:B,paint:E(ft.metal,.8),rough:0})}e.lampFrom=w}return{clay:e,J:i,stick:o*.93}}var jo=new Wt("#ffb45c"),nM=`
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
`,Tg=n=>n.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function cu(n,{rim:t=2.6,wrap:e=.38,carve:i=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:i},uGrain:{value:s},uRimTint:{value:new Wt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:jo.clone()},uLampAt:{value:new G},...a?.uniforms};n.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=a?a.isRough?"rough":"crowd":o?"person":"thing";return n.customProgramCacheKey=()=>`people-${c}`,n.onBeforeCompile=u=>{Object.assign(u.uniforms,l);let h=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${nM}`).replace("#include <lights_physical_pars_fragment>",Tg(te.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Tg(te.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},n}var Zr;function Lg(){if(Zr)return Zr;let n=64,t=new Uint8Array(n*n*4);for(let e=0;e<n*n;e++){let i=Math.hypot(e%n-31.5,Math.floor(e/n)-31.5)/31.5,s=Re(1-i);t.set([255,255,255,255*Re(s**3.2*.75+s**14)],e*4)}return Zr=new ti(t,n,n),Zr.magFilter=Zr.minFilter=Qe,Zr.needsUpdate=!0,Zr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((n,t)=>[n,t])),Ko=Object.keys(at).length,iM=Array.from({length:Ko},(n,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),ce=(n,t=1,e=0)=>Math.sin(n*t+e),cs=(n,t)=>(ce(n,.61,t)+ce(n,.37,t*2.3)+ce(n,.173,t*1.7))/2.2,jn=(n,t,e,i,s,r=0,o=0,a=0)=>{let l=t>0?at.Lx:at.Rx;n[l]=e,n[l+1]=i,n[l+2]=s,n[l+3]=r,n[l+4]=o,n[l+5]=a},_r=(n,t,e,i,s,r=0,o=0)=>{let a=t>0?at.fLx:at.fRx;n[a]=e,n[a+1]=i,n[a+2]=s,n[a+3]=r,n[a+4]=o},Lf=(n,t,e,...i)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)n[s+o]=vt(n[s+o],i[o]??0,r)};function Eg(n,t,e){let{one:i}=t;i.roll&&jn(n,1,.2,-.62,.34,.5,.1,0),i.cup&&jn(n,-1,-.12,-.42+.012*ce(e,.9),.55,-.15,.35,-.15),i.stick&&jn(n,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=i.lampHand>0?at.Rx:at.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)n[r+a]=vt(n[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?at.Lx:at.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)n[a+c]=vt(n[a+c],l[c],o)}}var Ff={stand(n,t,e){let{one:i,luck:s}=t;n.fill(0);let r=Re(cs(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);n[at.hx]=.03*o,n[at.hy]=-.012-.006*Math.abs(o),n[at.pr]=.045*o,n[at.py]=-.05*o,n[at.sr]=-.06*o+.008*cs(e,s+4),n[at.sy]=.05*o+.03*cs(e*.7,s+2),n[at.sp]=.02+i.gait.lean+i.hunch*.42-i.belly*.05,n[at.pp]=i.hunch*.1;let a=cs(e*.8,s+9);n[at.ny]=.42*Math.sign(a)*yr(Math.abs(a)*1.9-.25),n[at.np]=.05+.05*cs(e*.6,s+7)+i.hunch*.12,n[at.nr]=.05*cs(e*.5,s+5)-.02*o,n[at.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=Re(-o*l);jn(n,l,.13+i.belly*.06+.012*ce(e,.9,l+s),-.965,.07+.02*ce(e,.7,l*2+s)+i.hunch*.12,0,.12,.05),_r(n,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}Eg(n,t,e)},walk(n,t,e){let{one:i,J:s,phase:r}=t,o=i.gait;n.fill(0);let a=Math.max(.05,t.pace),l=Re(a/1.2,.35,1.6),c=t.stride/s.hip,u=.61,h=Math.cos(un*(r-.03)),d=Math.sin(un*(r-.06));n[at.hx]=.026*o.sway*d,n[at.hy]=-.004-.009*o.bounce*l*Math.cos(un*2*(r-.045)),n[at.hz]=.008*Math.sin(un*2*r),n[at.py]=-.13*c*.8*h,n[at.pr]=.045*o.sway*d,n[at.pp]=.03+i.hunch*.1,n[at.sp]=.055*l+o.lean+i.hunch*.45-i.belly*.05+.014*Math.cos(un*2*r),n[at.sy]=.24*c*.8*Math.cos(un*(r-.06)),n[at.sr]=-.05*o.sway*d,n[at.np]=.06+i.hunch*.1-.02*Math.cos(un*2*r-.6),n[at.ny]=.1*cs(e*.7,t.luck),n[at.nr]=.02*o.sway*d,n[at.breath]=Math.sin(e*2.2);for(let p of[1,-1]){let g=((p>0?r:r+.5)%1+1)%1,[_,m,f]=[0,0,0];if(g<u)_=c*(u/2-g),f=-.42*(1-It(0,.09,g))+.8*It(.36,u+.03,g)**1.3;else{let b=(g-u)/(1-u),S=-c*(1-u)*.8,[M,x]=[-c*u/2,c*u/2];_=(2*b**3-3*b*b+1)*M+(b**3-2*b*b+b)*S+(-2*b**3+3*b*b)*x+(b**3-b*b)*S,m=.055*o.bounce**.5*Math.sin(Math.PI*b)**1.2*(.6+.4*l),f=vt(.8,-.42,It(0,.85,b))}_r(n,p,-.018+.02*(o.sway-1),m,_+.015,f,.1);let y=-.52*o.swing*l**.6*Math.cos(un*((p>0?r:r+.5)-.045))+.06,E=.965-.12*Re(y+.1)*l;jn(n,p,.12+i.belly*.07-.1*Re(y),-Math.cos(y)*E,Math.sin(y)*E+i.hunch*.1,0,.15,-.05-.2*y)}if(Eg(n,t,e),i.stick){let p=Math.cos(un*(r-.05));jn(n,-1,.14,-.7+.03*Math.max(0,-Math.sin(un*(r-.05))),.48+.16*p,.1,.4,-.3)}else t.lampK>0&&(n[i.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(un*r)*i.lampHand)},sit(n,t,e){let{J:i,one:s}=t,r=t.seat/i.hip,o=i.shin/i.hip;n[at.hx]*=.2,n[at.hy]=r+.09-1+.03,n[at.pr]*=.2,n[at.pp]=-.06,n[at.sp]=.1+s.hunch*.4+.02*cs(e*.6,t.luck),n[at.py]=0;let a=Re(o+.085-r-.03,0,.6),l=Math.max(0,r-o-.1);for(let c of[1,-1])_r(n,c,.03,l,i.thigh/i.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*c,l?.25+.12*ce(e,1.6,c):0,.12);for(let c of[1,-1])Lf(n,t,c,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&jn(n,-1,0,-.5,.72,.1,.4,-.3)},reach(n,t,e){let i=t.giving;n[at.hz]+=.04,n[at.sp]+=.13-t.one.hunch*.26,n[at.sy]+=-i*.24,n[at.np]=.08,n[at.ny]=i*.05,_r(n,i,.02,0,.12,0,.1),_r(n,-i,.02,0,-.13,.12,.3),jn(n,i,-.12,-.2+.012*ce(e,1.2),.94,.1,1.2,-.25)},lift(n,t,e){let i=t.raises;n[at.sp]-=.06,n[at.sr]+=i*.05,n[at.np]=-.24,n[at.ny]=i*.22,n[at.hy]+=.006,jn(n,i,.48+.02*ce(e,.8),.42+.02*ce(e,1.3),.66,.1,.4,.3)},look(n,t,e){n[at.sp]-=.07,n[at.np]=-.42+.03*cs(e,t.luck),n[at.ny]=.22*cs(e*.5,t.luck+1),n[at.breath]*=1.3},sing(n,t,e){let i=(e*.125+t.luck*.1)%1,s=It(0,.16,i)*(1-It(.62,.98,i));n[at.sp]=t.one.hunch*.3-.02-.08*s,n[at.hx]=.03*ce(e,.785),n[at.pr]=.04*ce(e,.785),n[at.sr]=-.07*ce(e,.785,-.3),n[at.np]=.02-.3*s,n[at.ny]=.16*ce(e,.39),n[at.nr]=.07*ce(e,.785,.6),n[at.breath]=2.2*s-.6;for(let r of[1,-1])Lf(n,t,r,vt(0,.52,s),vt(-.55,-.26,s),vt(.42,.62,s)+.04*ce(e,1.1,r),.35,vt(.6,1.4,s),-.2)},write(n,t,e){n[at.sp]+=.12,n[at.np]=.42,n[at.ny]=-.08,jn(n,1,-.26,-.46,.5,.2,1.2,0);let i=e*.42%1,s=It(.86,1,i);jn(n,-1,vt(-.12,-.42,Re(i/.86)*(1-s))+.012*ce(e,17),-.4+.012*ce(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(n,t,e){n[at.sp]-=.05;for(let i of[1,-1])jn(n,i,-.1,-.5+.008*ce(e,1.3),.52,.12,1.25,-.1)},wave(n,t,e){let i=t.waves,s=ce(e,7.2);n[at.sr]+=i*.07,n[at.np]=-.08,n[at.nr]=-i*.09,jn(n,i,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(n,t){n[at.pp]=.42,n[at.sp]=.62,n[at.np]=.75,n[at.ny]=0,n[at.sy]=0,n[at.hz]=-.1,n[at.hy]-=.015,n[at.hx]=0,n[at.pr]=0;for(let e of[1,-1])_r(n,e,0,0,0,0,.12),Lf(n,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(n,t,e){let i=Math.sin(e*1.05);n.fill(0),n[at.tip]=1,n[at.sp]=.3+.012*i,n[at.np]=.38,n[at.nr]=-.2,n[at.breath]=i*1.8,_r(n,1,.02,0,.12,.5,0),_r(n,-1,.02,0,0,.5,0),jn(n,1,-.12,.1,.86,.1,.9,0),jn(n,-1,-.3,-.36,.5,.2,.5,0)}},Pg=n=>Array.from({length:n},()=>new G),[cn,Me,Wn,$r,Tl,Pf,Ag]=Pg(7),[Gs,ai,El]=[new _n,new _n,new _n],sM=new Gt,rM=new bi,Kn=(n,t,e,i,s="YXZ")=>n.setFromEuler(rM.set(t,e,i,s));function Hs(n,t,e){return Tl.copy(t).negate().normalize(),Pf.copy(e).addScaledVector(Tl,-e.dot(Tl)).normalize(),Ag.crossVectors(Tl,Pf),n.setFromRotationMatrix(sM.makeBasis(Ag,Tl,Pf))}var Uf=class{constructor(t,e){this.one=t,this.J=e,this.luck=Al(t.seed+77)()*40,this.group=new Ue,this.bones=e.at.map((s,r)=>{let o=new Lo;return o.name=Object.keys(J)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new G(...s));let i=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[J.armL,J.foreL,J.handL,1],[J.armR,J.foreR,J.handR,-1],[J.legL,J.shinL,J.footL,1],[J.legR,J.shinR,J.footR,-1]].map(([s,r,o,a],l)=>{let[c,u]=[i(s,r),i(r,o)],h=new G(0,0,1);return{a:s,b:r,c:o,side:a,isArm:l<2,u:c.length()*(l<2?1:1.012),l:u.length()*(l<2?1:1.012),uq:Hs(new _n,c,h).invert(),lq:Hs(new _n,u,h).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Ko),this.one1=new Float32Array(Ko),this.still=new Float32Array(Ko),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?yr(this.lampK):0,yr(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*Re(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:i,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Ff.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=Re(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let l=yr(a.w)*a.k;if(l<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let u=0;u<Ko;u++)e[u]=vt(e[u],s[u],yr(a.w));continue}let c=o===this.above;i.set(c?e:s),Ff[a.name](i,this,r);for(let u=0;u<Ko;u++)e[u]=vt(e[u],i[u],l*(c?iM[u]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(l=>l.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:i,now:s,rest:r,one:o}=this,a=e.hip,l=(m,f,y)=>{i[m].position.copy(f),i[m].quaternion.copy(y)},c=(m,f)=>cn.copy(r[m]).sub(r[f]).applyQuaternion(i[f].quaternion).add(i[f].position),u=s[at.tip],h=this.tipQ??=new _n;if(Kn(h,0,0,u*-Math.PI*.5),Kn(Gs,s[at.pp],s[at.py],s[at.pr]).premultiply(h),Me.set(s[at.hx]*a,r[J.pelvis].y+s[at.hy]*a,s[at.hz]*a),u<.01){let m=1/0;for(let f of[this.limbs[2],this.limbs[3]]){this.ankle(f,Wn);let[y,E]=[Wn.x-(Me.x+r[f.a].x),Wn.z-Me.z],b=Wn.y+Math.sqrt(Math.max(.01,((f.u+f.l)*.994)**2-y*y-E*E));m=m===1/0?b:-.008*Math.log(Math.exp(-m/.008)+Math.exp(-b/.008))}Me.y=Math.min(Me.y,m+r[J.pelvis].y-r[J.legL].y)}Me.y=vt(Me.y,.15*e.k*o.wide+.02,u),Me.x-=u*.3*e.k,l(J.pelvis,Me,Gs);let d=s[at.breath];Kn(ai,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),i[J.spine].quaternion.copy(Gs).multiply(ai),i[J.spine].position.copy(c(J.spine,J.pelvis)),Kn(ai,s[at.sp]*.55-d*.011,s[at.sy]*.6,s[at.sr]*.5),i[J.chest].quaternion.copy(i[J.spine].quaternion).multiply(ai),i[J.chest].position.copy(c(J.chest,J.spine)),i[J.chest].scale.set(1+d*.006,1,1+d*.012);let p=s[at.py]+s[at.sy],[g,_]=[s[at.np],s[at.ny]];this.eye.w>.001&&(_=vt(_,Re(this.eye.yaw-p,-1.25,1.25),this.eye.w),g=vt(g,Re(this.eye.pitch,-.85,.8),this.eye.w)),Kn(ai,g,p+_,s[at.nr]+s[at.sr]*.3).premultiply(h),El.copy(i[J.chest].quaternion).slerp(ai,.5),l(J.neck,c(J.neck,J.chest),El),l(J.head,c(J.head,J.neck),ai),Kn(this.yawQ??=new _n,0,p,0).premultiply(h);for(let m of this.limbs){let{side:f}=m;if(m.isArm){let y=f>0?at.Lx:at.Rx;Me.set(s[y]*f,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let E=It(-.4,.8,s[y+1]);c(m.a,J.chest),cn.y+=E*.035*e.k+d*.0022,cn.addScaledVector(Wn.set(f,0,0).applyQuaternion(i[J.chest].quaternion),-E*.022*e.k);let b=f>0?this.goalL:this.goalR;b&&b.w>.001&&Me.lerp(Wn.copy(b.at).sub(cn),b.w),Wn.set(-f*.42-f*s[y+3],.3+1.4*Re(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(m,cn,Me,Wn),ai.copy(i[m.b].quaternion),i[m.c].quaternion.copy(ai).multiply(Kn(El,-s[y+5],-f*s[y+4],0))}else{let y=f>0?at.fLx:at.fRx;this.ankle(m,Me),Kn(ai,s[y+3],s[y+4]*f,0),c(m.a,J.pelvis),u>0&&($r.set(r[m.c].x+.01*f,-a*(f<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(h).add(cn),f<0&&($r.y=Math.max($r.y,.05)),Me.lerp($r,u),ai.slerp(Kn(El,.5,0,0).premultiply(h),u)),Me.sub(cn),Wn.set(f*(.12+s[y+4]*.6),.25,1).applyQuaternion(Kn(El,0,s[at.py]*.5,0)).normalize(),u>0&&Wn.lerp($r.set(0,.3,1).applyQuaternion(h),u),this.bend(m,cn,Me,Wn),i[m.c].quaternion.copy(ai)}}this.cloth(t)}ankle({side:t,c:e},i){let{now:s,J:r,rest:o}=this,a=t>0?at.fLx:at.fRx,l=s[a+3],c=l>0?.095*r.k:-.05*r.k,{x:u,y:h,z:d}=o[e],[p,g]=[Math.sin(l),Math.cos(l)];return i.set(u+s[a]*r.hip*t,s[a+1]*r.hip+h*g+c*p,s[a+2]*r.hip+d+c-c*g+h*p)}bend(t,e,i,s){let{bones:r}=this,{u:o,l:a}=t,l=Re(i.length(),Math.abs(o-a)+.02,(o+a)*.9985),c=$r.copy(i).normalize(),u=s.addScaledVector(c,-s.dot(c)).normalize(),h=(o*o-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-h*h))*(t.isArm?-1:1);r[t.a].position.copy(e);let p=r[t.b].position.copy(e).addScaledVector(c,h).addScaledVector(u,d),g=r[t.c].position.copy(e).addScaledVector(c,l),_=new G().subVectors(p,e),m=new G().subVectors(g,p);Hs(r[t.a].quaternion,_,u).multiply(t.uq),Hs(r[t.b].quaternion,m,u).multiply(t.lq)}cloth(t){let{bones:e,skirt:i,rest:s,J:r,one:o}=this,a=(I,A)=>(cn.copy(e[A].position).sub(e[I].position).applyQuaternion(Gs.copy(this.tipQ).invert()),Math.atan2(cn.z,-cn.y)),[l,c,u,h]=[a(J.legL,J.shinL),a(J.legR,J.shinR),a(J.shinL,J.footL),a(J.shinR,J.footR)],d=(I,A,D=130,P=15)=>{let N=`v${I}`;if(!(t>0)||t>.2){i[I]=A,i[N]=0;return}let L=Math.ceil(t/.012);for(let k=0;k<L;k++)i[N]+=((A-i[I])*D-i[N]*P)*(t/L),i[I]+=i[N]*(t/L)},p=Math.max(l,c),g=It(.8,1.3,p);d("f",Math.max(0,p)*vt(.9,.98,g)),d("f2",vt(Re(Math.max(u,h),0,.6)*.9,Math.max(u,h),g));let _=Math.min(l,c);d("b",vt(Math.min(0,_)*.85,.2,g)),d("b2",vt(Math.max(-.42,Math.min(0,u,h)*.55),0,g),90,12);let m=.012*ce(this.time,1.7,this.luck),f=(I,A,D,P=0)=>{let N=I===J.skirtF2||I===J.skirtB2?cn.copy(s[I]).sub(s[A]).applyQuaternion(e[A].quaternion).add(e[A].position):cn.copy(s[I]).sub(s[J.pelvis]).applyQuaternion(e[J.pelvis].quaternion).add(e[J.pelvis].position);e[I].position.copy(N),Kn(e[I].quaternion,-D,this.now[at.py]*.7,P).premultiply(this.tipQ)};f(J.skirtF,J.pelvis,i.f+m),f(J.skirtB,J.pelvis,i.b-m);let y=(l+c)/2;f(J.skirtL,J.pelvis,vt(l*.42+y*.1,p*.9,g),this.now[at.pr]*.5+g*.05),f(J.skirtR,J.pelvis,vt(c*.42+y*.1,p*.9,g),this.now[at.pr]*.5-g*.05),f(J.skirtF2,J.skirtF,i.f2+m*2),f(J.skirtB2,J.skirtB,i.b2-m*2);let E=this.group.matrixWorld,b=oM.copy(E).invert(),S=(I,A,D,P,N)=>{let L=Me.copy(A).applyMatrix4(E),k=this.swing[I];(!k||!(t>0)||t>.2||k.at.distanceTo(L)>D*4+.5)&&(k=this.swing[I]={at:L.clone().setY(L.y-D),v:new G});let q=Math.max(1,Math.ceil(t/.01)),V=t/q;for(let U=0;U<q&&V>0;U++)k.v.y-=9.8*V,k.v.x+=N*ce(this.time,1.3,this.luck)*V,k.v.z+=N*ce(this.time,.9,this.luck+1)*V,k.v.multiplyScalar(Math.exp(-P*V)),Wn.copy(k.at).addScaledVector(k.v,V).sub(L).setLength(D).add(L),k.v.subVectors(Wn,k.at).divideScalar(V),k.at.copy(Wn);return $r.copy(k.at).applyMatrix4(b).sub(A)},M=(I,A)=>{let D=I>0?J.handL:J.handR;return A.set(-I*.014,-.075*r.k,.018).applyQuaternion(e[D].quaternion).add(e[D].position)};this.palm=M;let x=M(-o.lampHand,e[J.lamp].position),T=S("lamp",x,.34,3.4,.1);if(Kn(Gs,0,this.now[at.py]+this.now[at.sy],0),Wn.set(0,0,1).applyQuaternion(Gs),Hs(e[J.lamp].quaternion,T,Wn),o.scarf){let I=e[J.tail];I.position.copy(cn.copy(s[J.tail]).sub(s[J.chest]).applyQuaternion(e[J.chest].quaternion).add(e[J.chest].position));let A=new G(0,0,1).applyQuaternion(e[J.chest].quaternion),D=(V,U)=>{let X=V.dot(A);return X<U&&V.addScaledVector(A,U-X),V},P=s[J.tail].distanceTo(s[J.tail2]),N=D(S("tail",I.position,P,3,.7).clone(),.03*r.k+o.belly*.03),L=s[J.tail2].clone().sub(s[J.tail]);Hs(I.quaternion,N,A).multiply(Hs(ai,L,Rg).invert());let k=e[J.tail2];k.position.copy(cn.copy(L).applyQuaternion(I.quaternion).add(I.position));let q=D(S("tail2",k.position,P,3,1.2).clone(),-.01);Hs(k.quaternion,q,A).multiply(Hs(ai,L.setX(0).setZ(0),Rg).invert())}if(o.cup||o.stick){let I=e[J.tool];M(-1,I.position);let A=[...this.layers,...this.above].reduce((D,P)=>["write","carry","sleep"].includes(P.name)?Math.max(D,yr(P.w)*P.k):D,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-It(.2,.6,A))),o.cup)I.position.add(cn.set(.03,.03,.02).applyQuaternion(this.yawQ)),Kn(I.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let D=r.hip*.93,P=this.layers.find(k=>k.name==="walk")?.w??0,N=Math.sin(un*(this.phase-.1))*.17*yr(P)+.05;Kn(I.quaternion,N,this.now[at.py]*.5,.05);let L=I.position.y-Math.cos(N)*D;(L<0||P<.5)&&(I.position.y-=L)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},oM=new Gt,Rg=new G(0,0,1);function Dg(n={}){if(n.who==="plumb")return aM(n);let{detail:t=1,pointLight:e=!1}=n,i=Q2(n),{clay:s,J:r}=eM(i,t),o=new Uf(i,r),{group:a,bones:l}=o;a.name=n.who??"somebody";let c=s.slots.length,u=new hn,h=new Float32Array(c*3),d=new Float32Array(c*2),p=Ig.map(U=>new Wt(i.colors[U]));for(let U=0;U<c;U++){let X=p[s.slots[U]],et=s.shades[U];h.set([X.r*et,X.g*et,X.b*et],U*3),d.set([s.slots[U]===ft.glass?1:0,s.warms[U]],U*2)}u.setAttribute("position",new Qt(s.points,3)),u.setAttribute("normal",new Qt(s.normals,3)),u.setAttribute("color",new Xe(h,3)),u.setAttribute("wear",new Xe(d,2)),u.setAttribute("skinIndex",new Ra(s.bones,4)),u.setAttribute("skinWeight",new Qt(s.weights,4));let g=s.index.findIndex(U=>U>=s.lampFrom);u.setIndex(s.index);let _=n.material??cu(new Bi({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),m=new Da(u,_);m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;let f=l.map(U=>new Gt().makeTranslation(U.position.clone().negate()));f[J.lamp].identity(),f[J.tool].identity(),a.add(m),m.bind(new Na(l,f),new Gt);let y=new Io(new Fr({map:Lg(),color:jo,blending:Is,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,l[J.lamp].add(y),y.position.y=-.17;let E=e?new or(jo,0,9,1.7):void 0;E&&(_.userData.dress&&(_.userData.dress.lampSelf.value=.3),l[J.lamp].add(E),E.position.y=-.17);let b={left:new Ue,right:new Ue,both:new Ue};a.add(b.left,b.right,b.both);let S={},M=!1,x=0,T,I,A,D,P=new G(1/0),N=0,L=Al(i.seed)()*90,k=(U,X)=>U.head?U.head(X):U.userData?.person?U.userData.person.head(X):U.isObject3D?U.getWorldPosition(X):X.copy(U),q={get light(){return x},set light(U){x=U,U>0&&(M=!0)},get visible(){return M},set visible(U){M=U,U||(x=0)},color:_.userData.dress?.lampColor.value??jo.clone(),pointLight:E,position:(U=new G)=>l[J.lamp].localToWorld(U.set(0,-.17,0))},V={who:n.who,group:a,mesh:m,material:_,lantern:q,rig:o,height:i.height,colors:i.colors,speed:void 0,pose(U,X=1,{seconds:et=.55,seat:dt}={}){if(!Ff[U])throw new Error(`No pose is called ${U}`);dt!==void 0&&(o.seat=dt);let gt=o.layers.at(-1);return gt.name===U?gt.goal=X:(U==="walk"&&(o.phase=.86),o.layers.push({name:U,w:0,k:X,goal:X,seconds:et})),V},over(U,X=1,{seconds:et=.5}={}){for(let gt of o.above)gt.leaves=gt.name!==U;if(!U)return V;let dt=o.above.find(gt=>gt.name===U);return dt?Object.assign(dt,{goal:X,seconds:et}):o.above.push({name:U,w:0,k:X,goal:X,seconds:et}),V},lookAt(U){return I=U??void 0,V},reachFor(U){return A=U??void 0,V},go(U,X,et=1.1*Math.sqrt(r.hip/.86)){return D?.done(!1),new Promise(dt=>{D={x:U,z:X,speed:et,v:0,done:dt},V.pose("walk")})},hold(U,X="right"){let et=S[X];return et&&b[X].remove(et),S[X]=U??void 0,U&&b[X].add(U),et},hand(U,X=new G){return a.localToWorld(o.palm(U==="left"?1:-1,X))},head(U=new G){return l[J.head].localToWorld(U.set(0,r.skull*.75,0))},update(U){if(D){let[j,pt]=[D.x-a.position.x,D.z-a.position.z],yt=Math.hypot(j,pt);D.v+=Re(Math.min(D.speed,.25+yt*1.6)-D.v,-U*2.4,U*2.4);let Ut=Math.min(yt,D.v*U);if(yt>.02){let Yt=(Math.atan2(j,pt)-a.rotation.y+Math.PI*3)%un-Math.PI;a.rotation.y+=Yt*(1-Math.exp(-U*6)),a.position.x+=j/yt*Ut,a.position.z+=pt/yt*Ut}else{let{done:St}=D;D=void 0,V.pose("stand",1,{seconds:.45}),St(!0)}}a.updateMatrixWorld();let X=cn.setFromMatrixPosition(a.matrixWorld);if(U>0&&P.x!==1/0){let j=Math.hypot(X.x-P.x,X.z-P.z)/U/a.scale.x;N=j<12?vt(N,j,1-Math.exp(-U*9)):N}P.copy(X),o.pace=V.speed??(N>.04?N:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((M?1:0)-o.lampK)*(1-Math.exp(-U*7));for(let[j,pt]of[["holdL",S.left||S.both],["holdR",S.right||S.both],["holdBoth",S.both]])o[j]+=((pt?1:0)-o[j])*(1-Math.exp(-U*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-U*5)),I){k(I,Me),a.worldToLocal(Me).sub(l[J.head].position),Me.y-=r.skull;let j=1-Math.exp(-U*7);o.eye.yaw+=(Math.atan2(Me.x,Me.z)-o.eye.yaw)*j,o.eye.pitch+=(-Math.atan2(Me.y,Math.hypot(Me.x,Me.z))-o.eye.pitch)*j}let et=[...o.layers,...o.above].find(j=>["reach","lift","wave"].includes(j.name)&&!j.leaves),dt=!et||et.name==="reach"?o.giving:et.name==="lift"?o.raises:o.waves;for(let[j,pt]of[["goalL",1],["goalR",-1]]){let yt=o[j]??={at:new G,w:0};yt.w+=((A&&et&&pt===dt?et.w*et.k:0)-yt.w)*(1-Math.exp(-U*9)),A&&pt===dt&&(k(A,Me),a.worldToLocal(Me),Me.y+=.05,yt.w<.05?yt.at.copy(Me):yt.at.lerp(Me,1-Math.exp(-U*12)))}o.update(U),b.left.position.copy(o.palm(1,cn)),b.right.position.copy(o.palm(-1,cn)),b.both.position.copy(b.left.position).add(b.right.position).multiplyScalar(.5),Kn(Gs,0,o.now[at.py]+o.now[at.sy],0);for(let j of Object.values(b))j.quaternion.copy(Gs);T!==M&&(T=M,u.setDrawRange(0,M?1/0:g));let gt=o.time*1+L,Lt=x*(1+.035*Math.sin(gt*11.3)*Math.sin(gt*7.1)+.03*Math.sin(gt*3.7));_.userData.dress&&(_.userData.dress.lampLight.value=Lt,l[J.lamp].updateWorldMatrix(!1,!1),q.position(_.userData.dress.lampAt.value)),y.visible=Lt>.004,y.material.opacity=Math.min(1,Lt)*.6,E&&(E.intensity=Lt*1.5)},dispose(){u.dispose(),n.material||_.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=V,V.update(0),V}function aM({height:n=.34,seed:t=3,pointLight:e=!1}={}){let i=new Ue;i.name="plumb";let s=new Ue;i.add(s);let r=n/.34,o=(L,k,q)=>{let V=Vs(L);return new As(Array.from({length:q+1},(U,X)=>{let[et,dt]=V(X/q);return new At(Math.max(0,dt)*r,et*r)}),k)},a=new Bi({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};a.onBeforeCompile=L=>{L.uniforms.uFire=l,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=cu(new Bi({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new _e(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new _e(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new _e(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let u=new _e(new Rs(.0125*r,.0032*r,8,20),c);u.position.y=.136*r,s.add(u);for(let L of s.children)L.castShadow=!0;let h=new Io(new Fr({map:Lg(),color:jo,blending:Is,depthWrite:!1,transparent:!0,opacity:.6}));h.scale.setScalar(.62*r),s.add(h);let d=new _e(new ei(.0011*r,.0017*r,.34*r,5,8,!0),new Ki({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:Is,vertexColors:!0})),p=d.geometry.attributes.position;d.geometry.setAttribute("color",new Qt(Array.from({length:p.count},(L,k)=>{let q=Re(.5-p.getY(k)/(.34*r))**1.6;return[q,q,q]}).flat(),3)),d.position.y=.318*r,s.add(d);let g=e?new or(jo,2,8,1.7):void 0;g&&s.add(g);let _=1,[m,f]=["stand",1],y,E,b=t*3.7,S,M=new G(1/0),[x,T,I,A]=Pg(4),D=new Ue;s.add(D);let P=1.25,N={who:"plumb",group:i,mesh:s,height:n,lantern:{get light(){return _},set light(L){_=L},visible:!0,pointLight:g,position:(L=new G)=>s.getWorldPosition(L)},speed:void 0,pose(L,k=1){return m=L,f=k,N},over(L,k=1){return L&&N.pose(L,k),N},lookAt(L){return y=L??void 0,N},reachFor(L){return E=L??void 0,N},go(L,k,q=1.2){return new Promise(V=>{S={x:L,z:k,v:q,done:V}})},hold(L){let k=D.children[0];return D.clear(),L&&D.add(L),k},hand:(L,k=new G)=>s.localToWorld(k.set(0,-.2*r,0)),head:(L=new G)=>s.getWorldPosition(L),update(L){b+=L;let k=b;if(S){let[dt,gt]=[S.x-i.position.x,S.z-i.position.z],Lt=Math.hypot(dt,gt),j=Math.min(Lt,Math.min(S.v,Lt*2+.05)*L);if(Lt>.01)i.position.x+=dt/Lt*j,i.position.z+=gt/Lt*j;else{let{done:pt}=S;S=void 0,pt(!0)}}i.updateMatrixWorld(),cn.setFromMatrixPosition(i.matrixWorld),L>0&&M.x!==1/0&&x.lerp(Me.subVectors(cn,M).divideScalar(L).clampLength(0,6),1-Math.exp(-L*6)),M.copy(cn),I.set(.05*ce(k,.7),P+.05*ce(k,1.3)+.02*ce(k,2.9),.05*ce(k,.9,1));let[q,V,U]=[.05*ce(k,1.1),.05*ce(k,.8,2),1];(m==="sleep"||m==="sit")&&(I.y=vt(P,m==="sleep"?.3:.75,f)+.02*ce(k,.8),U=m==="sleep"?.35+.08*ce(k,.9):1),m==="bow"&&(q=.75*f),m==="wave"&&(V=.45*f*ce(k,7)),m==="look"&&(q=-.35*f),m==="lift"&&(I.y+=.5*f),m==="reach"&&(I.z+=.35*f),m==="sing"&&(I.y+=.08*ce(k,1.57),U=1+.25*ce(k,1.57)),m==="write"&&(I.x+=f*(.16*ce(k,.8)+.02*ce(k,9)),I.z+=.2+.03*ce(k,7.3),I.y-=.12,V=.12*ce(k,9)),E&&I.lerp(i.worldToLocal(Cg(E,A)).setY(A.y+.2*r),f),y&&(i.worldToLocal(Cg(y,A)).sub(I).normalize(),q+=.22*A.z,V-=.22*A.x),Me.copy(x).applyQuaternion(i.getWorldQuaternion(Gs).invert()),q+=Re(Me.z*.2,-.6,.6),V-=Re(Me.x*.2,-.6,.6);let X=L>0?1-Math.exp(-L*5):1;s.position.lerp(I,X),T.x+=(q-T.x)*(L>0?1-Math.exp(-L*7):1),T.z+=(V-T.z)*(L>0?1-Math.exp(-L*7):1),s.rotation.set(T.x,k*.25,T.z);let et=_*U*(1+.03*ce(k,9));l.value=et,h.material.opacity=Re(et)*.55,d.material.opacity=.7*Re(et),g&&(g.intensity=2.2*et)},dispose(){s.traverse(L=>{L.geometry?.dispose(),L.material?.dispose?.()}),i.removeFromParent()}};return i.userData.person=N,N.update(0),N}var Cg=(n,t)=>n.head?n.head(t):n.userData?.person?n.userData.person.head(t):n.isObject3D?n.getWorldPosition(t):t.copy(n);var Df=4;var jR=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Df-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Df*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Df.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var hu=class{position=[];kind=[];quad(t,e,i,s,r){this.position.push(...t,...e,...i,...t,...i,...s);for(let o=0;o<6;o++)this.kind.push(r)}triangle(t,e,i,s){this.position.push(...t,...e,...i);for(let r=0;r<3;r++)this.kind.push(s)}box([t,e,i],[s,r,o],a){this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],a),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],a),this.quad([t,e,i],[t,e,o],[t,r,o],[t,r,i],a),this.quad([s,e,o],[s,e,i],[s,r,i],[s,r,o],a),this.quad([t,r,o],[s,r,o],[s,r,i],[t,r,i],a),this.quad([t,e,i],[s,e,i],[s,e,o],[t,e,o],a)}geometry(){let t=new ni;return t.setAttribute("position",new Qt(this.position,3)),t.setAttribute("kind",new Qt(this.kind,1)),t.computeVertexNormals(),t}};function lM(){let n=new hu;n.box([-4.3,-9,-3.4],[4.3,.7,3.4],4),n.box([-4,.7,-3.1],[4,5.2,3.1],0),n.triangle([-4,5.2,3.1],[4,5.2,3.1],[0,8.6,3.1],0),n.triangle([4,5.2,-3.1],[-4,5.2,-3.1],[0,8.6,-3.1],0);for(let e of[-1,1]){let s=l=>[[e*5,4.45,l],[0,8.95,l],[0,9.45,l],[e*5,4.8500000000000005,l]],[r,o]=[s(4.1),s(-4.1)],a=(l,c,u,h,d)=>e>0?n.quad(l,c,u,h,d):n.quad(h,u,c,l,d);a(r[3],o[3],o[2],r[2],1),a(o[0],r[0],r[1],o[1],3),a(r[0],r[3],r[2],r[1],3),a(o[3],o[0],o[1],o[2],3),a(r[0],o[0],o[3],r[3],3)}n.box([1.9,6,-1.8],[3.1,10.2,-.6],4),n.box([-.75,.7,3.05],[.75,3.7,3.22],3);let t=(e,i,s,r,o=3.16)=>{n.quad([e-s,i-r,o],[e+s,i-r,o],[e+s,i+r,o],[e-s,i+r,o],2),n.box([e-s-.14,i-r-.14,o-.1],[e-s,i+r+.14,o+.1],3),n.box([e+s,i-r-.14,o-.1],[e+s+.14,i+r+.14,o+.1],3),n.box([e-s,i+r,o-.1],[e+s,i+r+.14,o+.1],3),n.box([e-s-.1,i-r-.16,o-.1],[e+s+.1,i-r,o+.26],3),n.box([e-.05,i-r,o-.05],[e+.05,i+r,o+.06],3),n.box([e-s,i-.05,o-.05],[e+s,i+.05,o+.06],3)};t(-2.35,2.75,.78,.82),t(2.35,2.75,.78,.82),t(0,6.3,.5,.5);for(let e of[-1,1]){let i=e*4.04,s=[[i,2,.8],[i,2,-.8],[i,3.6,-.8],[i,3.6,.8]];n.quad(...e>0?s:s.reverse(),2)}n.box([-1.2,-9,3.2],[1.2,.5,4.6],4),n.box([-3.8,.2,3.3],[-1.7,.95,4],3);for(let e=0;e<3;e++)n.box([-4.9,.3+e*.75,-2.6],[-4.05,.95+e*.75,1.6-e*.4],3);return n.geometry()}var cM=`varying vec3 p, n, o; varying float k, on; flat varying float luck;
${zi}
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
}`,Qo=(n,t=!0)=>{let e=new Mi(new Float32Array(n*4),4);return t?e.setUsage(zo):e};function hM(){let n=new hu,t=8,e=i=>{let s=i/t*9-4.5,r=Math.abs(s)/4.5;return{x:s*(1+.04*r),wide:1.55*(1-r**2.6)+.03,top:.95+.75*r**2.4,low:-.7+.5*r**3}};for(let i=0;i<t;i++){let[s,r]=[e(i),e(i+1)];for(let o of[1,-1]){let[a,l]=[[[s.x,s.low,o*s.wide*.55],[r.x,r.low,o*r.wide*.55]],[[s.x,s.top,o*s.wide],[r.x,r.top,o*r.wide]]],c=[[s.x,s.top,o*s.wide*.86],[r.x,r.top,o*r.wide*.86]],u=[[s.x,.25,o*s.wide*.6],[r.x,.25,o*r.wide*.6]],h=(d,p,g,_,m)=>o>0?n.quad(d,p,g,_,m):n.quad(_,g,p,d,m);h(a[0],a[1],l[1],l[0],0),h(l[0],l[1],c[1],c[0],3),h(c[0],c[1],u[1],u[0],3),h(u[0],u[1],[r.x,.25,0],[s.x,.25,0],3)}}return n.box([-1.6,.75,-1.1],[-1,.9,1.1],3),n.box([1.5,.75,-1.05],[2.1,.9,1.05],3),n.box([1.72,.3,-.09],[1.9,6.4,.09],3),n.box([1.1,5.6,-.06],[1.75,5.72,.06],3),n.box([.86,4.75,-.22],[1.3,5.4,.22],2),n.box([.82,5.4,-.26],[1.34,5.52,.26],5),n.geometry()}var uu=n=>Fg(n,lM(),({isBoat:t})=>!t),Ng=n=>Fg(n,hM(),({isBoat:t})=>t,"float a = sin(time * .8 + spot.x) * .05; q.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); q.y += sin(time * 1.1 + spot.z) * .16;");function Fg(n,t,e,i=""){let s=n.length,[r,o]=[Qo(s,!1),Qo(s)];n.forEach((l,c)=>{r.array.set([l.x,l.y,l.z,e(l,c)?l.size:0],c*4),o.array.set([l.turn,l.luck,1,.9+l.luck*.25],c*4)}),t.setAttribute("spot",r),t.setAttribute("look",o),t.instanceCount=s;let a=new _e(t,new Ee({uniforms:{...Oe},vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck; uniform float time;
void main(){
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  o = position; k = kind; luck = look.y; on = look.z; n = normal; vec3 q = position * vec3(1., look.w, 1.); ${i}
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:cM}));return a.frustumCulled=!1,{mesh:a,light:(l,c)=>(o.array[l*4+2]=c,o.needsUpdate=!0)}}var uM={transparent:!0,blending:lr,blendSrc:ji,blendDst:ji},dM=()=>{let n=new ni;return n.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=0,n};function Ug(n){let t=dM(),[e,i]=[Qo(n),Qo(n)];t.setAttribute("spot",e),t.setAttribute("tint",i);let s=new _e(t,new Ee({...uM,depthWrite:!1,vertexShader:`attribute vec4 spot, tint; varying vec2 u; varying vec3 c;
void main(){ u = position.xy; c = tint.rgb; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w; q.z += spot.w * 1.; gl_Position = projectionMatrix * q; if (tint.r + tint.b < .002) gl_Position = vec4(2.); }`,fragmentShader:"varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float g = pow(1. - r, 2.6) + .5 * exp(-r * r * 90.); gl_FragColor = vec4(c * g, 0.); }"}));s.frustumCulled=!1;let r=0;return{mesh:s,begin:()=>r=0,put(o,a,l,c,u,h,d){r>=n||(e.array.set([o,a,l,c],r*4),i.array.set([u,h,d,0],r*4),r++)},end(){t.instanceCount=r,e.needsUpdate=i.needsUpdate=!0}}}function Og(n){let t=[new As([[.02,0],[.6,0],[.62,.15],[.5,.9],[.42,1.5],[.38,1.95],[.28,2.26],[0,2.42]].map(([o,a])=>new At(o,a)),12),new nr(.34,12,9).translate(0,2.72,.04),new nr(.39,12,8,0,Math.PI*2,0,1.5).rotateX(-.35).translate(0,2.78,-.02)].map(o=>o.toNonIndexed()),e=new ni;for(let[o,a]of[["position",3],["normal",3]])e.setAttribute(o,new Qt(t.flatMap(l=>[...l.attributes[o].array]),a));e.setAttribute("kind",new Qt(t.flatMap((o,a)=>Array(o.attributes.position.count).fill(a)),1));let[i,s]=[Qo(n.length),Qo(n.length)];n.forEach(({x:o,y:a,z:l,size:c,luck:u,isBoat:h},d)=>{if(h)return i.array.set([o-.5,a+.5,l+.2,c*.78],d*4),s.array.set([u,0,1,0],d*4);i.array.set([o-(1.1+u*1.2)*c,a+.3*c,l+5.1*c,c*(.72+u*.22)],d*4),s.array.set([u,0,1,0],d*4)}),e.setAttribute("spot",i),e.setAttribute("look",s),e.instanceCount=n.length;let r=new _e(e,new Ee({uniforms:{...Oe},side:Cn,vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying vec4 l; varying float k; uniform float time;
void main(){ o = position; k = kind; l = look; n = normal; vec3 q = position; q.x += q.y * .03 * sin(time * .8 + look.x * 50.); q.y += look.y; p = q * spot.w + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 p, n, o; varying vec4 l; varying float k; ${zi}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  vec3 h = fract(l.x * vec3(7.3, 13.7, 29.1));
  vec3 col = k < .5 ? mix(vec3(.10,.07,.07), vec3(.34,.24,.20), h) : k < 1.5 ? mix(vec3(.52,.36,.28), vec3(.24,.14,.10), h.x) : mix(vec3(.07,.06,.06), vec3(.36,.33,.30), h.y);
  vec3 c = col * fallsOn(p, N, .3) * 1.5 + pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  c += col * vec3(1.,.55,.21) * l.z * (.30 + .70 * max(dot(N, normalize(vec3(.55, .35, .75))), 0.)) * .55;
  gl_FragColor = vec4(c, 1.);
}`}));return r.frustumCulled=!1,{mesh:r,set(o,a,l){s.array[o*4+1]=a,s.array[o*4+2]=l,s.needsUpdate=!0}}}var En=4,Ce={x:-250,y:9,z:560},[ne,me,Be,Ge]=[0,1,2,3],Jr=4,br=(n=0,t=0,e=0)=>new G(n,t,e),jr=(n,{rough:t=.85,metal:e=0,carve:i=.5,grain:s=1,rim:r=1.2,...o}={})=>cu(new Bi({color:n,roughness:t,metalness:e,...o}),{carve:i,grain:s,rim:r}),Kr=jr("#6d4a33",{rough:.62}),us=jr("#3c2a22",{rough:.7}),hs=jr("#2b2c33",{rough:.5,metal:.4}),fM=jr("#1d2338",{rough:.62,carve:.8,rim:1.1}),pM=jr("#c47a35",{rough:.8,carve:.15}),Bg=jr("#f2b13c",{rough:.3,metal:.35,carve:0,grain:.3,emissive:"#7a4405",emissiveIntensity:.55}),mM=jr("#8d93b8",{rough:.35,metal:.5,carve:0,grain:.3}),gM=new Ki({color:new Wt(3,1.75,.72)});function we(n,t,{at:e=[0,0,0],turn:i=[0,0,0],to:s}={}){let r=new _e(n,t);return r.position.set(...e),r.rotation.set(...i),r.castShadow=r.receiveShadow=!0,s?.add(r),r}var qn=(n,t,e)=>new er(n,t,e),xM={wide:{step:[2.5,.6,.22],half:.95,barrel:.78,stairs:3,box:[1.52,.02,.2],size:1},tall:{step:[1.3,1.3,.42],half:.62,barrel:-.62,stairs:5,box:[.52,0,.52],size:.74}},vM=({step:[n,t,e]})=>[0,1,2,3].map(i=>br((i-1.5)*n,(3-i)*t,(i-1.5)*e));function _M({half:n},t){let[e,i]=[215,90],s=new Si(30,13,e,i).rotateX(-Math.PI/2),{position:r}=s.attributes,[o,a]=[t[0],t[3]],l=c=>{if(c<o.x-n)return[o.y+le((o.x-n-c)/5)*2.2,o.z];if(c>a.x)return[a.y-le((c-a.x-6.5)/2.4)*5,a.z];let u=t.findLastIndex(g=>g.x<=c+.001);if(u<0)return[o.y,o.z];let[h,d]=[t[u],t[Math.min(3,u+1)]],p=d===h?0:(c-h.x)/(d.x-h.x);return[Ht(h.y,d.y,p),Ht(h.z,d.z,p)]};for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getZ(c),[d,p]=l(u),g=Math.max(0,h-p-.75),_=Math.max(0,p-1-h),m=Jo(u*.42+9,h*.42,6)-.3,f=se(.25+g*.6+_*.5);r.setX(c,u+(wn(u*.9,h*.9+5)-.5)*.5*f),r.setY(c,Math.max(-6,d-.42+m*1.9*f-g*(.9+.8*wn(u*.7,3.3))-_*.7))}return s.computeVertexNormals(),we(s,fM)}function kg(n,t=1.7){let e=new Ue,i=gn(Math.round(n*900)),s=Math.round(n*2/.24);for(let r=0;r<s;r++){let o=n*2/s;we(qn(o-.018,.06,t+(i()-.5)*.07),r%3?Kr:us,{at:[-n+o*(r+.5),-.03+(i()-.5)*.012,0],turn:[0,(i()-.5)*.012,0],to:e})}for(let r of[-1,1])we(qn(n*2+.06,.13,.1),us,{at:[0,-.13,r*(t/2-.06)],to:e});for(let r of[-1,1])for(let o of[-1,1])we(qn(.13,3.4,.13),us,{at:[r*(n-.08),-1.75,o*(t/2-.12)],to:e});return e}function yM(){let n=new Ue;we(new ei(.035,.045,2.3,10),us,{at:[0,1.15,0],to:n}),we(qn(.34,.045,.045),us,{at:[.13,2.2,0],to:n});let t=new Ue;t.position.set(.27,1.96,0),n.add(t);let e=we(new ei(.075,.06,.2,12),gM.clone(),{to:t});e.castShadow=!1;for(let s of[-.12,.12])we(new ei(.1,.09,.03,12),hs,{at:[0,s,0],to:t});we(new ka(.1,.09,12),hs,{at:[0,.18,0],to:t});let i=new or("#ffac55",0,46,1.7);return i.position.set(0,-.02,.16),t.add(i),{group:n,lamp:t,glass:e,light:i,is:0,wanted:0}}var zg={high:.66,wide:.25};function bM(){let n=new Ue,t=[[.2,0],[.235,.16],[.25,.33],[.235,.5],[.205,.65],[0,.65]].map(([e,i])=>new At(e,i));we(new As(t,20),Kr,{to:n});for(let e of[.13,.5])we(new Rs(.238,.014,6,24),hs,{at:[0,e,0],turn:[Math.PI/2,0,0],to:n});return n}function Hg(n=.27,t=.135){let e=new nr(1,40,26),{position:i}=e.attributes;for(let s=0;s<i.count;s++){let[r,o,a]=[i.getX(s),i.getY(s),i.getZ(s)],l=o>0?Math.max(0,Math.cos(r*7.4))**9*.16*o:0;i.setXYZ(s,r*n,(o>0?o*.9-l:o*.5)*t,a*t)}return e.computeVertexNormals(),we(e,pM)}function MM(n){let t=new Ue,e=new Po(n);return e.colorSpace=kn,we(qn(.46,.46,.03),Kr,{at:[0,.27,-.02],to:t}),we(new Si(.4,.4),new Bi({map:e,roughness:.9}),{at:[0,.27,.001],to:t}).castShadow=!1,t.rotation.x=-.16,t}var fu={wide:.88,high:.5,deep:.46};function SM(){let n=new Ue,{wide:t,high:e,deep:i}=fu;we(qn(t+.1,.06,i+.1),Kr,{at:[0,-.03,0],to:n});for(let o of[-1,1])we(qn(.07,1.1,i),us,{at:[o*(t/2-.04),-.6,0],to:n});we(qn(t,.04,i),us,{at:[0,.02,0],to:n});for(let o of[-1,1])for(let a of[-1,1])we(qn(.035,e,.035),hs,{at:[o*(t/2-.017),e/2,a*(i/2-.017)],to:n});for(let o of[-1,1])we(qn(t,.03,.035),hs,{at:[0,e-.015,o*(i/2-.017)],to:n});let s=new ei(.011,.011,e,8);for(let o of[-.31,-.2,.2,.31])we(s,hs,{at:[o,e/2,i/2-.017],to:n});for(let o of[-1,1])for(let a of[-.1,0,.1])we(s,hs,{at:[o*(t/2-.017),e/2,a],to:n});let r=new Ue;r.position.set(0,e+.005,-i/2),we(qn(t+.05,.05,i+.05),Kr,{at:[0,.025,i/2],to:r});for(let o of[-.29,.29])we(qn(.05,.056,i+.06),hs,{at:[o,.027,i/2],to:r});return n.add(r),{group:n,lid:r}}function wM(n){let t=new Ue,e=we(new ei(.155,.155,.07,36),mM,{turn:[Math.PI/2,0,0],to:t});e.castShadow=!0;let i=new Bi({map:n,emissive:"#ffffff",emissiveMap:n,emissiveIntensity:.3,roughness:.8});we(new Ba(.13,36),i,{at:[0,0,.037],to:t}).castShadow=!1;let s=new Ue;we(new Rs(.085,.022,8,20,Math.PI),hs,{at:[0,.07,0],to:s});for(let r of[-1,1])we(new ei(.022,.022,.1,8),hs,{at:[r*.085,.03,0],to:s});return s.position.y=.12,t.add(s),{group:t,bow:s,material:i}}var TM=18,Of=.15,du=.056,EM=[{who:"ida",props:!1,turn:.5},{seed:9,props:!1,turn:.22,look:{garment:"coat",head:"beanie",hair:"bob",beard:0,belly:0,hunch:0,scarf:!0,shawl:!1,height:1.68,colors:{coat:"#3f7f56",accent:"#e0c690",legs:"#2b3b3a",skin:"#c98860",hair:"#3a2419"}}},{seed:33,props:!1,turn:-.12,look:{garment:"jacket",hem:.72,flare:.035,belt:!1,collar:!0,head:"hat",hair:"short",beard:0,belly:.4,hunch:0,scarf:!1,shawl:!1,height:1.76,colors:{coat:"#3a6ea5",accent:"#a5432f",legs:"#33364a",skin:"#8a5436",hair:"#2c1a14"}}},{who:"tomas",props:!1,turn:-.42}];function Vg(n,t,e){let i=new Ue;i.scale.setScalar(En),i.position.set(Ce.x,Ce.y,Ce.z),n.add(i);let s=new Ga("#7d8ad6","#2b2230",.9),r=(b,S)=>(b.castShadow=!0,b.shadow.mapSize.set(1024,1024),Object.assign(b.shadow.camera,{left:-S,right:S,top:S*.8,bottom:-S*.8,near:10,far:320}),b.shadow.normalBias=.12,b.shadow.radius=4,b.target.position.set(Ce.x+4,Ce.y+4,Ce.z),n.add(b,b.target),b);r(new No("#ffd0a0",1.5),34).position.set(Ce.x-60,Ce.y+66,Ce.z+110);let a=r(new No("#b9a2ff",0),34);a.position.set(Ce.x+80,Ce.y+90,Ce.z-110),n.add(s);let l=EM.map(({turn:b,...S})=>{let M=Dg(S);return M.turn=M.turnTo=b,i.add(M.group),M}),c=l.map(()=>i.add(bM()).children.at(-1)),u=l.map(()=>yM());i.add(...u.map(b=>b.group));let h=new Ue;we(qn(1.3,.06,.62),Kr,{at:[0,.79,0],to:h}),we(qn(1.34,.12,.04),us,{at:[0,.72,.3],to:h});for(let b of[-.58,.58])for(let S of[-.24,.24])we(qn(.07,.78,.07),us,{at:[b,.39,S],to:h});for(let[b,S,M,x]of[[.12,.88,-.1,.3],[.44,.88,-.02,-.3],[.28,.88,.18,.05],[.28,1.06,.03,.5]]){let T=Hg();T.position.set(b,S,M),T.rotation.y=x,h.add(T)}let d=MM(t);d.position.set(-.36,.82,.02),d.visible=!1,h.add(d),i.add(h);let p=Object.fromEntries(Object.entries(xM).map(([b,S])=>{let M=vM(S),x=new Ue;x.add(_M(S,M)),M.forEach((P,N)=>{let L=kg(S.half);if(L.position.copy(P),x.add(L),N===3){let U=kg(1);U.position.set(P.x+S.half+1.02,P.y,P.z),x.add(U);return}let k=M[N+1],q=P.x+S.half,V=k.x-S.half;for(let U=1;U<=S.stairs;U++){let X=U/(S.stairs+1),et=Math.max(.3,(V-q)/S.stairs+.04);we(qn(et,.07,.95),U%2?Kr:us,{at:[Ht(q,V,X),Ht(P.y,k.y,X)-.03,Ht(P.z,k.z,X)],to:x})}}),i.add(x);let T=(P,N,L)=>({x:Ce.x+P*En,y:Ce.y+N*En,z:Ce.z+L*En}),[I,A]=[M[0],M[3]],D=uu([{...T(I.x-S.half-1.5,I.y-.3,I.z-2.9),size:2.5,turn:.1,luck:.3},{...T(A.x+S.half+4.4,A.y-.3,A.z-3.4),size:2.4,turn:-.12,luck:.7}]);return n.add(D.mesh),D.light(0,.42),D.light(1,.42),[b,{layout:S,spots:M,own:x,huts:D.mesh}]})),g,_=Array.from({length:TM},()=>{let b=we(new ei(Of*.985,Of,du*.74,28),Bg,{to:i});return we(new Rs(Of*.8,.011,6,28),Bg,{at:[0,du*.37,0],turn:[Math.PI/2,0,0],to:b}),b.visible=!1,{mesh:b,owner:void 0,place:0,turn:Math.random()*6}}),m=new Po(e);m.colorSpace=kn,m.anisotropy=8;let f=[ne,me,Be].map(()=>{let b={...SM(),lock:wM(m),is:0,wanted:0,lift:1,isOpen:!0,shine:0,rattle:0,place:br()};return Object.assign(b.lock,{is:0,wanted:0,bowIs:0,isOpen:!1,way:void 0}),i.add(b.group,b.lock.group),b}),y=Hg(.3,.15);l[Ge].hold(y,"both"),y.position.set(0,.02,.1);let E={group:i,people:l,lanterns:u,coins:_,code:d,boxes:f,get spots(){return g.spots},get half(){return g.layout.half},lay(b){g=p[b?"tall":"wide"];for(let x of Object.values(p))x.own.visible=x.huts.visible=x===g;let{spots:S,layout:M}=g;l.forEach((x,T)=>{x.guest||(x.group.position.copy(S[T]),c[T].position.set(S[T].x+M.barrel,S[T].y,S[T].z+.42),u[T].group.position.set(S[T].x-(M.half-.12)*Math.sign(M.barrel),S[T].y,S[T].z-.62),u[T].group.scale.x=Math.sign(M.barrel))}),f.forEach((x,T)=>x.place.set(...M.box).add(S[T])),h.position.set(S[3].x+M.half+.72,S[3].y,S[3].z+.1),l[ne].guest&&E.visit(!0)},at(b,S=0,M=0,x=0){let T=g.spots[b];return{x:Ce.x+(T.x+S)*En,y:Ce.y+(T.y+M)*En,z:Ce.z+(T.z+x)*En}},pile:b=>_.filter(S=>S.owner===b),till(b,S=0){let{x:M,y:x,z:T}=c[b].position;return{x:Ce.x+M*En,y:Ce.y+(x+zg.high+S)*En,z:Ce.z+T*En}},deal(b,{drops:S=!1,only:M}={}){if(!M)for(let x of _)x.owner=x.way=void 0;b.forEach((x,T)=>{if(!(M&&!M.includes(T))){for(let I of E.pile(T))I.owner=void 0;_.filter(I=>I.owner===void 0).slice(0,x).forEach((I,A)=>Object.assign(I,{owner:T,place:A,way:S?{t:-A*.09,seconds:.4,from:void 0}:void 0}))}})},give(b,S,M=1/0,{seconds:x=.75,apart:T=.07,onLand:I=()=>{}}={}){let A=E.pile(b).sort((P,N)=>N.place-P.place).slice(0,M),D=E.pile(S).length;return A.forEach((P,N)=>Object.assign(P,{owner:S,place:D+N,way:{t:-N*T,seconds:x,from:P.mesh.position.clone(),onLand:()=>I(N)}})),A.length*T+x},visit(b){let S=l[ne];if(S.guest=b,!b)return E.lay(g===p.tall);S.group.position.set(g.spots[3].x+g.layout.half+1.72,g.spots[3].y,g.spots[3].z+.12)},lockAt:b=>f[b].lock.group.getWorldPosition(br()),overBox(b,S=0){let{x:M,y:x,z:T}=f[b].place;return{x:Ce.x+M*En,y:Ce.y+(x+(fu.high+S)*g.layout.size)*En,z:Ce.z+T*En}},showLock(b){let{lock:S}=f[Be];S.held=br(...b),S.isOpen=!1,S.wanted=1},handOutLock(b){let S=f[Be].lock.held??f[Be].lock.from,{lock:M}=f[b];Object.assign(M,{held:void 0,from:S,isOpen:!0,wanted:1,is:b===Be?M.is:1,way:{t:0}})},box(b,{isThere:S,isOpen:M,isLocked:x}){let T=f[b];S!==void 0&&(T.wanted=T.lock.wanted=S?1:0),M!==void 0&&(T.isOpen=M),x!==void 0&&(T.lock.isOpen=!x)},handOver(){let[b,S]=[l[ne],l[Ge]],M=i.worldToLocal(y.getWorldPosition(br()));S.hold(null,"both"),i.add(y),E.loafWay={t:0,from:M,done:()=>(b.hold(y,"both"),y.position.set(0,.02,.1))}},loaf:(b=br())=>y.getWorldPosition(b),update(b,S,M){a.intensity=7*M,l.forEach((A,D)=>{if(!A.group.visible)return;let P=A.guest?void 0:g.spots[D];A.back=sn(A.back??0,A.backTo??0,b,3.2),P&&A.group.position.set(P.x,P.y,P.z-A.back*.75),A.now=sn(A.now??A.turn,A.turnTo,b,4.5),A.group.rotation.y=A.now,A.update(b)}),u.forEach((A,D)=>{A.is=sn(A.is,A.wanted,b,3.5);let P=A.is*(1+.05*Math.sin(S*9+D*2)*Math.sin(S*4.1+D));A.light.intensity=46*P,A.glass.material.color.setRGB(.06+3*P,.05+1.75*P,.05+.72*P),A.lamp.rotation.z=Math.sin(S*1.3+D)*.05});let{size:x}=g.layout;f.forEach((A,D)=>{let{group:P,lid:N,lock:L,place:k}=A;A.is=sn(A.is,A.wanted,b,7),A.lift=sn(A.lift,A.isOpen?1:0,b,9),A.shine=sn(A.shine,0,b,1.3),A.rattle=Math.max(0,A.rattle-b),P.visible=A.is>.02,P.position.copy(k),P.scale.setScalar(Math.max(.001,A.is*x)),N.rotation.x=-1.75*A.lift,L.is=sn(L.is,L.wanted,b,7),L.bowIs=sn(L.bowIs,L.isOpen?1:0,b,16),L.bow.position.y=.12+.07*L.bowIs,L.bow.rotation.y=.9*L.bowIs,L.material.emissiveIntensity=.3+.7*A.shine,L.group.visible=L.is>.02&&(P.visible||!!(L.held||L.way));let q=br(0,fu.high-.1,fu.deep/2+.05).multiplyScalar(x).add(k),V=x;if(L.held)L.group.position.copy(g.spots[Ge]).add(L.held),V=1.45;else if(L.way){L.way.t+=b/.95;let X=Gn(se(L.way.t));L.group.position.copy(g.spots[Ge]).add(L.from).lerp(q,X),L.group.position.y+=Math.sin(X*Math.PI)*.5,V=Ht(1.45,x,X),L.way.t>=1&&(L.way=void 0)}else L.group.position.copy(q);let U=Math.sin(A.rattle*42)*Math.min(1,A.rattle*2.5);L.group.rotation.set(0,0,U*.28),N.rotation.x-=Math.abs(U)*.05,L.group.scale.setScalar(Math.max(.001,L.is*V))});let T=(A,D,P)=>{if(A>=Jr){let{x:q,y:V,z:U}=f[A-Jr].place;return[q+(D%2?.215:-.215)*x,V+(.04+du*(Math.floor(D/2)+.5))*x,U+.02*x]}let{x:N,y:L,z:k}=c[A].position;return[N+Math.sin(P*5)*.03,L+zg.high+du*(D+.5),k+Math.cos(P*5)*.03]};for(let A of _){let{mesh:D,owner:P,place:N,way:L}=A;if(D.visible=P!==void 0&&!(L&&!L.from&&L.t<0),P===void 0)continue;let k=T(P,N,A.turn);if(D.scale.setScalar(sn(D.scale.x,P>=Jr?x:1,b,6)),L){L.t+=b/L.seconds;let q=se(L.t),V=L.from??br(k[0],k[1]+.9,k[2]),U=L.from?Gn(q):q*q;D.position.set(Ht(V.x,k[0],U),Ht(V.y,k[1],U)+(L.from?Math.sin(q*Math.PI)*.55:0),Ht(V.z,k[2],U)+(L.from?Math.sin(q*Math.PI)*.45:0)),D.rotation.set(L.from?Math.sin(q*Math.PI)*1.3:0,A.turn,L.from?q*Math.PI*2:0),q>=1&&(A.way=void 0,L.onLand?.())}else D.position.set(...k),D.rotation.set(0,A.turn,0)}let{loafWay:I}=E;if(I){I.t+=b/1.1;let A=se(I.t),D=l[ne].group.position;y.position.set(Ht(I.from.x,D.x-.3,Gn(A)),Ht(I.from.y,D.y+.8,Gn(A))+Math.sin(A*Math.PI)*.22,Ht(I.from.z,D.z+.3,Gn(A))),A>=1&&(E.loafWay=void 0,I.done())}}};return E}var Gg=[46,26,40],ta={time:Oe.time,wet:Oe.wet,eye:Oe.eye,blur:{value:1},shape:{value:new At},turn:{value:new Xt}};function Wg(n){let t=gn(3),e=new ni;e.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=Float32Array.from({length:n*4},(r,o)=>o%4<3?t()*Gg[o%4]:t());e.setAttribute("spot",new Mi(i,4)),e.instanceCount=n;let s=new _e(e,new Ee({uniforms:ta,side:Cn,transparent:!0,depthTest:!1,depthWrite:!1,blending:lr,blendSrc:ji,blendDst:Ya,vertexShader:`attribute vec4 spot; uniform float time, blur, wet; uniform vec3 eye; uniform vec2 shape; uniform mat3 turn;
varying vec2 u; varying float along, a; flat varying vec2 side;
const vec3 box = vec3(${Gg.join(".,")}.);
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
}`}));return s.frustumCulled=!1,s}var pu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},AM=new Cs(-1,1,1,-1,0,1),Bf=class extends hn{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},RM=new Bf,mu=class{constructor(t){this._mesh=new _e(RM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,AM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ea=class n extends pu{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,o,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new yn(r,o,{type:mn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new yn(r,o,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=qg;this.highPassUniforms=sl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sl.clone(gu.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:gu.vertexShader,fragmentShader:gu.fragmentShader,premultipliedAlpha:!0,blending:Is,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new Ki,this._fsQuad=new mu(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ee({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ea.BlurDirectionX=new At(1,0);ea.BlurDirectionY=new At(0,1);var CM=document.querySelector("#storm"),We=new Oh({canvas:CM,powerPreference:"high-performance",antialias:!1});We.outputColorSpace=Dr;We.setClearColor(0,0);We.autoClear=!1;var Te=new In(46,1,1,9e3),Ei=new In(46,1,1,9e3),Qr=new Ji,vu=new Ji,_u=new Ji,zf=new Ji,IM=new Ji,Zg=new Ji;Zg.add(Wg(innerWidth<700?2600:5200));var kf=new _e(new Si(2,2));kf.frustumCulled=!1;var LM=new Cs(-1,1,1,-1,0,1),PM="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",to=n=>new yn(4,4,{type:mn,...n}),Il=to({samples:4,depthTexture:new Oi(4,4,pi)}),Hf=to({depthBuffer:!1}),bu=to({depthBuffer:!1}),Vf=to({}),Gf=to({depthBuffer:!1}),yu=to({depthBuffer:!1}),Wf=to({depthBuffer:!1});Xr.mirror.value=Vf.texture;Xr.sky.value=bu.texture;var qf=(n,t,e={})=>new Ee({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:PM,fragmentShader:n,...e}),$g=qf(`varying vec2 uv_; uniform sampler2D picture; uniform vec2 dot_;
void main(){ vec4 c = texture2D(picture, uv_) * .25;
for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 d = vec2(cos(a), sin(a)); c += texture2D(picture, uv_ + d * dot_ * 1.2) * .115; c += texture2D(picture, uv_ + vec2(d.x - d.y, d.x + d.y) * dot_ * 1.3) * .0725; }
gl_FragColor = c; }`,{picture:{value:Hf.texture},dot_:{value:new At}}),Xg=qf(`varying vec2 uv_;
uniform sampler2D picture, depth, clouds, flashes; uniform mat4 back; uniform float thick;
${zi}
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
    float into = smoothstep(${Bs-170}., ${Bs+30}., p.y + (wisp - .75) * 210.);
    float veil = 1. - exp(-pow(far / 1250., 1.7) * (.55 + .5 * wet));
    // Banks of mist lie on the slope.
    float bank = smoothstep(.62, 1.15, wisp) * smoothstep(20., 120., p.y) * .30 * wet;
    vec3 mist = vec3(.028,.033,.058) + glow * .42 * mix(vec3(1.), VIOLET, .85);
    c = mix(c, mist, clamp(bank * smoothstep(120., 500., far), 0., 1.));
    c = mix(c, mist * 1.05, veil * (p.y < .5 ? mix(.72, 1., smoothstep(700., 2300., far)) : 1.));
    c = mix(c, above, into);
  }
  // Every light hangs in the wet air.
  for (int i = 0; i < ${oi}; i++) {
    if (i >= lampCount) break;
    if (lampAt[i].w < 0.) continue;
    vec3 v = lampAt[i].xyz - eye; float b = dot(v, ray), size = lampAt[i].w * .6 + 6., q = sqrt(max(dot(v, v) - b * b, 0.) + size * size);
    float s = (atan((far - b) / q) + atan(b / q)) / q;
    c += lampIs[i] * mix(vec3(.80,.72,1.), VIOLET, clamp(q / 200., 0., .9)) * s * thick * exp(-q * .0016) * (.35 + .65 * wet) * smoothstep(${Bs+260}., ${Bs-60}., lampAt[i].y);
  }
  vec4 f = texture2D(flashes, uv_);
  c = c * (1. - clamp(f.a, 0., 1.)) + f.rgb;
  gl_FragColor = vec4(c, 1.);
}`,{...Oe,picture:{value:Il.texture},depth:{value:Il.depthTexture},clouds:{value:bu.texture},flashes:{value:Gf.texture},back:{value:new Gt},thick:{value:.1}}),na=new ea(new At(256,256),.4,.72,1),Ll={picture:{value:yu.texture},drops:{value:Wf.texture},clock:{value:0},light:{value:1},shape:{value:1},wideGlow:{value:new G}},DM=qf(`varying vec2 uv_; uniform sampler2D picture, drops; uniform float clock, light, shape; uniform vec3 wideGlow;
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
}`,Ll),Rl=1,Cl=1;function Jg({W:n,H:t,ratio:e}){[Rl,Cl]=[n,t],We.setPixelRatio(e),We.setSize(Rl,Cl,!1);let[i,s]=[Math.round(Rl*e),Math.round(Cl*e)];for(let l of[Il,Gf,yu,Wf])l.setSize(i,s);Vf.setSize(Math.round(i*.4),Math.round(s*.4));let r=Math.min(.5,470/Math.max(i,s)),[o,a]=[Math.round(i*r),Math.round(s*r)];Hf.setSize(o,a),bu.setSize(o,a),$g.uniforms.dot_.value.set(1/o,1/a),na.setSize(i>>1,s>>1),vr.shape.value.set(i,s),vr.thin.value=e,ta.shape.value.set(i,s),Ll.shape.value=Rl/Cl,Te.aspect=Rl/Cl}var Kg=new Set,xu=(n,t)=>{Kg.has(n)||(kf.material=n,We.setRenderTarget(t),We.render(kf,LM))},Yg=new Gt().makeScale(1,-1,1),NM=new Gt().makeScale(-1,1,1);function jg(n){Te.updateProjectionMatrix(),Te.updateMatrixWorld(),Oe.eye.value.copy(Te.position);let t=new Gt().multiplyMatrices(Te.matrixWorld,Te.projectionMatrixInverse);yl.uniforms.back.value.copy(t),yl.uniforms.frame.value=(yl.uniforms.frame.value+1)%64,Xg.uniforms.back.value.copy(t),Xr.skyBy.value.multiplyMatrices(Te.projectionMatrix,new Gt().extractRotation(Te.matrixWorldInverse)),ta.turn.value.setFromMatrix4(Te.matrixWorld),xu(yl,Hf),xu($g,bu),Ei.projectionMatrix.multiplyMatrices(NM,Te.projectionMatrix),Ei.projectionMatrixInverse.copy(Ei.projectionMatrix).invert(),Ei.matrixWorldInverse.multiplyMatrices(Te.matrixWorldInverse,Yg),Ei.matrixWorld.copy(Ei.matrixWorldInverse).invert(),Ei.matrixAutoUpdate=Ei.matrixWorldAutoUpdate=!1,Xr.mirrorBy.value.multiplyMatrices(Ei.projectionMatrix,Te.matrixWorldInverse).multiply(Yg),We.setRenderTarget(Vf),We.clear();for(let e of Qr.children)e.userData.thin?.(.35);We.render(Qr,Ei);for(let e of Qr.children)e.userData.thin?.(1);We.render(vu,Ei),vr.depth.value=null,vr.isMirror.value=1,We.render(_u,Ei),vr.isMirror.value=0,We.setRenderTarget(Il),We.clear(),We.render(Qr,Te),We.render(zf,Te),We.render(vu,Te),vr.depth.value=Il.depthTexture,We.setRenderTarget(Gf),We.clear(),We.render(_u,Te),We.render(IM,Te),xu(Xg,yu),Kg.has(na)||na.render(We,null,yu,n,!1),We.setRenderTarget(Wf),We.clear(),We.render(Zg,Te),xu(DM,null)}var Qg={en:{title:"The Flash Runs Back",slow:"Tom\xE1s puts a warm loaf on the counter. The average wait for a new Bitcoin block is ten minutes. Space in each block is limited. The whole world shares it.",idea:"Two people lock bitcoin into a channel. They can change their shares over and over. When they close it together, Bitcoin records the final split. Channels like these form the Lightning Network.",bank:"There are twelve points of light in the channel. Tom\xE1s has ten and Ida has two. The loaf costs five. Which of them can send five right now?",route:"Tom\xE1s could. Ida is three short. That\u2019s liquidity. What matters is how much can move in the right direction. But there\u2019s another way through.",problem:"The other route runs through two strangers. What stops the first one from just keeping the money?",stepOne:"Tom\xE1s has his device pick a secret. He sends out only its fingerprint. Imagine a lock that opens only for the matching secret.",stepTwo:"Ida locks up seven points of light. The first stop locks up six of its own. The second locks up five for Tom\xE1s. All three locks open to the same secret.",stepThree:"Tom\xE1s opens the last box and gets his five. Now his neighbour knows the secret. He claims six. And the one before him gets seven.",fees:"Each stop receives one more point than it passes on. That\u2019s its fee. The balances in the channels have shifted. The total in each channel is unchanged.",safe:"What if the payment fails? Without the secret the box stays locked. If someone drops out, the parties can release the funds. In a dispute they may have to wait for time limits to expire.",time:"The deadline at the bakery comes first. That leaves the previous stop time to use the secret to claim its money. It can go to the Bitcoin network if necessary.",quick:"Here\u2019s what Ida sees. She scans the invoice and confirms. A few seconds later the bread is paid for.",take:"The payment goes forward. Confirmation runs back. That\u2019s how Ida can pay through strangers when she finds a route with enough room.",next:"And who gets to know what Ida bought?",s1:"A secret and a lock",s2:"Three promises",s3:"The secret runs back",cues:{page:"average wait",room:"Space in",aside:"into a channel",later:"close it",name:"Channels like",keep:"stops",lock:"fingerprint",only:"matching secret",first:"seven",second:"six",third:"five for",learns:"Now his",six:"claims six",seven:"gets seven",drops:"drops out",back:"release",few:"A few seconds",paid:"paid for"},ida:"Ida",tomas:"Tom\xE1s, baker",firstStop:"Stop A",secondStop:"Stop B",page:"The next page of the book",book:"The book",minutes:"10 min on average",full:"full",bread:"Ida\u2019s bread",waits:"waits in this example",aside:"set aside for this",written:"final balances at closing",keeps:"without a lock?",nothing:"gets nothing",secret:"his secret",paid:"paid",extra:"one point kept",shut:"stays shut",gone:"drops out",returned:"back with Ida",scan:"Scan to pay",wait:"One moment",done:"Paid",wordForBread:"Cinnamon star",truth:["A Lightning channel has a balance on each side. The twelve points, five for bread and one per stop are round numbers for this story. Real limits also depend on reserves, fees and pending payments. Directly Ida has two. She has nine in her channel to the first stop.","Only the amounts being forwarded appear on the steps. When the payment succeeds the three channels change from 9/3 to 2/10, 7/5 to 1/11 and 10/2 to 5/7. Each still holds twelve. No new coins have been created.","The name \u201CCinnamon star\u201D on the card represents 32 random bytes made on your device. Each box in the film checks the same SHA-256 fingerprint. A conditional payment of this kind is called a hash time locked contract, or HTLC. The phone and code are illustrations.","An agreed cancellation can release funds early. Otherwise block heights determine deadlines. The incoming HTLC expires later than the outgoing one, leaving time to make a claim. The 40-block steps here are an example, not a network constant. A node or a service acting for it must respond in time.","In a common cloud-to-ground strike a faint leader comes down and a much brighter return stroke travels up. Our slow-motion flash follows that path. Lightning payments need a suitable route, available participants and enough capacity in the right direction."]},de:{title:"Der Blitz l\xE4uft zur\xFCck",slow:"Tom\xE1s legt das warme Brot auf den Tresen. Bis zum n\xE4chsten Bitcoin-Block vergehen im Mittel zehn Minuten. Der Platz im Block ist begrenzt. Und alle teilen ihn sich.",idea:"Zwei Menschen legen Bitcoin in einem Kanal fest. Sie k\xF6nnen ihre Anteile immer wieder neu aufteilen. Beim gemeinsamen Schlie\xDFen kommt der Endstand ins Bitcoin-Buch. Solche Kan\xE4le bilden das Lightning-Netz.",bank:"Zw\xF6lf Lichtpunkte im Kanal. Zehn geh\xF6ren Tom\xE1s und zwei geh\xF6ren Ida. Das Brot kostet f\xFCnf. Wer von beiden kann gerade f\xFCnf verschicken?",route:"Tom\xE1s k\xF6nnte es. Ida fehlen drei. Das ist Liquidit\xE4t. Entscheidend ist, wie viel in die richtige Richtung flie\xDFen kann. Aber da ist noch ein Weg.",problem:"Auf dem Umweg liegen zwei fremde Stationen. Was h\xE4lt die erste davon ab, das Geld einfach zu behalten?",stepOne:"Tom\xE1s l\xE4sst sein Ger\xE4t ein Geheimnis ziehen. Er gibt nur dessen Fingerabdruck heraus. Stell ihn dir wie ein Schloss vor. Nur das passende Geheimnis \xF6ffnet es.",stepTwo:"Ida legt sieben Lichtpunkte unter Verschluss. Die erste Station bindet sechs eigene. Die zweite f\xFCnf f\xFCr Tom\xE1s. Alle drei Schl\xF6sser passen zum gleichen Geheimnis.",stepThree:"Tom\xE1s \xF6ffnet die letzte Kiste und bekommt seine f\xFCnf. Jetzt kennt sein Nachbar das Geheimnis. Er holt sich sechs. Und die Station davor bekommt sieben.",fees:"Jede Station erh\xE4lt einen Punkt mehr, als sie weitergibt. Das ist ihre Geb\xFChr. Die Anteile in den Kan\xE4len haben sich verschoben. Die Summe in jedem Kanal ist gleich geblieben.",safe:"Was passiert bei einem Abbruch? Ohne das Geheimnis bleibt die Kiste zu. Steigt jemand aus, k\xF6nnen die Beteiligten die Betr\xE4ge wieder freigeben. Im Streitfall m\xFCssen sie Fristen abwarten.",time:"Die Frist bei Tom\xE1s endet zuerst. So hat die Station davor noch Zeit, mit dem Geheimnis das eigene Geld einzufordern. Zur Not direkt auf Bitcoin.",quick:"Ida sieht davon nur das hier. Sie scannt die Rechnung und best\xE4tigt. Ein paar Sekunden sp\xE4ter ist das Brot bezahlt.",take:"Das Geld geht nach vorn. Die Best\xE4tigung l\xE4uft zur\xFCck. So kann Ida \xFCber Fremde bezahlen, sobald sie einen passenden Weg findet.",next:"Und wer erf\xE4hrt dabei, was Ida gekauft hat?",s1:"Geheimnis und Schloss",s2:"Drei Zusagen",s3:"Das Geheimnis l\xE4uft zur\xFCck",cues:{page:"Bis zum n\xE4chsten",room:"Der Platz",aside:"Kanal fest",later:"gemeinsamen",name:"Solche Kan\xE4le",keep:"Was h\xE4lt",lock:"Fingerabdruck",only:"passende Geheimnis",first:"sieben",second:"sechs",third:"f\xFCnf f\xFCr",learns:"Jetzt kennt",six:"holt sich sechs",seven:"bekommt sieben",drops:"Steigt jemand",back:"wieder freigeben",few:"Ein paar Sekunden",paid:"Brot bezahlt"},ida:"Ida",tomas:"Tom\xE1s, B\xE4cker",firstStop:"Station A",secondStop:"Station B",page:"Die n\xE4chste Seite im Buch",book:"Das Buch",minutes:"im Mittel 10 Minuten",full:"voll",bread:"Idas Brot",waits:"wartet in diesem Beispiel",aside:"daf\xFCr beiseitegelegt",written:"Endstand beim Schlie\xDFen",keeps:"ohne Schloss?",nothing:"bekommt nichts",secret:"sein Geheimnis",paid:"bezahlt",extra:"ein Punkt Geb\xFChr",shut:"bleibt zu",gone:"steigt aus",returned:"wieder bei Ida",scan:"Scannen und zahlen",wait:"Einen Moment",done:"Bezahlt",wordForBread:"Zimtstern",truth:["Jeder Kanal hat auf beiden Seiten ein Guthaben. Zw\xF6lf Punkte, f\xFCnf f\xFCrs Brot und einer je Station sind runde Zahlen f\xFCr dieses Beispiel. Tats\xE4chlich z\xE4hlen auch Reserven, Geb\xFChren und laufende Zahlungen. Ida hat im direkten Kanal zwei Punkte. Im Kanal zur ersten Station hat sie neun.","Auf der Treppe liegen nur die weitergereichten Betr\xE4ge. Bei Erfolg \xE4ndern sich die drei Kan\xE4le von 9/3 auf 2/10, von 7/5 auf 1/11 und von 10/2 auf 5/7. Jeder enth\xE4lt weiter zw\xF6lf. Es sind keine neuen M\xFCnzen entstanden.","\u201EZimtstern\u201C auf der Karte steht f\xFCr 32 zuf\xE4llige Bytes, die auf deinem Ger\xE4t entstehen. Jede Kiste im Film pr\xFCft denselben SHA-256-Fingerabdruck. Solche bedingten Zahlungen hei\xDFen Hash Time Locked Contracts, kurz HTLCs. Das Telefon und sein Code sind Illustrationen.","Bei einvernehmlichem Abbruch k\xF6nnen die Beteiligten die Betr\xE4ge fr\xFCh freigeben. Sonst z\xE4hlen Fristen in Bitcoin-Bl\xF6cken. Die eingehende Zusage gilt l\xE4nger als die ausgehende. So kann die Station ihren Anspruch noch durchsetzen. Der Abstand von 40 Bl\xF6cken ist ein Beispiel. Der Knoten oder ein beauftragter Dienst muss rechtzeitig reagieren.","Bei einer h\xE4ufigen Art von Wolke-Erde-Blitz wandert ein schwacher Leitblitz abw\xE4rts. Die helle R\xFCckentladung l\xE4uft aufw\xE4rts. Dieser Bewegung folgt die Zeitlupe. Eine Lightning-Zahlung braucht einen geeigneten Weg, erreichbare Stationen und genug Liquidit\xE4t in der richtigen Richtung."]}};var t1={en:{slow:10.43,idea:12.82,bank:10.46,route:9.23,problem:5.99,stepOne:8.66,stepTwo:10.25,stepThree:9.46,fees:10.82,safe:12.73,time:10.22,quick:7.18,take:7.66,next:2.27},de:{slow:9.55,idea:11.38,bank:10.03,route:9.05,problem:5.74,stepOne:9.19,stepTwo:9.4,stepThree:8.36,fees:10.1,safe:10.15,time:9.37,quick:6.43,take:7.53,next:2.2}};var Bl=Math.min(innerWidth,innerHeight)<600,{sin:xi,max:Hi,min:la,hypot:t0,random:oa,abs:Tu,PI:kl}=Math,Ru=gf(),{hands:e0,deal:wr}=Ru,Ri=wr.steps.map(({amount:n})=>n);Wm(wr.lock);qm(wr.lock);var n1=uu(ee),i1=Ng(ee),Ws=Ug(700),s1=Og(ee),Pl=new Float32Array(ee.length).fill(9),ca=new au(1,Yr.map(([n,t])=>[Rf(ee[n]),Rf(ee[t])])),oe=new ou(0),Zt=Vg(Qr,Zh,ff),{people:en,lanterns:aa}=Zt;Qr.add(_g(ee),yg(ee,Bl?3400:6500),n1.mesh,i1.mesh,s1.mesh);vu.add(Ws.mesh);_u.add(oe.mesh,ca.mesh);zf.add(bg());var sa=gn(2009),Fl=new Zo(ee.length,Yr,sa),eo=new Float32Array(ee.length).fill(1),Dl=new Float32Array(ee.length).fill(1),UM=ee.map(({luck:n})=>.35+n*.8),r1=34,o1=Math.tan(r1*kl/360)*2,OM=()=>lt.isTall?[.2,.63]:lt.H<480?[.15,.62]:[.17,.7];function ra(n,t,e,i,s=0){let[r,o]=OM(),a=Hi((i-e)/(o-r),(t-n)/(lt.W/lt.H)),l=(o-r)*a-(i-e),[c,u]=[(n+t)/2,e-l/2+(o-.5)*a],h=[Ce.x+c*En,Ce.y+u*En,Ce.z+s*En];return{at:[h[0],h[1]+.9,h[2]+a*En/o1],to:h,fov:r1,tall:a}}var Ze=n=>Zt.spots[n],Cu={all:()=>ra(Ze(0).x-Zt.half-.1,Ze(3).x+Zt.half+.5,Ze(3).y,Ze(0).y+1.7),first:()=>Xf(0),second:()=>Xf(1),third:()=>Xf(2),baker:()=>ra(Ze(3).x-1.1,Ze(3).x+1.7,Ze(3).y,Ze(3).y+2.05,Ze(3).z),counter:()=>ra(Ze(3).x-.75,Ze(3).x+Zt.half+2.25,Ze(3).y,Ze(3).y+2.1,Ze(3).z),calm:()=>lt.isTall?ra(Ze(1).x-.9,Ze(3).x+3.15,Ze(3).y,Ze(1).y+1.8):ra(Ze(0).x+.8,Ze(3).x+4,Ze(3).y,Ze(0).y+1.6),sky:()=>lt.isTall?{at:[Ce.x+14,24,776],to:[Ce.x+26,190,80],fov:58}:{at:[Ce.x+52,34,740],to:[Ce.x+72,176,80],fov:58},bay:()=>lt.isTall?{at:[-10,330,700],to:[16,112,-60],fov:60}:{at:[-86,236,800],to:[-50,104,0],fov:55}},Xf=n=>ra(Ze(n).x-.95,Ze(n+1).x+.95,Ze(n+1).y,Ze(n).y+1.7),n0=()=>lt.H/Cu.all().tall<88,Ol=(n,t="all")=>n0()?n:t,ke={at:new G,to:new G,fov:50,shake:0},li={from:void 0,name:"all",k:1};function vi(n,t=0){if(n===li.name&&li.k>=1)return lt.wait(0);li={from:t?{at:ke.at.clone(),to:ke.to.clone(),fov:ke.fov}:void 0,name:n,k:t?0:1};let e=li;return t?lt.during(ye?t*.8:t,i=>e===li&&(e.k=i)):void 0}var no=new G;function BM(n){let t=Cu[li.name](),e=Gn(li.k);ke.at.fromArray(t.at),ke.to.fromArray(t.to),ke.fov=t.fov,li.from&&li.k<1&&(ke.at.lerpVectors(li.from.at,no.copy(ke.at),e),ke.to.lerpVectors(li.from.to,no.copy(ke.to),e),ke.fov=Ht(li.from.fov,t.fov,e)),Te.position.copy(ke.at);let i=Hi(.06,ke.at.distanceTo(ke.to)*.0016);ye||(Te.position.x+=(xi(n*.31)+.5*xi(n*.73+1))*i*1.6,Te.position.y+=(xi(n*.27+2)+.5*xi(n*.61))*i,Te.position.x+=xi(n*41)*ke.shake*i,Te.position.y+=xi(n*37+1)*ke.shake*i),Te.position.y=Hi(Te.position.y,6),Te.fov=ke.fov,Te.lookAt(ke.to),Te.updateProjectionMatrix(),Te.updateMatrixWorld()}var Ci=({x:n,y:t,z:e})=>(no.set(n,t,e).project(Te),{x:(no.x*.5+.5)*lt.W,y:(.5-no.y*.5)*lt.H}),i0=({x:n,y:t,z:e})=>En*lt.H/(2*Math.tan(Te.fov*kl/360)*no.set(n,t,e).distanceTo(Te.position)),ha=(n,t,e,i=.4,s=0)=>()=>{let r=Zt.at(n,t,e,i),o=se(i0(r)/128,.78,1.25),{x:a,y:l}=Ci(r);return{x:a,y:l-s*o,k:o}},a1=(n,t,e)=>()=>{let[i,s,r]=[n(),t(),Gn(e())];return{x:Ht(i.x,s.x,r),y:Ht(i.y,s.y,r)-xi(r*kl)*34,k:Ht(i.k,s.k,r)}},Xs={light:0,wanted:0,at:{x:-126,y:632,z:80}},Nl=[],ia=(n,t,e,i=[1,.95,1.1])=>e>.003&&Nl.push({at:n,size:t,strong:e,tint:i}),kM=(n,t,e)=>n>t?0:.3+.9*Math.exp(-(t-n)/(e*.22))+.55*Math.exp(-(t-n)/e),ds={value:0,last:-9};function zM(n,t,e){let i=!ye&&n>ds.value+.25&&e-ds.last>1.1;i&&(ds.last=e);let s=i||e-ds.last<.09?60:ye?.9:1.6;return ds.value=n>ds.value?la(n,ds.value+s*t):Hi(n,ds.value-(ye?.8:2.4)*t),ds.value}var Mu=0,Ai={t:3,at:{x:0,y:900,z:-1400},light:0,wanted:0};function HM(n,t){Nl=[],Xs.light=sn(Xs.light,Xs.wanted,n,2.2),ia(Xs.at,60,Xs.light*(.85+.15*xi(t*2.1)*xi(t*.9))*.95),Ai.t-=n*(.3+.7*la(1,Tu(fs.now))),Ai.t<0&&(Ai.t=2.4+sa()*4,Ai.at={x:-1500+sa()*2600,y:780+sa()*350,z:-900-sa()*900},Ai.wanted=(ye?1.6:3.4)*(.5+sa()*.6));let e=Hi(0,Ai.light);Ai.wanted=sn(Ai.wanted,0,n,ye?.8:2.4),Ai.light=sn(Ai.light,Ai.wanted,n,6),ia(Ai.at,160,e*3*Mr.wet);let i=0,{back:s,bright:r,faint:o,out:a,long:l,tail:c}=oe.state;if(oe.isMet){if(r>.004&&s>0){for(let[h,d]of[[.9,2.4],[.72,1.5],[.45,.8],[.2,.6],[.02,.5]]){let p=kM(l*h,s,c)*r;p>0&&ia(oe.place(l*h),34,p*d*Kf.value),i+=p*d/5}s<l&&ia(oe.place(s),16,r*.9)}o>.05&&a>0&&ia(l1(a),12,o*.1)}for(let h of s0)ia(h.at,h.size,h.strong,h.tint),i+=h.strong*.05;let u=zM(i,n,t);Kf.value=i>.001?se(u/i,.02,1):1,Mu=u*.017+e*.0016,Oe.glow.value.set(Mu*.92,Mu*.86,Mu*1.1),Nl.sort((h,d)=>d.strong-h.strong),Oe.lampCount.value=la(oi,Nl.length);for(let h=0;h<oi;h++){let d=Nl[h];d&&Oe.lampAt.value[h].set(d.at.x,d.at.y,d.at.z,d.size),Oe.lampIs.value[h].set(...d?d.tint.map(p=>p*d.strong):[0,0,0])}return Su.value=sn(Su.value,1.5/(1+u*.42),n,u>.6?7:.9),Ll.light.value=Su.value,na.strength=sn(na.strength,Sr.length>5?.24:.4,n,1.5),Ll.wideGlow.value.copy(Oe.glow.value).multiplyScalar(2.2),se(u)}var Kf={value:1},Su={value:1.5},s0=[],fs={now:1,wanted:1,soon:5},Mr={wet:.55,wanted:.55},wu=(n,t=5)=>Object.assign(fs,{wanted:n,soon:t}),ua=[],e1=n=>(ua.find(t=>t.y<=n)??ua.at(-1)).out,l1=n=>ua.findLast(t=>t.out<=n)??ua[0],VM=n=>(oe.path.findLast(t=>t.y<=n)??oe.path[0]).back;async function GM(){let n=Cu.all(),t=n.at[0]+(lt.isTall?.27:.195)*o1*(lt.W/lt.H)*(n.at[2]-80);for(let e=5;!oe.isMet;e++){Xs.at={x:t+24,y:632,z:80},ua=[],oe.begin({from:Xs.at,to:{x:t,y:0,z:80},cell:13,seed:e,pull:.5,sharp:2.3,most:1450}),oe.state.faint=0;let i=()=>oe.growth.distance(oe.tip)<22;await lt.until(()=>{oe.grow(9);let{x:s,y:r,z:o}=oe.tip;return ua.push({x:s,y:r,z:o,out:oe.length}),i()||oe.growth.sites.length>=1440}),i()&&oe.meet()}oe.state.out=0}async function WM(n,t){let e=oe.state.out||e1(230),i=n<=0?oe.length:e1(n);oe.state.tail=420;let s=0;await lt.during(t,r=>{let o=Math.floor(r*9)/9;if(oe.state.out=Ht(e,i,ye?r:o+(r-o)*.25),oe.state.faint=sn(oe.state.faint,1,1/60,2),o!==s){s=o;let{x:a,y:l}=Ci(l1(oe.state.out));Ae.step(a/lt.W,l/lt.H,h1)}}),oe.state.out=i}function qM(n,t){let e=Hi(0,oe.state.back),i=n>=600?oe.state.long*1.04:VM(n);return lt.during(t,s=>oe.state.back=Ht(e,i,le(s)))}var Eu=new Map;function XM({channel:n,from:t},e){let{id:i}=n,s=Eu.get(i),r=(e.bright??0)*3+(e.faint??0);s&&s.weight>r||Eu.set(i,{weight:r,state:{...e,isTurned:n.a===t?0:1}})}var YM=({channel:n,from:t},e)=>ca.place(n.id,n.a===t?e:1-e);function ZM(n,{out:t,back:e=0,faint:i=0,bright:s=0,isTurned:r}){let o=ca.long[n],a=Hi(3,Math.ceil(o/16));for(let l=0;l<=a;l++){let c=l/a,u=r?c*o:(1-c)*o,h=(u<=e?s*.34:0)+(o-u<=t?i*.045:0);h>.004&&su.put(ca.place(n,c),h*Kf.value)}}var jf=n=>ca.long[n.channel.id];function $M(n){n.steps.forEach((t,e)=>{let i=jf(t),s=se(n.at-e)*i*1.02,r=se(n.back-(n.steps.length-1-e))*i*1.02;s>0&&XM(t,{out:s,back:r,faint:n.faint*Ul*(n.back>0?.6:1),bright:r>0?n.bright*Ul:0,tail:i*1.6,warm:n.warm})})}var Qf=0,c1=0,Ul=0,io=0,Yf=0,Sr=[];function JM(n,t){if(n===t||Sr.length>(Bl?34:60))return;let{steps:e}=Fl.search(n,t,1e3+Math.floor(oa()**3*4e6));if(!e||e.length>14)return;let i=$h(),s=Jh(i);if(!e.every(r=>Fl.lock(r,s)))return void e.forEach(r=>Fl.giveBack(r));Sr.push({steps:e,word:i,at:0,back:0,bright:0,faint:.55,warm:oa()**2*.9,t:0,opened:0})}function KM(){let n=Math.floor(oa()*ee.length),t=ee.map((e,i)=>i).filter(e=>e!==n&&(oa()<.12||t0(ee[e].x-ee[n].x,ee[e].z-ee[n].z)<420));t.length&&JM(n,t[Math.floor(oa()*t.length)])}function Zf(n,t){if(!Fl.open(t,n.word))throw new Error("A promise stayed shut for the right word")}function jM(n){for(Yf+=n*io;Yf>1;Yf--)KM();let t=ye?.55:1;Ul=sn(Ul,li.name==="bay"?1:.22,n,.4);let e=0;for(let i of Sr){let{steps:s}=i;if(i.at<s.length)i.at=la(s.length,i.at+n*1150*t/jf(s[Math.floor(i.at)]));else if(i.back<s.length){i.bright=.34;let r=Math.floor(i.back),o=s[s.length-1-r];for(;i.opened<r;i.opened++)Zf(i,s[s.length-1-i.opened]);if(i.opened===r&&(Zf(i,o),i.opened++,Dl[o.to]=2,Pl[o.to]=0,Qf>(r===0?.03:.075)&&(Qf=0,Ae.paid(ee[o.to].y/300,Ci(ee[o.to]).x/lt.W,.07))),i.back=la(s.length,i.back+n*1900*t/jf(o)),i.back===s.length)for(;i.opened<s.length;i.opened++)Zf(i,s[s.length-1-i.opened]);if(e<6){e++;let a=YM(o,se(1-(i.back-r))),l=t0(a.x-ke.at.x,a.y-ke.at.y,a.z-ke.at.z),c=le(se((l-60)/170)),u=(ye?.09:.36)*Ul*c;u>.003&&s0.push({at:a,size:-34,strong:u,tint:[1,.95,1.1]})}}else i.t+=n,i.bright=.34*Hi(0,1-i.t/.55)**1.4,i.faint=.55*Hi(0,1-i.t/.5);$M(i)}for(let i=Sr.length-1;i>=0;i--)Sr[i].t>.55&&(Sr.splice(i,1),c1++)}var h1=0,lt=gm({resize(n){Jg(n),Zt.lay(lt.isTall)},step(n,t){h1=t,fs.now=sn(fs.now,fs.wanted,n,fs.soon),Mr.wet=sn(Mr.wet,Mr.wanted,n,.7),Oe.time.value+=n*fs.now,Oe.wet.value=Mr.wet,ta.blur.value=Tu(fs.now)*.017,ke.shake=sn(ke.shake,0,n,2.6),BM(t),Ae.weather(fs.now,Mr.wet),Qf+=n,Eu.clear(),s0=[],jM(n),Zt.update(n,t,HM(n,t)),oe.show(),su.begin(),Yr.forEach((e,i)=>{let s=Eu.get(i);s&&ZM(i,s.state),(s||$f.has(i))&&ca.tell(i,s?s.state:{}),s?$f.add(i):$f.delete(i)}),su.end(),QM(n,t),Ym(lt.W,lt.H,lt.H*(lt.isTall?.74:lt.H<480?.75:.82))},draw:n=>lt.isBlind||lt.reading||jg(n)}),$f=new Set,hi=Um(lt,Ct,Qg,()=>Xm()),ps=Nm(lt,Ct,hi,t1),u1=0,gs=(n,t)=>(u1=lt.time,ps.tell(n,t)),Qn=(n,t,e=0)=>{let i=ps.at(n,hi.of("cues")[t]);return lt.wait(Hi(0,u1+i-lt.time-e))},ci="",r0=(n,t)=>cg(n,{film:lt,sound:Ct,teller:ps,words:hi,data:t,here:e=>ci=e});function QM(n,t){Ws.begin();let e=lt.isTall?1.25:1,i=s=>se(t0(s.x-ke.at.x,s.y-ke.at.y,s.z-ke.at.z)/420,.02,1);ee.forEach((s,r)=>{let o=eo[r];eo[r]=sn(eo[r],Dl[r]*UM[r],n,3),Dl[r]=sn(Dl[r],la(Dl[r],1.35),n,.8),Tu(o-eo[r])>.002&&(s.isBoat?i1:n1).light(r,eo[r]),Pl[r]+=n,s1.set(r,Pl[r]<.9?Tu(xi(Pl[r]/.45*kl))*.55*(1-Pl[r]):0,.35+eo[r]*.8);let a=eo[r]*(.93+.07*xi(t*3+r*9))*i(s)*.7;if(s.isBoat){let[l,c]=[Math.cos(s.turn)*1.08*s.size,xi(s.turn)*1.08*s.size],u=s.y+(5.1+xi(Oe.time.value*1.1+s.z)*.16)*s.size;Ws.put(s.x+l,u,s.z-c,12*e,.55*a,.27*a,.085*a),Ws.put(s.x+l,u,s.z-c,20,.12*a,.055*a,.016*a);return}for(let l of[-1,1])Ws.put(s.x+l*2.35*s.size,s.y+2.75*s.size,s.z+3.6*s.size,9*e,.34*a,.155*a,.045*a);Ws.put(s.x,s.y+3*s.size,s.z+5*s.size,24,.085*a,.036*a,.01*a)});for(let s of aa){if(s.is<.01)continue;let{x:r,y:o,z:a}=s.light.getWorldPosition(no);Ws.put(r,o,a,3.6,.26*s.is,.14*s.is,.048*s.is),Ws.put(r,o,a,11,.035*s.is,.017*s.is,.006*s.is)}Ws.end()}var xn=(n,t)=>en[n].lookAt(t===void 0?null:en[t]);function Iu(n,t,e=1.1){let i=Zt.at(t,0,1,.3);en[n].reachFor(new G(i.x,i.y,i.z)),en[n].pose("reach",.85,{seconds:.35}),lt.wait(e).then(()=>en[n].pose("stand",1,{seconds:.5}))}function o0(n,t=!0){let e=en[n];if(aa[n].wanted=t?1:0,t){e.group.visible=!0,e.back=1,e.backTo=0,e.turnTo=e.turn,lt.during(.35,i=>e.group.scale.setScalar(Hi(.001,le(i))));return}e.turnTo=e.turn+kl,e.backTo=1}var Ys=[],Au=n=>(Ys[n]??=Wr("name",ha(n,0,-.17,.95),{text:()=>hi.of(["ida","firstStop","secondStop","tomas"][n]),lean:[-1,1.2,-1.2,1][n]}),Ys[n]),ms=(n,t,e="",i={})=>Wr(`note ${e}`,n,{text:()=>hi.of(t),lean:oa()*3-1.5,...i}),Jf=n=>ha(n,0,lt.H<480?.7:.8,.5),d1=n=>()=>({...Ci(Zt.lockAt(n)),k:.3}),so=n=>Ci(Zt.at(n)).x/lt.W,Lu=(n,t)=>()=>{let e=Zt.till(n,0),i=se(i0(e)/128,.78,1.25),{x:s,y:r}=Ci(e);return{x:s,y:r+t*i,k:i}},tS=()=>hi.of("wordForBread"),Pu=n=>t=>Ae.coin(t,Ci(Zt.at(n)).x/lt.W);async function eS(){ci="slow",en[me].group.visible=en[Be].group.visible=!1,aa[ne].wanted=aa[Ge].wanted=1,Zt.deal([Ri[0],0,0,0]),xn(ne,Ge),xn(Ge,ne),GM().catch(uS),ps.ready("slow","idea","bank"),await Em(lt,{to:()=>({...Ci(aa[ne].light.getWorldPosition(new G)),size:34})}),Ct.mood("night",{loud:.45,open:560,seconds:2});let n=gs("slow",{rest:.7});Au(ne),Ct.cue("crust",{level:.6,pan:.37}),Ct.cue("drizzle",{level:.87}),lt.wait(.7).then(()=>Au(Ge)),await Qn("slow","page");let t=()=>({x:lt.W*(lt.isTall?.62:.52),y:lt.H*(lt.isTall?.26:lt.H<480?.35:.33),k:lt.isTall?.86:lt.H<480?.68:1}),e=pf(t,hi);Ae.paper(.5),await Qn("slow","room",.53);let i=0;await lt.during(1.7,o=>{e.fillUp(o),Math.floor(o*14)!==i&&(i=Math.floor(o*14),Ae.scratch(i))}),Ae.stamp(),await lt.wait(.5);let s=()=>{let{x:o,y:a,k:l}=t();return{x:o,y:a+152*l,k:l*1.1}},r=[ms(s,"bread","",{lean:-1}),ms(()=>({...s(),y:s().y+32*s().k}),"waits","bad",{lean:1,late:.5})];Ae.no(.5),en[ne].pose("look",.4),await n,Ti(e,...r),en[ne].pose("stand")}async function nS(){ci="idea",Ct.mood("open",{loud:.5,open:800,seconds:2});let n=gs("idea",{rest:.9});for(let r of[me,Be])o0(r),Ae.hop(r,r/3),lt.wait(.5).then(()=>Au(r)),await lt.wait(.45);await Qn("idea","aside"),Zt.deal([0,Ri[1],Ri[2]],{drops:!0,only:[me,Be]});for(let r of[me,Be])for(let o=0;o<Ri[r];o++)Ae.coin(o,r/3,.35+o*.09+(r-1)*.04);let t=[me,Be].map(r=>ms(Lu(r,lt.isTall?26:-84),"aside","good",{late:.7}));await Qn("idea","later",.28),Ti(...t),await lt.wait(.2);let e=()=>lt.isTall?{x:lt.W*.56,y:lt.H*.15,k:.8}:lt.H<480?{x:lt.W*.9,y:lt.H*.24,k:.6}:{x:lt.W*.71,y:lt.H*.17,k:.9},i=pf(e,hi,{isLater:!0});i.fillUp(.1);let s=ms(()=>{let{x:r,y:o,k:a}=e();return{x:r,y:o+a*128,k:lt.H<480?.8:1}},"written","",{lean:1});Ae.paper(.5),await Qn("idea","name"),Ti(i,s),Vi(!0),io=Bl?9:15,vi("bay",3.2),Ct.mood("lift",{loud:.65,open:1200,seconds:2}),await n,await lt.wait(1.38),io=0,await r0("direct",Ru.receipt())}var Vi=n=>Ys.forEach(t=>t?.box.classList.toggle("shown",!n));async function iS(){ci="problem",io=0,ps.ready("stepOne","stepTwo","stepThree"),Ct.mood("tense",{loud:.45,open:480,seconds:1.5}),vi(Ol("first"),2.4).then(()=>Vi(!1));let n=gs("problem",{rest:.9});await lt.wait(1.1),Iu(ne,me,1.6),xn(ne,me),xn(me,ne),await Qn("problem","keep",.42),await lt.wait(Zt.give(ne,me,1/0,{onLand:Pu(me)})),en[me].lookAt(null),en[me].turnTo=en[me].turn+2.5,en[me].backTo=.5,Ae.no(.4);let t=[ms(Lu(me,lt.isTall?26:-118),"keeps","bad")];n0()||t.push(ms(ha(Ge,0,2.12,0,0),"nothing","bad",{late:.5})),await n,await lt.wait(1.1),Ti(...t),Ae.rewind(),en[me].turnTo=en[me].turn,en[me].backTo=0,await lt.wait(Zt.give(me,ne,Ri[0],{seconds:.5,apart:.04}))}var qs;async function f1(n,t,e=1){let i={k:0};qs.at=a1(t,d1(n),()=>i.k),await lt.during(e,s=>i.k=s),qs.show(!1),Zt.boxes[n].shine=1,Ae.click(so(n)),Zt.box(n,{isLocked:!1})}async function sS(){ci="one",Ct.mood("night",{loud:.5,open:640,seconds:1.5}),ps.steps(["s1","s2","s3"],1),xn(me),xn(ne),xn(Ge),vi("baker",2);let n=gs("stepOne",{rest:.9});await lt.wait(1.6),Vi(!0);let t=lt.isTall?ha(Ge,-.3,.62,.7):ha(Ge,-.78,1.42,.5);qs=Zm(t,hi,tS),Ae.word(.8),await Qn("stepOne","lock"),Zt.showLock(lt.isTall?[.62,.55,.75]:[-.78,.68,.5]),Ae.snap(.5),await Qn("stepOne","only",.15),await f1(Be,t,.8),await lt.wait(.7),vi("all",1.6).then(()=>Vi(!1));for(let e of[ne,me,Be])Zt.box(e,{isThere:!0,isOpen:!0});await lt.wait(.5);for(let e of[ne,me,Be])Zt.handOutLock(e),Ae.hop(4-e*2,.6),await lt.wait(.3);await n,await lt.wait(1)}async function rS(){ci="two",ps.steps(["s1","s2","s3"],2),vi(Ol("first"),1.4),xn(ne,me),xn(me,ne);let n=gs("stepTwo",{rest:.5});for(let t of[ne,me,Be]){if(await Qn("stepTwo",["first","second","third"][t],t?.97:.19),t>0&&(vi(Ol(["first","second","third"][t]),1),xn(t,t+1),xn(t+1,t),await lt.wait(.53)),!e0.lock(wr.steps[t],wr.lock))throw new Error("Somebody has too little money for the box");Iu(t,t+1,1.3);let e=Zt.give(t,Jr+t,Ri[t],{seconds:.6,onLand:i=>Ae.coin(i,so(t))});await lt.wait(e+.1),Zt.box(t,{isOpen:!1}),await lt.wait(.4),Zt.box(t,{isLocked:!0}),Zt.boxes[t].shine=.5,Ae.snap(so(t)),await lt.wait(.55)}await n,await lt.wait(.5)}async function oS(){ci="three",ps.steps(["s1","s2","s3"],3),Ct.mood("warm",{loud:.5,open:900,seconds:1.5}),ps.ready("fees","safe","time");let n=gs("stepThree",{rest:.4});Vi(!0),qs.brief(),qs.at=Jf(Ge),qs.show(!0),Ae.word(.9),en[Ge].pose("sing",.6,{seconds:.3}),await lt.wait(1.1),en[Ge].pose("stand");for(let t of[Be,me,ne]){if(t!==Be&&await Qn("stepThree",t?"six":"seven",1.32),xn(t+1,t),xn(t,t+1),Iu(t+1,t,1.6),!e0.open(wr.steps[t],wr.word))throw new Error("The right word did not open the lock");await f1(t,Jf(t+1),.81),Ae.right(2-t,so(t)),await lt.wait(.22),Zt.box(t,{isOpen:!0}),await lt.wait(.24);let e=Zt.give(Jr+t,t+1,Ri[t],{onLand:Pu(t+1)});await lt.wait(e*.9);let i=ms(Lu(t+1,lt.isTall?26:-(38+Ri[t]*8)),t===Be?"paid":"extra","good");await lt.wait(.6),t===Be&&await Qn("stepThree","learns"),Ti(i),t>ne&&vi(Ol(["first","second","third"][t-1]),1);let s={k:0},r=d1(t);qs.at=a1(r,Jf(t),()=>s.k),qs.show(!0),Ae.word(so(t)),await lt.during(.8,o=>s.k=o),await lt.wait(.24)}await n,await lt.wait(.3),ps.noSteps(),Ti(qs)}async function aS(){ci="sky",Vi(!0),hi.hush(),Ct.hush(.3),wu(.35,1.5),Xs.wanted=.8,vi("sky",3.8),await WM(0,1.9),Ae.rise(1.2,.16),wu(.06,2),oe.state.tail=520,oe.state.bright=.6,await qM(632,ye?2.6:1.7),Ct.mood("home",{loud:.85,open:1500,seconds:.4}),Ct.theme("string",{beat:.42,loud:.36}),Ct.thump({note:26,loud:.8,seconds:2.6}),Ae.thunder(.9,.5),lt.wait(.5).then(()=>ke.shake=1),oe.state.tail=1500,await lt.during(3,n=>{oe.state.bright=ye?.8*(1-.6*n):Ht(1.35,.42,le(n*1.4))+.5*Math.exp(-(((n*3-.9)/.13)**2))}),wu(.8,1.6),await lt.during(1,n=>{oe.state.bright=.42*(1-n)**1.5,oe.state.faint=.6*(1-n)}),oe.state.bright=oe.state.faint=oe.state.back=0,Xs.wanted=0,await r0("shares",Ru.receipt())}async function lS(){ci="safe";let{hands:n,deal:t}=gf();lt.attempt={bank:n,retry:t};for(let o of t.steps)if(!n.lock(o,t.lock))throw new Error("Missing balance on the second attempt");Ct.mood("open",{loud:.45,open:760,seconds:2}),Zt.deal([0,0,0,0,...Ri]);for(let o of[ne,me,Be])Zt.box(o,{isOpen:!1,isLocked:!0});vi(Ol("second"),2).then(()=>Vi(!1));let e=gs("safe",{rest:1});await lt.wait(1.9),xn(Be,me),Iu(Be,me,1.6),await lt.wait(.3),Zt.boxes[me].rattle=1,Ae.rattle(so(me));let i=ms(()=>({...Ci(Zt.overBox(me,.24)),k:1}),"shut","bad",{late:.3});await Qn("safe","drops"),Ti(i),vi("all",1.4),o0(Be,!1),Ae.no(.62);let s=ms(ha(Be,0,1.95,0),"gone","bad");await Qn("safe","back",.5);for(let o of[Be,me,ne]){if(!n.giveBack(t.steps[o]))throw new Error("An unresolved box was omitted");Zt.box(o,{isOpen:!0,isLocked:!1}),Ae.back(o*2,so(o)),lt.wait(.25).then(()=>Zt.give(Jr+o,o,Ri[o],{onLand:Pu(o)})),await lt.wait(.35)}await lt.wait(1);let r=ms(Lu(ne,lt.isTall?26:-94),"returned","good");Ae.right(3,.1),xn(ne),await e,await lt.wait(.4),Ti(r,s),Vi(!0),await r0("deadlines",{ends:t.steps.map(({until:o})=>o)})}async function cS(){ci="quick",Ct.mood("warm",{loud:.5,open:900,seconds:1.5}),Mr.wanted=.25,wu(1,1),await lt.wait(.2),Vi(!0);for(let e of[ne,me,Be])Zt.box(e,{isThere:!1});Zt.visit(!0),en[ne].turnTo=-.55,xn(ne,Ge),xn(Ge,ne),en[Ge].turnTo=.5,o0(Be),Zt.code.visible=!0,vi("counter",0),io=Bl?2:4;let n=gs("quick",{rest:.9});await lt.wait(.5),Ys[ne]=Ti(Ys[ne]),Ys[Ge]=Ti(Ys[Ge]),Ys[ne]=Wr("name",()=>{let e=Zt.at(Ge,Zt.half+1.72,-.17,.95);return{...Ci(e),k:se(i0(e)/128,.78,1.25)}},{text:()=>hi.of("ida"),lean:-1}),Au(Ge);let t=$m(()=>{let e=Zt.at(Ge,Zt.half+(lt.isTall?.95:1.02),lt.isTall?2.1:1.52,.3);return{...Ci(e),k:lt.H<480?.56:lt.isTall?.78:1}},hi);en[ne].pose("reach",.8),await Qn("quick","few"),t.show("waits"),Ae.right(0,.6),await Qn("quick","paid"),t.show("done");for(let e=0;e<3;e++)Zt.give(e,e+1,Ri[e],{apart:.03,onLand:e===2?Pu(Ge):void 0});Ae.right(3,.6),Ct.thump({note:45,loud:.3}),en[ne].pose("stand"),await lt.wait(.7),Zt.handOver(),Ct.cue("crust",{level:.58,pan:.15}),Ae.paper(.6),await n,await lt.wait(.8),Ti(t)}async function hS(){ci="home",io=Bl?4:7,Ct.mood("home",{loud:.6,open:1e3,seconds:2}),Mr.wanted=.08,vi("calm",3.4),lt.wait(1.6).then(()=>Vi(!1)),xn(Ge),xn(ne),await gs("take",{rest:1.6}),ci="next",io=0,Ct.mood("open",{loud:.4,open:700,seconds:2});let n=gs("next",{rest:.9});await lt.wait(.6);for(let t of[Ge,Be,me])xn(t,ne),await lt.wait(.25);en[ne].turnTo=.9,await n,Vi(!0),await hi.end({from:()=>({...Ci(Zt.loaf()),size:60})}),ci="over"}var uS=n=>setTimeout(()=>{throw n});document.fonts?.load?.("400 24px Fraunces").catch(()=>{});Zt.lay(innerWidth<innerHeight*.95);lt.start(We);vi("all");globalThis.film=Object.assign(lt,{path:Zt,hands:e0,deal:wr,payment:Ru,amounts:Ri,crowd:Sr,words:hi,view:ke,guard:ds,flash:oe,tempo:fs,eye:Su,names:Ys,net:Fl,SHOTS:Cu,lanterns:aa,isClose:n0,async to(n,t=240){lt.isBlind=!0;let e=!1;for(let i=0;i<t&&!(e=!!n());i+=.05)await lt.run(.05,.05);return lt.isBlind=!1,e}});Object.defineProperties(lt,{act:{get:()=>ci},paid:{get:()=>c1},shot:{get:()=>li},line:{get:()=>document.getElementById("together-line").textContent}});for(let n of[eS,nS,iS,sS,rS,oS,aS,lS,cS,hS])await n();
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
