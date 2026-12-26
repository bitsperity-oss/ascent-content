await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var by=Object.defineProperty;var wy=(i,e)=>{for(var t in e)by(i,t,{get:e[t],enumerable:!0})};var wt=["nib","page","stream"];var Mt={de:{question:"Wer h\xF6rt das letzte offene Fenster?",simple:"Ein Relay ist ein Rechner, der Beitr\xE4ge annimmt und weitergibt. Selbst wenn dort noch eine Kopie liegt, muss deine App wissen, wo sie suchen soll.",detail:"Auf Nostr kannst du zwei Listen in einer Nachricht ver\xF6ffentlichen. Auf deinen Schreibrelays suchen andere nach deinen Beitr\xE4gen. An deine Leserelays schicken sie Beitr\xE4ge, in denen sie dich erw\xE4hnen.",tryIt:"Die S\xE4ngerin zieht ans andere Ende des Tals. Wo m\xFCsste sie ihre neue Adresse hinterlassen, damit ihr Publikum sie findet?"},en:{question:"Who can hear the last open window?",simple:"A relay is a computer that accepts posts and passes them on. Even if a copy survives there, your app needs to know where to look.",detail:"On Nostr you can publish two lists in a single message. Other apps look for your posts on your write relays. They send posts that mention you to your read relays.",tryIt:"The singer moves across the valley. Where could she leave her new address so her listeners can find her?"},sources:[["Nostr \xB7 NIP-65","https://github.com/nostr-protocol/nips/blob/master/65.md"]]};var St={de:{banned:[0,46,62,78,94,110,120,144,178,190,286,314,332,352,366,402,420],why:[0,16,56,76,94,128,230,294,316,336,360,388,422,432,444,458,476,510],idea:[0,20,50,72,90,110,162,276,290,388,402,550,572,600,638,658],stepOne:[0,42,70,102,154,222,258,276,302,420,444,484,500,562,570,590,622],stepTwo:[0,32,80,102,122,224,256,280,300,338,436,468,496,512,526,572,592,642],stepThree:[7,36,56,90,98,112,142,176,262,298,318,338,354],try:[0,22,40,56,92,98,138,154,176,222,232,256],one:[0,18,40,52,68,136,156,188,210,224,342,364,382,410],ridge:[0,18,44,54,92,180,194,214,227,248,260,274,304,342,362],list:[0,46,116,160,188,320,346,368,386,426,436,478,496,508,518],anybody:[0,32,48,68,100,114,138,226,258,280,302,328,334,346,368,456,478,504,526,566],take:[0,22,60,80,204,242,264,298,312,328,348,362],next:[0,16,28,64,122,192,210,240,286,296]},en:{banned:[0,54,78,96,126,152,164,200,236,258,268,378,408,450,468,507,542],why:[0,14,60,92,110,150,240,258,270,292,336,369,400,424],idea:[0,48,88,96,130,158,182,278,304,324,334,422,458,472,574,626,638,658,712,738,764,784],stepOne:[0,110,134,164,188,220,264,292,316,350,466,486,518,544,570,596,626,642,672],stepTwo:[0,64,120,144,166,248,286,302,314,336,346,380,422,442,458,488,524,572,604],stepThree:[0,46,76,118,140,176,282,314,338,362,396,416],try:[0,32,78,156,200,246,272,304],one:[0,14,46,64,96,194,224,266,290,320,436,464,506,532,556],ridge:[0,44,72,94,106,130,268,282,314,340,376,396,426,442,472],list:[0,44,64,110,174,186,272,280,310,346,374,424,446,472,488,522],anybody:[10,50,76,94,106,142,162,176,286,320,338,360,388,410,428,518,534,552,586,640],take:[0,16,54,80,102,146,194,240,262,284,304,328,346,374],next:[0,32,56,78,124,168,190,224,270,294]}};var pt=matchMedia("(prefers-reduced-motion: reduce)").matches,it=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ct=(i,e,t)=>i+(e-i)*t,Zt=i=>(i=it(i))*i*(3-2*i),ni=i=>(i=it(i))*i*i*(i*(i*6-15)+10);var Yo=(i,e=1.5)=>1+(e+1)*(it(i)-1)**3+e*(it(i)-1)**2,Lt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ep=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Ry(){ep>=3||(location.replace(`#gently-${ep+1}`),location.reload())}function W0({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**ep),a=[],o=!1,l,c,h,u=[],d=0,f,p={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){p.idle=0},followAudio(w){c=w,h=void 0},during(w,v=()=>{}){return new Promise(x=>a.push({t:0,seconds:w,fn:v,done:x}))},wait:w=>p.during(w),until(w,v=1/0){return new Promise(x=>a.push({t:0,seconds:v,test:w,done:x}))},async run(w,v=1/30){p.seeking=!0;try{for(let x=0;x<w;x+=v){y(v);for(let S=0;S<6;S++)await null}g(v)}finally{p.seeking=!1}},sharpen(w=2){o=!0,r=w,_()},async start(w){_(),addEventListener("resize",_),document.addEventListener("visibilitychange",()=>{l=void 0}),addEventListener("webglcontextlost",Ry,{capture:!0});for(let v of["pointerdown","pointermove","keydown","wheel"])addEventListener(v,x=>(v!=="pointermove"||x.buttons||x.pointerType==="mouse")&&p.touched(),{capture:!0,passive:!0});w&&await m(w),requestAnimationFrame(M)}};function _(){p.W=innerWidth,p.H=innerHeight,p.isTall=innerWidth<innerHeight*.95,p.ratio=r,t({W:p.W,H:p.H,ratio:r}),p.paused&&g(0)}function g(w){if(e(w),!p.isBlind)for(let v of p.layers)v(p)}async function m(w){let{render:v,debug:x}=w;x.checkShaderErrors=!1,w.render=(R,E)=>w.compile(R,E);try{e(0)}finally{w.render=v,w.setRenderTarget(null)}let S=performance.now()+6e3;for(;performance.now()<S&&!w.info.programs.every(R=>R.isReady());)await new Promise(R=>setTimeout(R,30))}function y(w){p.time+=w,p.idle+=w;let v=a;a=[];for(let x of v){if(x.t+=w,x.test){let S=!!x.test();S||x.t>=x.seconds?x.done(S):a.push(x);continue}x.fn(x.seconds>0?it(x.t/x.seconds):1,x.t),x.t>=x.seconds?x.done():a.push(x)}i(w,p.time)}function b(w){if(o||w>.4||(d+=w,u.push(w)<30&&(u.length<9||d<.8)))return;let v=u.sort((x,S)=>x-S)[u.length>>1];u=[],d=0,f&&v>f.usual*.9?(f.isAgain||r<=s?(r=f.ratio,o=!0):(f.isAgain=!0,r=Math.max(s,r*.65)),_()):v>.026&&r>s?(f={ratio:r,usual:v},r=Math.max(s,r*it(Math.sqrt(.018/v),.5,.85)),_()):f=void 0}function M(w){if(p.paused||document.hidden){l=void 0,requestAnimationFrame(M);return}let v=l===void 0?0:(w-l)/1e3,x=c?.state==="running"?Math.round(c.currentTime*c.sampleRate):void 0,R=v>0&&x!==void 0&&h!==void 0?Math.max(0,x-h)/c.sampleRate:Math.max(0,v);h=x,l=w,v>0&&b(v);let E=Math.min(2,R),P=Math.ceil(E/.05)||1;for(let N=0;N<P;N++)y(E/P);p.deferPaint||g(Math.min(.05,R)),requestAnimationFrame(M)}return p}var X0=[62,69,71,66],Py=[67,69,64,62];var Ly={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ns=i=>440*2**((i-69)/12),Ie,Jo,Y0,Z0,ip,Ko,Qo,cr,lr=!1,ki,tp=new Map,Yh=!1,J0=[],ii={chord:"alone",loud:0,open:500},np=new Map,q0,kt=(i,e)=>{let t=new GainNode(Ie,{gain:i});return e&&t.connect(e),t};function K0(i){let e=Float32Array.from({length:4097},(r,a)=>{let o=(a/2048-1)*2,l=Math.abs(o);return l<=.596?o:Math.sign(o)*(.596+.081*Math.tanh((l-.596)/.081))}),t=new WaveShaperNode(i,{curve:e,oversample:"2x"}),n=new GainNode(i,{gain:lr?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(i,{gain:.98});return s.connect(n),n.connect(new GainNode(i,{gain:.5})).connect(t).connect(i.destination),{master:n,voice:s,output:t}}function Ny(){Ie=new AudioContext({latencyHint:"interactive"}),{master:Jo,voice:Y0,output:Z0}=K0(Ie),ip=kt(.37,Jo);let i=new DynamicsCompressorNode(Ie,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});i.connect(ip),Ko=kt(1,i);let e=Math.floor(Ie.sampleRate*4.6),t=Ie.createBuffer(2,e,Ie.sampleRate);cr=Ie.createBuffer(1,Ie.sampleRate*3,Ie.sampleRate);let n=cr.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;for(let a of[0,1]){let o=t.getChannelData(a),l=0;for(let c=0;c<e;c++){let h=c/Ie.sampleRate;h<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-h*1.5)),o[c]=l*Math.exp(-h*1.35)*(1-c/e))}}let s=new ConvolverNode(Ie,{buffer:t});Qo=kt(1,s),s.connect(kt(.9,i));for(let a=0;a<7;a++){let o=kt(0,Ko);o.connect(kt(.6,Qo));let l=new BiquadFilterNode(Ie,{type:"lowpass",frequency:500,Q:.3});l.connect(o);let c=[-6,5].map((h,u)=>{let d=new OscillatorNode(Ie,{type:u?"triangle":"sawtooth",frequency:110,detune:h});return d.connect(kt(u?.9:.42,l)),d.start(),d});J0.push({loud:o,filter:l,tones:c})}let r=new AudioBufferSourceNode(Ie,{buffer:cr,loop:!0});r.connect(new BiquadFilterNode(Ie,{type:"lowpass",frequency:650,Q:.2})).connect(kt(.072,Jo)),r.start(),Zh(.05)}function Zh(i){if(!Ie)return;let e=Array.isArray(ii.chord)?ii.chord:Ly[ii.chord];J0.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:ii.loud*.055/(1+n*.28),Ie.currentTime,i),t.filter.frequency.setTargetAtTime(ii.open,Ie.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(ns(s),Ie.currentTime,.35)})}function Dy(i,e){let t=`${i}:${e}`;if(np.has(t))return np.get(t);let n=Ie.sampleRate,s=Math.round(n/ns(i)),r=Ie.createBuffer(1,n*3,n),a=r.getChannelData(0),o=0;for(let l=0;l<s;l++)a[l]=o+=(Math.random()*2-1-o)*(1-e);for(let l=s;l<a.length;l++)a[l]=(a[l-s]*.5+a[l-s+1>=0?l-s+1:0]*.5)*.9965;return np.set(t,r),r}var $0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Uy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Fy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Zo(i,e,t,n){let s=kt(e),r=new StereoPannerNode(Ie,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Ko),r.connect(kt(n,Qo)),s}var xt={wake(){Ie||Ny(),!Yh&&Ie.state!=="running"&&!document.hidden&&Ie.resume()},hold(i){Yh=i,Ie&&(Yh||document.hidden?Ie.suspend():Ie.resume())},async shore(i=!1){let e=Ie.currentTime;q0??=fetch("shore.mp3").then(c=>c.arrayBuffer()).then(c=>Ie.decodeAudioData(c)).catch(()=>{});let t=await q0,n=i?8:3.8,s=Ie.currentTime-e;if(!t||s>=n-1||!xt.isAwake)return;let r=new AudioBufferSourceNode(Ie,{buffer:t}),a=kt(0,ip);r.connect(a);let o=Ie.currentTime,l=e+n;a.gain.linearRampToValueAtTime(.27,o+.45),a.gain.setTargetAtTime(0,Math.max(o+.45,l-1.5),.28),r.start(o,(i?5:0)+s,l-o)},load(i){return tp.has(i)||tp.set(i,fetch("sound/"+i+".mp3").then(e=>{if(!e.ok)throw new Error("Missing cue "+i);return e.arrayBuffer()}).then(e=>Ie.decodeAudioData(e))),tp.get(i)},async cue(i,{level:e=1,late:t=0,offset:n=0,duration:s=1/0,fade:r=.04,pan:a=0}={}){let o=Ie.currentTime+t,l=await xt.load(i);if(!xt.isAwake)return;let c=Math.max(o,Ie.currentTime),h=Math.min(l.duration-n,s)-(c-o);if(h<=0)return;let u=new AudioBufferSourceNode(Ie,{buffer:l}),d=kt(0,Jo);a?u.connect(new StereoPannerNode(Ie,{pan:a})).connect(d):u.connect(d);let f=Math.min(h/2,r);d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(e,c+Math.min(f,.18)),d.gain.setValueAtTime(e,c+h-f),d.gain.linearRampToValueAtTime(0,c+h),u.start(c,n+c-o,h)},get isAwake(){return!!Ie&&Ie.state==="running"},get inside(){return Ie?{audio:Ie,out:Y0,mix:Z0,dry:Ko,hall:Qo,noise:cr,gain:kt}:void 0},get muted(){return lr},review(){if(!ki){let i=new AudioContext({latencyHint:"interactive"});ki={context:i,...K0(i)}}return ki.context.resume(),ki},finishReview(){ki&&ki.context.close(),ki=void 0},toggle(){return lr=!lr,Jo?.gain.setTargetAtTime(lr?0:1,Ie.currentTime,.08),ki&&ki.master.gain.setTargetAtTime(lr?0:1,ki.context.currentTime,.02),!lr},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){ii={chord:i,loud:e,open:t},Zh(n)},hush(i=.25){ii={...ii,open:Math.min(ii.open,440)},Zh(i)},rest(){ii={...ii,open:Math.min(ii.open,510)},Zh(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!Ie||Ie.state!=="running")return;let l=Ie.currentTime+s;if(i in $0){let{partials:c,attack:h}=$0[i],u=Zo(l,t,n,a);for(let[d,f,p]of c){let _=ns(e)*d;if(_>15e3)continue;let g=new OscillatorNode(Ie,{frequency:_}),m=kt(0,u),y=p*Math.min(1.4,(440/ns(e))**.35);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(f,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+h+y),g.connect(m),g.start(l),g.stop(l+h+y+.05)}}else if(i==="pluck"||i==="paper"){let c=Zo(l,t*1.5,n,a),h=new AudioBufferSourceNode(Ie,{buffer:Dy(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:p}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Uy[i],_=Zo(l,t*(c?1.4:1),n,a),g=kt(0);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(1,l+d),g.gain.setValueAtTime(1,l+Math.max(d,r-.1)),g.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let m=new BiquadFilterNode(Ie,{type:"lowpass",frequency:u,Q:.4});if(c)for(let[b,M,w]of Fy[o])m.connect(new BiquadFilterNode(Ie,{type:"bandpass",frequency:b,Q:w})).connect(kt(M,g));else m.connect(g);g.connect(_);let y=l+r+1.4;for(let[b,M,w]of h){let v=new OscillatorNode(Ie,{type:b,frequency:ns(e)*M});if(v.connect(kt(w,m)),f){let x=new OscillatorNode(Ie,{frequency:f}),S=kt(0,v.detune);S.gain.setValueAtTime(0,l),S.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),x.connect(S),x.start(l),x.stop(y)}v.start(l),v.stop(y)}if(p){let b=new AudioBufferSourceNode(Ie,{buffer:cr,loop:!0});b.connect(new BiquadFilterNode(Ie,{type:"bandpass",frequency:ns(e)*2,Q:4})).connect(kt(p,g)),b.start(l),b.stop(y)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let l=n?[...X0,...Py]:X0,c=l.map((h,u)=>u*e+(u>=4?e*.5:0));return l.forEach((h,u)=>xt.note(i,h+s,{loud:t,pan:a,wet:o,late:r+c[u],long:u%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:l="bandpass",wet:c=.35}={}){if(!Ie||Ie.state!=="running")return;let h=Ie.currentTime+r,u=kt(0,Zo(h,1,s,c));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+t);let d=new BiquadFilterNode(Ie,{type:l,frequency:i,Q:a});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(e,h+o+t);let f=new AudioBufferSourceNode(Ie,{buffer:cr,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+o+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Ie||Ie.state!=="running")return;let s=Ie.currentTime+n,r=kt(0,Zo(s,pt?e*.5:e,0,.3)),a=new OscillatorNode(Ie,{frequency:ns(i)*2.4});a.frequency.setValueAtTime(ns(i)*2.4,s),a.frequency.exponentialRampToValueAtTime(ns(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(r),a.start(s),a.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:i,loud:e,pan:a},l,c=()=>{if(l||!Ie)return;let h=new StereoPannerNode(Ie,{pan:a});h.connect(Ko),h.connect(kt(r,Qo));let u=kt(0,h),d=new BiquadFilterNode(Ie,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(Ie,{buffer:cr,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let p=new OscillatorNode(Ie,{frequency:s}),_=kt(1,h);u.disconnect(),u.connect(_),p.connect(kt(.45,_.gain)),p.start()}l={level:u,filter:d,side:h}};return{set(h,u=.15){o={...o,...h},c(),l&&(l.level.gain.setTargetAtTime(o.loud,Ie.currentTime,u),l.filter.frequency.setTargetAtTime(o.frequency,Ie.currentTime,u),l.side.pan.setTargetAtTime(o.pan,Ie.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>xt.wake(),{capture:!0});xt.wake();document.addEventListener("visibilitychange",()=>xt.hold(Yh));var{abs:jr,sin:jo,cos:Q0,min:zn,max:hr,floor:is}=Math;function ea(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function Oy(i,e,t,n){let s=e/2,r=t*.94,a=zn(e,t);i.fillStyle=ea(i.createLinearGradient(0,0,0,t),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),i.fillRect(0,0,e,t),i.fillStyle=ea(i.createRadialGradient(s,r,0,s,r,hr(e*.43,t*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),i.fillRect(0,0,e,t);for(let o=0;o<140;o++){let l=n(),c=(.32+l*.44-.09*jo(l*3)+(n()-.5)*.11)*e,h=t*(1-l),u=a*(.033+n()*.16);i.fillStyle=ea(i.createRadialGradient(c,h,0,c,h,u),[[0,o%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),i.fillRect(c-u,h-u,2*u,2*u)}for(let o=0;o<3200;o++){let l=n(),c=o<1900?.32+l*.44-.09*jo(l*3)+(n()+n()+n()-1.5)*.14:n(),h=n()**6*(o<1900?1.1:1.68)*a/640+.66,u=c*e,d=t*(1-l);i.globalAlpha=zn(.9,l*n()*(o<1900?.73:1.25)),i.fillStyle=o%4===1?"#ffe8b7":"#c3e3f7",i.fillRect(u,d,h,h),o>1900&&h>1.8&&n()<.3&&(i.globalAlpha*=.52,i.fillRect(u+h*.5,d-h*1.5,.85,h*4),i.fillRect(u-h*1.5,d+h*.5,h*4,.85))}i.globalAlpha=1}function By(i,e,t,n){let s=new Float32Array(e+1);function r(o,l,c){if(l-o<2)return;let h=o+l>>1;s[h]=(s[o]+s[l])*.5+(n()-.5)*c,r(o,h,c*.62),r(h,l,c*.62)}let a=0;for(let[o,l]of i){let c=is(o*e);s[c]=l,r(a,c,t*Math.sqrt((c-a)/e)),a=c}return s}function zy(i,e,t,n,s){i.beginPath();let r=e+(s()-.5)*n*.074,a=zn(18,3+is(n/6));for(let o of[-1,1]){i.moveTo(e,t),i.lineTo(r,t-n);for(let l=1;l<=a;l++){let c=l/a,h=t-n*(1-c),u=e+(1-c)*(r-e),d=n*o*Math.sqrt(c)*(.04+s()*.11);i.lineTo(u+d*.55,h-.31*jr(d)),i.lineTo(u+d,h+(s()-.2)*jr(d)*.44),i.lineTo(u+d*.2,h-n*.045)}}i.fill()}function ky(i,e,t,n){let s=zn(e*.74,t),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],a=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((o,l)=>{let c=By(o,e,[.16,.23,.081,.06,.045,.032][l],n);if(l>=4)for(let u=0;u<=e;u++)c[u]*=zn(1,hr(0,(jr(u/e-.5)-.06)*17));i.fillStyle=a[l],i.beginPath(),i.moveTo(0,t);for(let u=0;u<=e;u++)i.lineTo(u,t-c[u]*s);if(i.lineTo(e,t),i.fill(),l<=1)for(let u=1;u<e;u+=2){let d=u<e/2?1:-1,f=c[u]-c[zn(e,hr(0,u+d*is(.047*s)))];if(c[u]<.22)continue;let p=t-c[u]*s,_=s*(.1+jr(f))*(.19+n()*.82),g=-d*_*(.29+.17*jo(u*65/e));i.fillStyle=f>.028?"#ffb67315":"#160c2912",i.beginPath(),i.moveTo(u,p),i.lineTo(u+d*1.8,p+3),i.lineTo(u+g*.47+d*3,p+_*.3),i.lineTo(u+g,p+_),i.lineTo(u+g*.74,p+_*.38),i.fill()}else for(let u=0;u<e;u+=hr(1,is((.35+n())*s*.0043*(l-1)))){if(c[u]<=.002||jr(u/e-.5)<.062)continue;let d=l===5?.045+.67*(2*jr(u/e-.5))**12:.005*(l-1)**2,f=s*d*(.23+n()**2);zy(i,u,t-c[u]*s+f*.19,f,n)}if(l>=4)return;i.fillStyle=ea(i.createLinearGradient(0,t-s*.27,0,t),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),i.fillRect(0,t-s*.27,e,s*.27);let h=zn(e*.39,t*.68)*(1-l*.14);i.fillStyle=ea(i.createRadialGradient(e/2,t,0,e/2,t,h),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),i.fillRect(e/2-h,t-h,2*h,h)})}function Vy(i,e,t){i.width=e,i.height=t;let n=i.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,a=is(t*.599);Oy(n,e,a,r),ky(n,e,a,r);let o=document.createElement("canvas"),l=t-a;o.width=e,o.height=l;let c=o.getContext("2d");c.translate(0,l),c.scale(1,-1),c.drawImage(i,0,a-l,e,l,0,0,e,l);let h=ea(n.createLinearGradient(0,a,0,t),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),u=Array.from({length:490},()=>{let d=r()**2,f=r()<.56;return{x:f?e/2+(r()+r()-1)*zn(e,t)*(.045+d*.46):r()*e,v:d,bright:f,phase:r()*6.28,length:zn(e,t)*(.004+d*.11)*r()}});return d=>{let f=zn(e,t);for(let p=0;p<l;){let _=p/l,g=zn(l-p,1+is(_*f*.015)),m=Q0(p*.41+d*1.8)+jo(p*1.85-d*1.3),y=m*(1+f*_*.021),b=zn(l-g,hr(0,p+is(m*(1+_*f*.009)))),M=1+f*_*.043;n.drawImage(o,0,b,e,g,y-M,a+p,e+M*2,g),p+=g}n.fillStyle=h,n.fillRect(0,a,e,l);for(let{x:p,v:_,bright:g,phase:m,length:y}of u){let b=g?.045+.8*(1-_)**14:.115;n.globalAlpha=(.4+.36*Q0(d*1.7+m))*b,n.fillStyle=g?"#ffdb87":"#78959f",n.fillRect(p+f*.014*jo(d+m),a+l*_,y,1+_*f*.002)}n.globalAlpha=1}}function j0(i){let e=document.createElement("canvas");e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",e.setAttribute("aria-hidden","true"),i.append(e);let t=matchMedia("(prefers-reduced-motion: reduce)"),n=0,s=0,r=0,a;function o(u){u-r>=32&&(n+=zn(.05,(u-r)/1e3),r=u,a(n)),s=requestAnimationFrame(o)}function l(){if(!i.isConnected||document.hidden||i.hidden||i.style.opacity==="0")return!1;let u=getComputedStyle(i);return u.opacity!=="0"&&u.display!=="none"&&u.visibility!=="hidden"}function c(){let u=l(),d=document.documentElement.hasAttribute("data-paused");if(u){let f=zn(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),p=hr(1,is(innerWidth*f)),_=hr(4,is(innerHeight*f));(!a||e.width!==p||e.height!==_)&&(a=Vy(e,p,_),a(n))}!u||d||t.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(o))}let h=new MutationObserver(c);h.observe(i,{attributeFilter:["style","class","hidden"]}),h.observe(document.body,{attributeFilter:["class"]}),h.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",c),document.addEventListener("visibilitychange",c),t.addEventListener("change",c),c()}var ta=Object.assign(document.createElement("div"),{id:"together-night"}),Jh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(ta,Jh);j0(ta);var Vi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),sp=document.querySelector("#together-wait");function Gy(){let i=sp;sp=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ss={...Vi(),light:0,turn:0};function Cs(i){ss={...ss,...i},Jh.style.transform=`translate(${ss.x}px, ${ss.y}px) rotate(${ss.turn}rad) scale(${Math.max(1e-4,ss.size/86)})`,Jh.style.opacity=ss.light,Jh.style.visibility=ss.light>.003?"visible":"hidden",sp&&ss.light>.97&&Gy()}Cs({});var eg=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Ct(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Ct(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function tg(i,{to:e=Vi,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){xt.shore(),performance.now()>3500&&(t*=.3);let a=()=>typeof e=="function"?e():e;await i.during(.5,o=>Cs({...Vi(),light:o,turn:0,size:Vi().size*Ct(.86,1,ni(o))})),await i.during(t,o=>Cs({...Vi(),light:1,size:Vi().size*(1+Math.sin(o*Math.PI)*(pt?0:.05))})),await i.during(pt?.9:n,o=>{let l=ni(o);Cs({...eg(Vi(),a(),pt?o<.5?0:1:l,s),light:pt?Math.abs(o*2-1):1,turn:pt?0:l*Math.PI*.5}),ta.style.opacity=1-ni(it((o-.25)/.75))}),ta.style.opacity=0,r||await i.during(.5,o=>Cs({...a(),light:1-o}))}async function ng(i,{from:e=Vi,seconds:t=2.2,bend:n=-.5}={}){xt.shore(!0);let s=typeof e=="function"?e():e;await i.during(.6,r=>Cs({...s,light:ni(r),turn:0})),await i.during(pt?1:t,r=>{let a=ni(r);Cs({...eg(s,Vi(),pt?r<.5?0:1:a,n),light:pt?Math.abs(r*2-1):1,turn:pt?0:a*Math.PI*.5}),ta.style.opacity=ni(it(r/.8))}),Cs({...Vi(),light:1,turn:0}),ta.style.opacity=1}var Hy=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),Wy={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function rp(i,e,t=[]){let n=i.match(/\S+/gu),s=[],r=[],a=n.map(o=>o.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let o=0;o<n.length;){let l=1,c=n[o];for(let h=Math.min(5,n.length-o);h>0;h--){if(h>1&&n.slice(o,o+h-1).some(g=>/[,.?!]$/.test(g)))continue;let u=a.slice(o,o+h).join(" "),d=Wy[e],f=Object.hasOwn(d,u)?d[u]:e==="de"?Hy.get(u):null;if(!f)continue;l=h;let p=o+l-1,_=n[p].slice(a[p].length);c=f+(f==="4 October"&&_===","?"":_);break}s.push(c);for(let h=0;h<c.split(" ").length;h++)r.push(t[o+h]);o+=l}return{text:s.join(" "),timing:r}}var ig=(i,e)=>rp(i,e).text;var sg=typeof St>"u"?{}:St;function rg(i,e,t){return Array.from(i.matchAll(/\S+/gu),(n,s)=>({word:n[0],index:n.index,at:t?.[s]!=null?t[s]/100:e*n.index/i.length}))}function ag(i,e,t,n,s){let r=typeof s=="number"?s:i.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+e+"/"+t+" \xB7 "+s);return r>=i.length?n:rg(i,n,sg[e]?.[t]).findLast(a=>a.index<=r)?.at??0}var Xy=/[.!?…][’”»"]?$/u,qy=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),$y=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,Yy=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function Zy(i,e){return qy.has(i.toLowerCase())||Yy.test(i)&&$y.test(e)||i==="United"&&e.startsWith("States")||i==="checking"&&e.startsWith("accounts")||i==="eigenen,"&&e==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(i)&&/^\d/.test(e)||i==="more"&&e.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(i)&&e==="sich"}var Jy=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function Ky(i,e,t,n=e){let s=rg(i,e,t),r=s.length;if(!r)return[];let a=[];a[r]=[{at:n,score:0}];for(let c=r-1;c>=0;c--){let h=s[c],d=(c?[-.36,-.22,-.08,.04,.16,.28,.4].map(p=>h.at+p):[0]).map(p=>({at:p,score:1/0})),f=0;for(let p=c+1;p<=r;p++){let _=s[p],g=s[p-1].word,m=_?.index??i.length,y=m-h.index-+!!_;if(p>c+1&&y>65)break;let b=!_||Xy.test(g),w=(b?0:Zy(g,_.word)?24:/[,–—:;]$/u.test(g)||Jy.test(_.word)?2:7)+2.4+((y-41)/21)**2+.065*Math.max(0,y-54)**2+f*(b?2:11);b&&f++;for(let v of d)for(let x of a[p]){let S=x.at-v.at;if(S<.3||x.score===1/0)continue;let R=y/S,E=w+x.score+29*Math.max(0,1.65-S)**2+1.9*Math.max(0,S-4.7)**2+1.6*Math.max(0,R-17.4)**2+8*Math.max(0,R-19.5)**2+(c?42*(v.at-h.at+.08)**2:0);E<v.score&&Object.assign(v,{score:E,end:m,j:p,next:x})}}a[c]=d}let o=[],l=a[0][0];for(let c=0;c<r;){if(!l?.next)return[{at:0,text:i}];o.push({at:l.at,text:i.slice(s[c].index,l.end)}),c=l.j,l=l.next}return o}function og(i,e,t,n,s,r=n){let a=sg[e]?.[t],o=!r||r===n?a:a?.map(c=>c*n/r),l=rp(i,e,o);return Ky(l.text,n,l.timing,s)}var lg={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Is=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function cg(i,e,t,n=()=>{}){let s=Is("p","together-line");s.setAttribute("aria-live","polite");let r=Is("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={...lg.en,...t.en},l,c=0,h=0,u=0,d,f=[],p=0,_=[],g=0,m=!0,y=()=>{r.setAttribute("aria-label",m?o.soundOff:o.soundOn),r.setAttribute("aria-pressed",String(m))},b=setInterval(()=>{!e.isAwake&&m&&!document.hidden?r.dataset.tap=o.tap:delete r.dataset.tap,e.isAwake&&clearInterval(b)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),m=e.toggle(),y()};function M(S){for(u=S;f[p+1]?.at<=S;)s.children[p].hidden=!0,s.children[++p].hidden=!1}function w(S,R){let E=typeof o[S]=="function"?o[S](R):o[S];return s.dataset.key=S,s.toggleAttribute("data-voiced",!!c),f=c?og(E,a,S,c,h,d?.[a]?.[S]):[],p=0,f.length>1?s.replaceChildren(...f.map((P,N)=>Is("span","",{textContent:P.text,hidden:N>0}))):s.textContent=f[0]?.text??E,E}function v(S){let R=a,[E]=S.map(P=>P.slice(0,2).toLowerCase()).filter(P=>t[P]);if(a=E??"en",o={...lg[a],...t[a]},document.documentElement.lang=a,document.title=o.title??"",l&&(w(l,x.fill),M(u)),y(),n(a,o),a!==R)for(let P of _)P(a)}let x={onChange:S=>_.push(S),fill:{},get language(){return a},of:S=>o[S],printed:S=>ig(o[S],a),async say(S,{seconds:R,at:E="low",fill:P={},spokenFor:N=0,times:D}={}){let z=++g;if(!N&&s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),z!==g))return;if(!(S in o))throw new Error(`No line is called ${S}`);l=S,x.fill=P,c=N,d=D,h=Math.min(N+.75,(R??N)+.34),u=0;let L=w(S,P);s.dataset.at=E,s.classList.add("shown");let V=R??Math.max(3.2,1.6+L.length*.062);V!==1/0&&(await i.during(V,(F,O)=>{z===g&&M(O)}),z===g&&(h<=V?(s.classList.remove("shown"),await i.wait(.6)):await i.during(.6,(F,O)=>{z===g&&(O+V<h?M(O+V):s.classList.remove("shown"))})))},hush(){g++,s.classList.remove("shown")},async end({from:S,again:R=()=>location.reload()}={}){x.hush(),e.rest?.(),await ng(i,{from:S});let E=Is("div","together-end"),P=Is("button","together-ask",{type:"button",textContent:o.truth}),N=Is("button","together-again",{type:"button",textContent:o.again,hidden:!0}),D=Is("dialog","together-truth"),z=Is("button","together-back",{type:"button",textContent:o.back}),L=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});function V(){P.textContent=L.textContent=o.truth,N.textContent=o.again,z.textContent=o.back,D.replaceChildren(L,...o.truth_.map(O=>Object.assign(document.createElement("p"),{textContent:O})),z),D.setAttribute("aria-label",o.truth)}V(),x.onChange(V),E.append(P,N),document.body.append(E,D),requestAnimationFrame(()=>E.classList.add("shown"));let F=!0;P.onclick=()=>{F=!1,D.showModal(),L.focus({preventScroll:!0}),D.scrollTop=0},z.onclick=()=>D.close(),D.oncancel=O=>O.stopPropagation(),D.addEventListener("keydown",O=>O.key==="Escape"&&(O.preventDefault(),D.close())),D.onclose=()=>F=!0,N.onclick=R,await i.wait(6.5),await i.until(()=>F),x.isOver=!0,globalThis.ascent?.finished().catch(O=>console.warn(O.message)),N.hidden=!1}};for(let S of Object.values(t))S.truth_??=S.truth,delete S.truth;return globalThis.ascent?ascent.onLanguages(v):v(navigator.languages),x}var Qy={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},jy={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function Vt(i,e,t=""){let n=document.createElement(i);return n.className=t,e&&(n.textContent=e),n}function na(i,e){let t=Vt("button");return t.type="button",t.id="together-"+i,t.onclick=e,t}function ur(i,e,t){i.title=t,i.setAttribute("aria-label",t),i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${jy[e]}"/></svg>`}function hg(i,e,t,n,s){let r=typeof Mt>"u"?null:Mt,a={};if(!r)return a;let o=Vt("div");o.id="together-tools";let l=Vt("dialog");l.id="together-reader";let c=na("pause",()=>{S=!S,D()}),h=na("captions",()=>{let O=document.documentElement.toggleAttribute("data-no-captions");h.setAttribute("aria-pressed",String(!O))});h.setAttribute("aria-pressed","true");let u=na("read",()=>{R="notes",l.showModal(),D(),F(),d.focus({preventScroll:!0})}),d=na("return",()=>l.close()),f=na("notes",()=>V("notes")),p=na("transcript",()=>V("transcript")),_=Vt("div","","reader-tabs"),g=Vt("article"),m=Vt("header"),y=Vt("div","","reader-cover"),b=Vt("h2"),M=Vt("p"),w=Vt("span");w.setAttribute("role","status");let v=new Image;v.alt="",v.loading="lazy",v.src="preview.webp",y.append(v,M,b),_.append(f,p),m.append(_,d);let x=Vt("section");x.append(m,w,g),l.append(y,x),o.append(h,u,c),document.body.append(o,l);let S=!1,R,E,P,N;function D(){N=Qy[t.language];let O=S||l.open;i.paused!==O&&(i.paused=O,document.documentElement.toggleAttribute("data-paused",O),e.hold(O)),ur(c,S?"play":"pause",S?N.resume:N.pause),ur(h,"cc",N.cc),ur(u,"read",N.read),ur(d,"back",N.close),l.open&&l.setAttribute("aria-label",t.of("title")),f.textContent=N.notes,p.textContent=N.transcript}function z(){E&&(E.source?.stop(),E=void 0,P.setAttribute("aria-pressed","false"),ur(P.firstElementChild,"play",N.listen))}async function L(O,G){let q=E&&P===O;if(z(),q||(w.textContent=e.muted?N.muted:"",e.muted))return;P=O;let{context:ee,voice:he}=e.review(),Le=E={};O.setAttribute("aria-pressed","true"),ur(O.firstElementChild,"stop",N.stop);try{let $=await s(t.language,G);if(E!==Le)return;if(!$)throw new Error("Missing speech");let le=Le.source=new AudioBufferSourceNode(ee,{buffer:$});le.connect(he),le.onended=()=>E===Le&&z(),le.start()}catch{if(E!==Le)return;z(),w.textContent=N.unavailable}}function V(O){R!==O&&(R=O,F())}function F(){z(),w.textContent="";let{question:O,simple:G,detail:q,tryIt:ee}=r[t.language];M.textContent=t.of("title"),b.textContent=O;let he=R==="notes";if(f.setAttribute("aria-pressed",String(he)),p.setAttribute("aria-pressed",String(!he)),g.replaceChildren(),x.scrollTop=l.scrollTop=0,he){g.append(Vt("p",G,"reader-intro")),g.append(Vt("h3",N.detail),Vt("p",q));for(let[$,le]of r[t.language].evidence??[])g.append(Vt("h3",$),Vt("p",le));g.append(Vt("h3",N.tryIt),Vt("p",ee));let Le=Vt("div","","reader-links");for(let[$,le]of r.sources){let Te=Vt("a",$+" \u2197");Te.href=le,Te.rel="noopener noreferrer",Le.append(Te)}g.append(Vt("h3",N.sources),Le);return}for(let Le of Object.keys(n[t.language])){let $=Vt("button");$.type="button",$.dataset.line=Le,Le===a.current&&$.setAttribute("aria-current","true"),$.setAttribute("aria-pressed","false");let le=Vt("span");ur(le,"play",N.listen),$.append(le,Vt("span",t.printed(Le))),$.onclick=()=>L($,Le),g.append($)}g.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return l.onclose=()=>{z(),e.finishReview(),D()},l.addEventListener("keydown",O=>{O.stopPropagation(),O.key==="Escape"&&(O.preventDefault(),l.close())}),o.addEventListener("keydown",O=>O.stopPropagation()),document.addEventListener("keydown",O=>{O.code!=="Space"||O.repeat||document.querySelector("dialog[open]")||O.target.closest("button, a, input, textarea, [contenteditable]")||(O.preventDefault(),c.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&z()),t.onChange(()=>{D(),l.open&&F()}),D(),a}function ug(i,e,t,n){let s=new Map,r=e.inside.audio;i.followAudio(r);let a,o,l=()=>a&&!i.seeking&&e.isAwake&&r.currentTime<o,c,h=0,u=(y,b)=>{let M=`voice/${y}/${b}.mp3`;return s.has(M)||s.set(M,(async()=>{let w=await fetch(M);if(!w.ok)throw new Error(`${M} is missing`);return e.inside.audio.decodeAudioData(await w.arrayBuffer())})().catch(w=>console.warn(w.message))),s.get(M)},d=hg(i,e,t,n,u),f=y=>{let b=Object.keys(n[t.language]),M=Math.max(0,b.indexOf(y));for(let w of b.slice(M,M+3))u(t.language,w)};f();for(let y of wt)e.load(y);let p=()=>{a?.stop(),a=void 0};async function _(y){let b=++h;p();let M=i.time,w=await u(t.language,y);if(b!==h||!w||i.seeking)return;let{audio:v,out:x}=e.inside;e.isAwake||await i.until(()=>b!==h||e.isAwake,w.duration);let S=i.time-M;b!==h||S>=w.duration||!e.isAwake||(a=new AudioBufferSourceNode(v,{buffer:w}),a.connect(x),a.start(0,S),o=v.currentTime+w.duration-S)}let g=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(g);function m(y,b){c={keys:y,now:b},g.hidden=!1,g.replaceChildren(...y.map((M,w)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(M)});return v.dataset.order=String(w+1).padStart(2,"0"),w+1===b?v.setAttribute("aria-current","step"):w+1<b&&(v.className="done"),v})),requestAnimationFrame(()=>g.classList.add("shown"))}return t.onChange(()=>{f(d.current),c&&m(c.keys,c.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...y)=>y.forEach(b=>{u(t.language,b)}),at(y,b){return ag(t.of(y),t.language,y,n[t.language][y],b)},async tell(y,{at:b,rest:M=.25,fill:w,isShown:v=!0}={}){l()&&await i.until(()=>!l());let x=n[t.language]?.[y];if(!x)throw new Error(`Nobody has spoken the line ${y}`);d.current=y,f(y),_(y),await(v?t.say(y,{seconds:x+M,at:b,fill:w,spokenFor:x,times:n}):i.wait(x+M))},steps:m,noSteps(){c=void 0,g.classList.remove("shown")},stop(){h++,p()}}}var De={};wy(De,{ACESFilmicToneMapping:()=>lf,AddEquation:()=>Qs,AddOperation:()=>Tm,AdditiveAnimationBlendMode:()=>vf,AdditiveBlending:()=>Ks,AgXToneMapping:()=>hf,AlphaFormat:()=>xf,AlwaysCompare:()=>Sf,AlwaysDepth:()=>vl,AlwaysStencilFunc:()=>Lm,AmbientLight:()=>Sc,AnimationAction:()=>Lc,AnimationClip:()=>Ys,AnimationLoader:()=>dd,AnimationMixer:()=>Td,AnimationObjectGroup:()=>wd,AnimationUtils:()=>ud,ArcCurve:()=>Gl,ArrayCamera:()=>Rc,ArrowHelper:()=>$d,AttachedBindMode:()=>Xu,Audio:()=>Ic,AudioAnalyser:()=>bd,AudioContext:()=>oo,AudioListener:()=>Md,AudioLoader:()=>vd,AxesHelper:()=>Yd,BackSide:()=>Rn,BasicDepthPacking:()=>Im,BasicShadowMap:()=>Dx,BatchedMesh:()=>Dl,BezierInterpolant:()=>gc,Bone:()=>Fa,BooleanKeyframeTrack:()=>Zi,Box2:()=>Nc,Box3:()=>ln,Box3Helper:()=>Xd,BoxGeometry:()=>Xs,BoxHelper:()=>Wd,BufferAttribute:()=>Nt,BufferGeometry:()=>tt,BufferGeometryLoader:()=>Ec,ByteType:()=>ff,Cache:()=>Ti,Camera:()=>Br,CameraHelper:()=>Hd,CanvasTexture:()=>ld,CapsuleGeometry:()=>Bl,CatmullRomCurve3:()=>Hl,CineonToneMapping:()=>of,CircleGeometry:()=>zl,ClampToEdgeWrapping:()=>Dn,Clock:()=>Pd,Color:()=>xe,ColorKeyframeTrack:()=>no,ColorManagement:()=>ut,Compatibility:()=>M_,CompressedArrayTexture:()=>ad,CompressedCubeTexture:()=>od,CompressedTexture:()=>Lr,CompressedTextureLoader:()=>fd,ConeGeometry:()=>Ga,ConstantAlphaFactor:()=>Sm,ConstantColorFactor:()=>ym,Controls:()=>Jd,CubeCamera:()=>kr,CubeDepthTexture:()=>za,CubeReflectionMapping:()=>ui,CubeRefractionMapping:()=>Ki,CubeTexture:()=>Ws,CubeTextureLoader:()=>pd,CubicBezierCurve:()=>Ha,CubicBezierCurve3:()=>Wl,CubicInterpolant:()=>pc,CullFaceBack:()=>jd,CullFaceFront:()=>sm,CullFaceFrontBack:()=>Nx,CullFaceNone:()=>im,Curve:()=>Hn,CurvePath:()=>ql,CustomBlending:()=>am,CustomToneMapping:()=>cf,CylinderGeometry:()=>Va,Cylindrical:()=>Nd,Data3DTexture:()=>Er,DataArrayTexture:()=>Ar,DataTexture:()=>_n,DataTextureLoader:()=>md,DataUtils:()=>Kd,DecrementStencilOp:()=>jx,DecrementWrapStencilOp:()=>t_,DefaultLoadingManager:()=>Wm,DepthFormat:()=>Ai,DepthStencilFormat:()=>Pi,DepthTexture:()=>$i,DetachedBindMode:()=>Am,DirectionalLight:()=>Mc,DirectionalLightHelper:()=>Gd,DiscreteInterpolant:()=>mc,DodecahedronGeometry:()=>kl,DoubleSide:()=>Jn,DstAlphaFactor:()=>mm,DstColorFactor:()=>xm,DynamicCopyUsage:()=>m_,DynamicDrawUsage:()=>vh,DynamicReadUsage:()=>d_,EdgesGeometry:()=>Vl,EllipseCurve:()=>Nr,EqualCompare:()=>Um,EqualDepth:()=>Ml,EqualStencilFunc:()=>r_,EquirectangularReflectionMapping:()=>Hr,EquirectangularRefractionMapping:()=>Wr,Euler:()=>oi,EventDispatcher:()=>Gn,ExternalTexture:()=>ka,ExtrudeGeometry:()=>Jl,FileLoader:()=>hi,Float16BufferAttribute:()=>td,Float32BufferAttribute:()=>Pe,FloatType:()=>vn,Fog:()=>Rl,FogExp2:()=>El,FramebufferTexture:()=>rd,FrontSide:()=>xs,Frustum:()=>qi,FrustumArray:()=>Oa,GLBufferAttribute:()=>Cd,GLSL1:()=>x_,GLSL3:()=>bf,GreaterCompare:()=>Fm,GreaterDepth:()=>bl,GreaterEqualCompare:()=>Mf,GreaterEqualDepth:()=>Sl,GreaterEqualStencilFunc:()=>c_,GreaterStencilFunc:()=>o_,GridHelper:()=>kd,Group:()=>ds,HTMLTexture:()=>cd,HalfFloatType:()=>cn,HemisphereLight:()=>_c,HemisphereLightHelper:()=>zd,IcosahedronGeometry:()=>Kl,ImageBitmapLoader:()=>_d,ImageLoader:()=>Zs,ImageUtils:()=>Al,IncrementStencilOp:()=>Qx,IncrementWrapStencilOp:()=>e_,InstancedBufferAttribute:()=>ci,InstancedBufferGeometry:()=>zr,InstancedInterleavedBuffer:()=>Ac,InstancedMesh:()=>Nl,Int16BufferAttribute:()=>ju,Int32BufferAttribute:()=>ed,Int8BufferAttribute:()=>Ju,IntType:()=>Fc,InterleavedBuffer:()=>Pr,InterleavedBufferAttribute:()=>Hs,Interpolant:()=>gs,InterpolateBezier:()=>qu,InterpolateDiscrete:()=>Ea,InterpolateLinear:()=>Tl,InterpolateSmooth:()=>fl,InterpolationSamplingMode:()=>y_,InterpolationSamplingType:()=>v_,InvertStencilOp:()=>n_,KeepStencilOp:()=>pl,KeyframeTrack:()=>Fn,LOD:()=>Il,LatheGeometry:()=>Ql,Layers:()=>Rr,LessCompare:()=>Dm,LessDepth:()=>yl,LessEqualCompare:()=>yf,LessEqualDepth:()=>wr,LessEqualStencilFunc:()=>a_,LessStencilFunc:()=>s_,Light:()=>Ri,LightProbe:()=>wc,LightShadow:()=>Or,Line:()=>Ei,Line3:()=>Ud,LineBasicMaterial:()=>pn,LineCurve:()=>Wa,LineCurve3:()=>Xl,LineDashedMaterial:()=>fc,LineLoop:()=>Ul,LineSegments:()=>Zn,LinearFilter:()=>Ot,LinearInterpolant:()=>to,LinearMipMapLinearFilter:()=>zx,LinearMipMapNearestFilter:()=>Bx,LinearMipmapLinearFilter:()=>di,LinearMipmapNearestFilter:()=>df,LinearSRGBColorSpace:()=>zs,LinearToneMapping:()=>rf,LinearTransfer:()=>Ca,Loader:()=>yn,LoaderUtils:()=>ao,LoadingManager:()=>so,LoopOnce:()=>Em,LoopPingPong:()=>Cm,LoopRepeat:()=>Rm,MOUSE:()=>Px,Material:()=>an,MaterialBlending:()=>Ux,MaterialLoader:()=>Tc,MathUtils:()=>I_,Matrix2:()=>Dd,Matrix3:()=>et,Matrix4:()=>Ke,MaxEquation:()=>hm,Mesh:()=>Bt,MeshBasicMaterial:()=>li,MeshDepthMaterial:()=>ja,MeshDistanceMaterial:()=>eo,MeshLambertMaterial:()=>uc,MeshMatcapMaterial:()=>dc,MeshNormalMaterial:()=>hc,MeshPhongMaterial:()=>lc,MeshPhysicalMaterial:()=>oc,MeshStandardMaterial:()=>Qa,MeshToonMaterial:()=>cc,MinEquation:()=>cm,MirroredRepeatWrapping:()=>Aa,MixOperation:()=>wm,MultiplyBlending:()=>tf,MultiplyOperation:()=>co,NearestFilter:()=>Et,NearestMipMapLinearFilter:()=>Ox,NearestMipMapNearestFilter:()=>Fx,NearestMipmapLinearFilter:()=>Uc,NearestMipmapNearestFilter:()=>ho,NeutralToneMapping:()=>uf,NeverCompare:()=>Nm,NeverDepth:()=>_l,NeverStencilFunc:()=>i_,NoBlending:()=>Js,NoColorSpace:()=>ji,NoNormalPacking:()=>$x,NoToneMapping:()=>Ii,NormalAnimationBlendMode:()=>xh,NormalBlending:()=>Gr,NormalGAPacking:()=>Zx,NormalRGPacking:()=>Yx,NotEqualCompare:()=>Om,NotEqualDepth:()=>wl,NotEqualStencilFunc:()=>l_,NumberKeyframeTrack:()=>Ur,Object3D:()=>Rt,ObjectLoader:()=>xd,ObjectSpaceNormalMap:()=>Pm,OctahedronGeometry:()=>Za,OneFactor:()=>dm,OneMinusConstantAlphaFactor:()=>bm,OneMinusConstantColorFactor:()=>Mm,OneMinusDstAlphaFactor:()=>gm,OneMinusDstColorFactor:()=>_m,OneMinusSrcAlphaFactor:()=>sf,OneMinusSrcColorFactor:()=>pm,OrthographicCamera:()=>Ci,PCFShadowMap:()=>lo,PCFSoftShadowMap:()=>rm,PMREMGenerator:()=>bh,Path:()=>qs,PerspectiveCamera:()=>$t,Plane:()=>ri,PlaneGeometry:()=>Yi,PlaneHelper:()=>qd,PointLight:()=>yc,PointLightHelper:()=>Bd,Points:()=>Fl,PointsMaterial:()=>Ba,PolarGridHelper:()=>Vd,PolyhedronGeometry:()=>ms,PositionalAudio:()=>Sd,PropertyBinding:()=>At,PropertyMixer:()=>Pc,QuadraticBezierCurve:()=>Xa,QuadraticBezierCurve3:()=>qa,Quaternion:()=>fn,QuaternionKeyframeTrack:()=>Fr,QuaternionLinearInterpolant:()=>xc,R11_EAC_Format:()=>Yc,RED_GREEN_RGTC2_Format:()=>_o,RED_RGTC1_Format:()=>ph,REVISION:()=>nm,RG11_EAC_Format:()=>xo,RGBADepthPacking:()=>Wx,RGBAFormat:()=>Un,RGBAIntegerFormat:()=>kc,RGBA_ASTC_10x10_Format:()=>lh,RGBA_ASTC_10x5_Format:()=>rh,RGBA_ASTC_10x6_Format:()=>ah,RGBA_ASTC_10x8_Format:()=>oh,RGBA_ASTC_12x10_Format:()=>ch,RGBA_ASTC_12x12_Format:()=>hh,RGBA_ASTC_4x4_Format:()=>Kc,RGBA_ASTC_5x4_Format:()=>Qc,RGBA_ASTC_5x5_Format:()=>jc,RGBA_ASTC_6x5_Format:()=>eh,RGBA_ASTC_6x6_Format:()=>th,RGBA_ASTC_8x5_Format:()=>nh,RGBA_ASTC_8x6_Format:()=>ih,RGBA_ASTC_8x8_Format:()=>sh,RGBA_BPTC_Format:()=>uh,RGBA_ETC2_EAC_Format:()=>$c,RGBA_PVRTC_2BPPV1_Format:()=>Wc,RGBA_PVRTC_4BPPV1_Format:()=>Hc,RGBA_S3TC_DXT1_Format:()=>po,RGBA_S3TC_DXT3_Format:()=>mo,RGBA_S3TC_DXT5_Format:()=>go,RGBDepthPacking:()=>Xx,RGBFormat:()=>_f,RGBIntegerFormat:()=>kx,RGB_BPTC_SIGNED_Format:()=>dh,RGB_BPTC_UNSIGNED_Format:()=>fh,RGB_ETC1_Format:()=>Xc,RGB_ETC2_Format:()=>qc,RGB_PVRTC_2BPPV1_Format:()=>Gc,RGB_PVRTC_4BPPV1_Format:()=>Vc,RGB_S3TC_DXT1_Format:()=>fo,RGDepthPacking:()=>qx,RGFormat:()=>_s,RGIntegerFormat:()=>zc,RawShaderMaterial:()=>Ka,Ray:()=>ps,Raycaster:()=>Id,RectAreaLight:()=>bc,RedFormat:()=>qr,RedIntegerFormat:()=>uo,ReinhardToneMapping:()=>af,RenderObjectRefreshType:()=>S_,RenderTarget:()=>La,RenderTarget3D:()=>Ad,RepeatWrapping:()=>Bs,ReplaceStencilOp:()=>Kx,ReverseSubtractEquation:()=>lm,RingGeometry:()=>jl,SIGNED_R11_EAC_Format:()=>Zc,SIGNED_RED_GREEN_RGTC2_Format:()=>gh,SIGNED_RED_RGTC1_Format:()=>mh,SIGNED_RG11_EAC_Format:()=>Jc,SRGBColorSpace:()=>Nn,SRGBTransfer:()=>Tt,Scene:()=>Ir,ShaderChunk:()=>rt,ShaderLib:()=>Li,ShaderMaterial:()=>Kt,ShadowMaterial:()=>ac,Shape:()=>$s,ShapeGeometry:()=>ec,ShapePath:()=>Zd,ShapeUtils:()=>ai,ShortType:()=>pf,Skeleton:()=>Ll,SkeletonHelper:()=>Od,SkinnedMesh:()=>Pl,Source:()=>$u,Sphere:()=>rn,SphereGeometry:()=>Ja,Spherical:()=>Ld,SphericalHarmonics3:()=>ro,SplineCurve:()=>$a,SpotLight:()=>vc,SpotLightHelper:()=>Fd,Sprite:()=>Cl,SpriteMaterial:()=>Ua,SrcAlphaFactor:()=>nf,SrcAlphaSaturateFactor:()=>vm,SrcColorFactor:()=>fm,StaticCopyUsage:()=>p_,StaticDrawUsage:()=>_h,StaticReadUsage:()=>u_,StereoCamera:()=>yd,StreamCopyUsage:()=>g_,StreamDrawUsage:()=>h_,StreamReadUsage:()=>f_,StringKeyframeTrack:()=>Ji,SubtractEquation:()=>om,SubtractiveBlending:()=>ef,TOUCH:()=>Lx,TangentSpaceNormalMap:()=>Qi,TetrahedronGeometry:()=>tc,Texture:()=>Yt,TextureLoader:()=>gd,TextureSource:()=>Yn,TextureUtils:()=>Qd,Timer:()=>Cc,TimestampQuery:()=>__,TorusGeometry:()=>nc,TorusKnotGeometry:()=>ic,Triangle:()=>Gs,TriangleFanDrawMode:()=>Hx,TriangleStripDrawMode:()=>Gx,TrianglesDrawMode:()=>Vx,TubeGeometry:()=>sc,UVMapping:()=>Dc,Uint16BufferAttribute:()=>Na,Uint32BufferAttribute:()=>Da,Uint8BufferAttribute:()=>Ku,Uint8ClampedBufferAttribute:()=>Qu,Uniform:()=>Ed,UniformsGroup:()=>Rd,UniformsLib:()=>Re,UniformsUtils:()=>vo,UnsignedByteType:()=>On,UnsignedInt101111Type:()=>gf,UnsignedInt248Type:()=>js,UnsignedInt5999Type:()=>mf,UnsignedIntType:()=>Kn,UnsignedShort4444Type:()=>Oc,UnsignedShort5551Type:()=>Bc,UnsignedShortType:()=>Xr,VSMShadowMap:()=>Vr,Vector2:()=>Q,Vector3:()=>I,Vector4:()=>mt,VectorKeyframeTrack:()=>io,VideoFrameTexture:()=>sd,VideoTexture:()=>Ol,WebGL3DRenderTarget:()=>Zu,WebGLArrayRenderTarget:()=>Yu,WebGLCoordinateSystem:()=>Vn,WebGLCubeRenderTarget:()=>Mo,WebGLRenderTarget:()=>Ht,WebGLRenderer:()=>wh,WebGLUtils:()=>_v,WebGPUCoordinateSystem:()=>ks,WebXRController:()=>Cr,WireframeGeometry:()=>rc,WrapAroundEnding:()=>Ra,ZeroCurvatureEnding:()=>Fs,ZeroFactor:()=>um,ZeroSlopeEnding:()=>Os,ZeroStencilOp:()=>Jx,createCanvasElement:()=>Bm,error:()=>ze,getConsoleFunction:()=>A_,log:()=>Pa,setConsoleFunction:()=>T_,warn:()=>be,warnOnce:()=>xn});var nm="188",Px={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},im=0,jd=1,sm=2,Nx=3,Dx=0,lo=1,rm=2,Vr=3,xs=0,Rn=1,Jn=2,Js=0,Gr=1,Ks=2,ef=3,tf=4,am=5,Ux=6,Qs=100,om=101,lm=102,cm=103,hm=104,um=200,dm=201,fm=202,pm=203,nf=204,sf=205,mm=206,gm=207,xm=208,_m=209,vm=210,ym=211,Mm=212,Sm=213,bm=214,_l=0,vl=1,yl=2,wr=3,Ml=4,Sl=5,bl=6,wl=7,co=0,wm=1,Tm=2,Ii=0,rf=1,af=2,of=3,lf=4,cf=5,hf=6,uf=7,Xu="attached",Am="detached",Dc=300,ui=301,Ki=302,Hr=303,Wr=304,Bs=1e3,Dn=1001,Aa=1002,Et=1003,ho=1004,Fx=1004,Uc=1005,Ox=1005,Ot=1006,df=1007,Bx=1007,di=1008,zx=1008,On=1009,ff=1010,pf=1011,Xr=1012,Fc=1013,Kn=1014,vn=1015,cn=1016,Oc=1017,Bc=1018,js=1020,mf=35902,gf=35899,xf=1021,_f=1022,Un=1023,Ai=1026,Pi=1027,qr=1028,uo=1029,_s=1030,zc=1031,kx=1032,kc=1033,fo=33776,po=33777,mo=33778,go=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,$c=37496,Yc=37488,Zc=37489,xo=37490,Jc=37491,Kc=37808,Qc=37809,jc=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,ah=37817,oh=37818,lh=37819,ch=37820,hh=37821,uh=36492,dh=36494,fh=36495,ph=36283,mh=36284,_o=36285,gh=36286,Em=2200,Rm=2201,Cm=2202,Ea=2300,Tl=2301,fl=2302,qu=2303,Fs=2400,Os=2401,Ra=2402,xh=2500,vf=2501,Vx=0,Gx=1,Hx=2,Im=3200,Wx=3201,Xx=3202,qx=3203,Qi=0,Pm=1,ji="",Nn="srgb",zs="srgb-linear",Ca="linear",Tt="srgb",$x="",Yx="rg",Zx="ga",Jx=0,pl=7680,Kx=7681,Qx=7682,jx=7683,e_=34055,t_=34056,n_=5386,i_=512,s_=513,r_=514,a_=515,o_=516,l_=517,c_=518,Lm=519,Nm=512,Dm=513,Um=514,yf=515,Fm=516,Om=517,Mf=518,Sf=519,_h=35044,vh=35048,h_=35040,u_=35045,d_=35049,f_=35041,p_=35046,m_=35050,g_=35042,x_="100",bf="300 es",Vn=2e3,ks=2001,__={COMPUTE:"compute",RENDER:"render"},v_={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},y_={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},M_={TEXTURE_COMPARE:"depthTextureCompare"},S_={NONE:0,SHARED:1,FULL:2};function e1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dg(i,e){let t=i.length;for(i.push(e);t>0;){let n=t-1>>1;if(i[n]<=e)break;i[t]=i[n],t=n}i[t]=e}function fg(i){let e=i[0],t=i.pop(),n=i.length;if(n===0)return e;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=t));)i[s]=i[r],s=r;return i[s]=t,e}var b_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(b_.Float16Array=Float16Array);function ba(i,e){return new b_[i](e)}function w_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bm(){let i=Ia("canvas");return i.style.display="block",i}var pg={},Vs=null;function T_(i){Vs=i}function A_(){return Vs}function Pa(...i){let e="THREE."+i.shift();Vs?Vs("log",e,...i):console.log(e,...i)}function E_(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=E_(i);let e="THREE."+i.shift();if(Vs)Vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=E_(i);let e="THREE."+i.shift();if(Vs)Vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xn(...i){let e=i.join(" ");e in pg||(pg[e]=!0,be(...i))}function R_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var C_={[_l]:_l,[yl]:bl,[Ml]:Ml,[wr]:Sl,[vl]:vl,[bl]:yl,[wl]:wl,[Sl]:wr},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mg=1234567,br=Math.PI/180,Tr=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function zm(i,e){return(i%e+e)%e}function t1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n1(i,e,t){return i!==e?(t-i)/(e-i):0}function ml(i,e,t){return(1-t)*i+t*e}function i1(i,e,t,n){return ml(i,e,1-Math.exp(-t*n))}function s1(i,e=1){return e-Math.abs(zm(i,e*2)-e)}function r1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l1(i,e){return i+Math.random()*(e-i)}function c1(i){return i*(.5-Math.random())}function h1(i){i!==void 0&&(mg=i);let e=mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u1(i){return i*br}function d1(i){return i*Tr}function f1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function m1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function km(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var I_={DEG2RAD:br,RAD2DEG:Tr,generateUUID:fi,clamp:Ze,euclideanModulo:zm,mapLinear:t1,inverseLerp:n1,lerp:ml,damp:i1,pingpong:s1,smoothstep:r1,smootherstep:a1,randInt:o1,randFloat:l1,randFloatSpread:c1,seededRandom:h1,degToRad:u1,radToDeg:d1,isPowerOfTwo:f1,ceilPowerOfTwo:p1,floorPowerOfTwo:yh,setQuaternionFromProperEuler:m1,normalize:Vm,denormalize:km},Q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ap.copy(this).projectOnVector(e),this.sub(ap)}reflect(e){return this.sub(ap.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ap=new I,gg=new fn,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],b=s[4],M=s[7],w=s[2],v=s[5],x=s[8];return r[0]=a*_+o*y+l*w,r[3]=a*g+o*b+l*v,r[6]=a*m+o*M+l*x,r[1]=c*_+h*y+u*w,r[4]=c*g+h*b+u*v,r[7]=c*m+h*M+u*x,r[2]=d*_+f*y+p*w,r[5]=d*g+f*b+p*v,r[8]=d*m+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(op.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(op.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(op.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},op=new et,xg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ta(s.r),s.g=Ta(s.g),s.b=Ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:Ca,toXYZ:xg,fromXYZ:_g,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:xg,fromXYZ:_g,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var ut=g1();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ia,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=Ia("canvas")),ia.width=e.width,ia.height=e.height;let s=ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x1=0,Yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lp(s[a].image)):r.push(lp(s[a]))}else r=lp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var $u=class extends Yn{constructor(e=null){xn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},_1=0,cp=new I,Yt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Ot,a=di,o=Un,l=On,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=fi(),this.name="",this.source=new Yn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cp).x}get height(){return this.source.getSize(cp).y}get depth(){return this.source.getSize(cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Dc;Yt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,w=(m+1)/2,v=(h+d)/4,x=(u+_)/4,S=(p+g)/4;return b>M&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yu=class extends Ht{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ar(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Er=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zu=class extends Ht{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Er(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sa.setFromMatrixColumn(e,0).length(),r=1/sa.setFromMatrixColumn(e,1).length(),a=1/sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v1,e,y1)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ps.crossVectors(n,qn),Ps.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ps.crossVectors(n,qn)),Ps.normalize(),Kh.crossVectors(qn,Ps),s[0]=Ps.x,s[4]=Kh.x,s[8]=qn.x,s[1]=Ps.y,s[5]=Kh.y,s[9]=qn.y,s[2]=Ps.z,s[6]=Kh.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],b=n[7],M=n[11],w=n[15],v=s[0],x=s[4],S=s[8],R=s[12],E=s[1],P=s[5],N=s[9],D=s[13],z=s[2],L=s[6],V=s[10],F=s[14],O=s[3],G=s[7],q=s[11],ee=s[15];return r[0]=a*v+o*E+l*z+c*O,r[4]=a*x+o*P+l*L+c*G,r[8]=a*S+o*N+l*V+c*q,r[12]=a*R+o*D+l*F+c*ee,r[1]=h*v+u*E+d*z+f*O,r[5]=h*x+u*P+d*L+f*G,r[9]=h*S+u*N+d*V+f*q,r[13]=h*R+u*D+d*F+f*ee,r[2]=p*v+_*E+g*z+m*O,r[6]=p*x+_*P+g*L+m*G,r[10]=p*S+_*N+g*V+m*q,r[14]=p*R+_*D+g*F+m*ee,r[3]=y*v+b*E+M*z+w*O,r[7]=y*x+b*P+M*L+w*G,r[11]=y*S+b*N+M*V+w*q,r[15]=y*R+b*D+M*F+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],y=l*f-c*d,b=o*f-c*u,M=o*d-l*u,w=a*f-c*h,v=a*d-l*h,x=a*u-o*h;return t*(_*y-g*b+m*M)-n*(p*y-g*w+m*v)+s*(p*b-_*w+m*x)-r*(p*M-_*v+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=t*o-n*a,b=t*l-s*a,M=t*c-r*a,w=n*l-s*o,v=n*c-r*o,x=s*c-r*l,S=h*_-u*p,R=h*g-d*p,E=h*m-f*p,P=u*g-d*_,N=u*m-f*_,D=d*m-f*g,z=y*D-b*N+M*P+w*E-v*R+x*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/z;return e[0]=(o*D-l*N+c*P)*L,e[1]=(s*N-n*D-r*P)*L,e[2]=(_*x-g*v+m*w)*L,e[3]=(d*v-u*x-f*w)*L,e[4]=(l*E-a*D-c*R)*L,e[5]=(t*D-s*E+r*R)*L,e[6]=(g*M-p*x-m*b)*L,e[7]=(h*x-d*M+f*b)*L,e[8]=(a*N-o*E+c*S)*L,e[9]=(n*E-t*N-r*S)*L,e[10]=(p*v-_*M+m*y)*L,e[11]=(u*M-h*v-f*y)*L,e[12]=(o*R-a*P-l*S)*L,e[13]=(t*P-n*R+s*S)*L,e[14]=(_*b-p*w-g*y)*L,e[15]=(h*w-u*b+d*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,y=l*c,b=l*h,M=l*u,w=n.x,v=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+M)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(d+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(p+b)*x,s[9]=(g-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sa.set(s[0],s[1],s[2]).length(),o=sa.set(s[4],s[5],s[6]).length(),l=sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Vn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ks)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sa=new I,yi=new Ke,v1=new I(0,0,0),y1=new I(1,1,1),Ps=new I,Kh=new I,qn=new I,vg=new Ke,yg=new fn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yg.setFromEuler(this),this.setFromQuaternion(yg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M1=0,Mg=new I,ra=new fn,rs=new Ke,Qh=new I,el=new I,S1=new I,b1=new fn,Sg=new I(1,0,0),bg=new I(0,1,0),wg=new I(0,0,1),Tg={type:"added"},w1={type:"removed"},aa={type:"childadded",child:null},hp={type:"childremoved",child:null},up=!0,dp=!0,Rt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new oi,n=new fn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new et}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=up,this.matrixWorldAutoUpdate=dp,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(Sg,e)}rotateY(e){return this.rotateOnAxis(bg,e)}rotateZ(e){return this.rotateOnAxis(wg,e)}translateOnAxis(e,t){return Mg.copy(e).applyQuaternion(this.quaternion),this.position.add(Mg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sg,e)}translateY(e){return this.translateOnAxis(bg,e)}translateZ(e){return this.translateOnAxis(wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qh.copy(e):Qh.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(el,Qh,this.up):rs.lookAt(Qh,el,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),ra.setFromRotationMatrix(rs),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tg),aa.child=e,this.dispatchEvent(aa),aa.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w1),hp.child=e,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tg),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),up=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dp=e}};Rt.DEFAULT_UP=new I(0,1,0);var ds=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T1={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ds;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function fp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=zm(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fp(a,r,e+1/3),this.g=fp(a,r,e),this.b=fp(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=P_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return ut.workingToColorSpace(An.copy(this),e),Math.round(Ze(An.r*255,0,255))*65536+Math.round(Ze(An.g*255,0,255))*256+Math.round(Ze(An.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Nn){ut.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(dr),Mi.s===0&&(Mi.h=dr.h),dr.s===0&&(dr.h=Mi.h);let n=ml(Mi.h,dr.h,t),s=ml(Mi.s,dr.s,t),r=ml(Mi.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new xe;xe.NAMES=P_;var El=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Rl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new I,as=new I,pp=new I,os=new I,oa=new I,la=new I,Ag=new I,mp=new I,gp=new I,xp=new I,_p=new mt,vp=new mt,yp=new mt,Gs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),as.subVectors(n,t),pp.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(as),l=Si.dot(pp),c=as.dot(as),h=as.dot(pp),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _p.setScalar(0),vp.setScalar(0),yp.setScalar(0),_p.fromBufferAttribute(e,t),vp.fromBufferAttribute(e,n),yp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_p,r.x),a.addScaledVector(vp,r.y),a.addScaledVector(yp,r.z),a}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),as.subVectors(e,t),Si.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Si.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;oa.subVectors(s,n),la.subVectors(r,n),mp.subVectors(e,n);let l=oa.dot(mp),c=la.dot(mp);if(l<=0&&c<=0)return t.copy(n);gp.subVectors(e,s);let h=oa.dot(gp),u=la.dot(gp);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(oa,a);xp.subVectors(e,r);let f=oa.dot(xp),p=la.dot(xp);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ag.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Ag,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(oa,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jh.copy(n.boundingBox)),jh.applyMatrix4(e.matrixWorld),this.union(jh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tl),eu.subVectors(this.max,tl),ca.subVectors(e.a,tl),ha.subVectors(e.b,tl),ua.subVectors(e.c,tl),!Mp(A1,ca,ha,ua,eu)))return!1;Ls.subVectors(ha,ca),Ns.subVectors(ua,ha),fr.subVectors(ca,ua);let t=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-fr.z,fr.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,fr.z,0,-fr.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-fr.y,fr.x,0];return Mp(t,ca,ha,ua,eu)?(tu.crossVectors(Ls,Ns),t=[tu.x,tu.y,tu.z],Mp(t,ca,ha,ua,eu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new I,new I,new I,new I,new I,new I,new I,new I],bi=new I,jh=new ln,ca=new I,ha=new I,ua=new I,Ls=new I,Ns=new I,fr=new I,tl=new I,eu=new I,tu=new I,pr=new I,A1=[1,0,0,0,1,0,0,0,1];function Mp(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),h=n.dot(pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new I,nu=new Q,E1=0,Nt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):km(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vm(e,this.array)}},Ju=class extends Nt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ku=class extends Nt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Qu=class extends Nt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},ju=class extends Nt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Na=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ed=class extends Nt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Da=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},td=class extends Nt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(xn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Pe=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},R1=new ln,nl=new I,Sp=new I,rn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);let t=nl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(Sp)),this.expandByPoint(nl.copy(e.center).sub(Sp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C1=0,si=new Ke,bp=new Rt,da=new I,$n=new ln,il=new ln,Gi=new I,iu=new I,su=new I,tt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e1(e)?Da:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return bp.lookAt(e),bp.updateMatrix(),this.applyMatrix4(bp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(iu.addVectors(this.boundingBox.min,$n.min),su.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(iu),this.boundingBox.expandByPoint(su)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];il.setFromBufferAttribute(o),this.morphTargetsRelative?(iu.addVectors($n.min,il.min),su.addVectors($n.max,il.max),$n.expandByPoint(iu),$n.expandByPoint(su)):($n.expandByPoint(il.min),$n.expandByPoint(il.max))}$n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(da.fromBufferAttribute(e,c),Gi.add(da)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let h=new I,u=new I,d=new I,f=new Q,p=new Q,_=new Q,g=new I,m=new I;function y(R,E,P){c[R]=c[E]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),o[R].add(g),o[E].add(g),o[P].add(g),l[R].add(m),l[E].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,E=b.length;R<E;++R){let P=b[R],N=P.start,D=P.count;for(let z=N,L=Math.min(e.count,N+D);z<L;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new I,w=new I,v=new I,x=new I;function S(R){v.fromBufferAttribute(s,R),x.copy(v);let E=o[R];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,E);let N=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new I,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):km(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vm(e,this.data.array)}},wp=new I,I1=new I,P1=new et,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wp.subVectors(n,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P1.getNormalMatrix(e),s=this.coplanarPoint(wp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L1=0,an=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Gr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ua=class extends an{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa,sl=new I,pa=new I,ma=new I,ga=new Q,rl=new Q,L_=new Ke,ru=new I,al=new I,au=new I,Rg=new Q,Tp=new Q,Cg=new Q,Cl=class extends Rt{constructor(e=new Ua){if(super(),this.isSprite=!0,this.type="Sprite",fa===void 0){fa=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(t,5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute("position",new Hs(n,3,0,!1)),fa.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=fa,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pa.setFromMatrixScale(this.matrixWorld),L_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pa.multiplyScalar(-ma.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ou(ru.set(-.5,-.5,0),ma,a,pa,s,r),ou(al.set(.5,-.5,0),ma,a,pa,s,r),ou(au.set(.5,.5,0),ma,a,pa,s,r),Rg.set(0,0),Tp.set(1,0),Cg.set(1,1);let o=e.ray.intersectTriangle(ru,al,au,!1,sl);if(o===null&&(ou(al.set(-.5,.5,0),ma,a,pa,s,r),Tp.set(0,1),o=e.ray.intersectTriangle(ru,au,al,!1,sl),o===null))return;let l=e.ray.origin.distanceTo(sl);l<e.near||l>e.far||t.push({distance:l,point:sl.clone(),uv:Gs.getInterpolation(sl,ru,al,au,Rg,Tp,Cg,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ou(i,e,t,n,s,r){ga.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(rl.x=r*ga.x-s*ga.y,rl.y=s*ga.x+r*ga.y):rl.copy(ga),i.copy(e),i.x+=rl.x,i.y+=rl.y,i.applyMatrix4(L_)}var lu=new I,Ig=new I,Il=class extends Rt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){lu.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(lu);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){lu.setFromMatrixPosition(e.matrixWorld),Ig.setFromMatrixPosition(this.matrixWorld);let n=lu.distanceTo(Ig)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},cs=new I,Ap=new I,cu=new I,hu=new I,ps=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ap.copy(e).add(t).multiplyScalar(.5),cu.copy(t).sub(e).normalize(),hu.copy(this.origin).sub(Ap);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cu),o=hu.dot(this.direction),l=-hu.dot(cu),c=hu.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ap).addScaledVector(cu,d),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,b=n.z-a.z,M=Math.abs(l),w=Math.abs(c),v=Math.abs(h),x,S,R,E,P,N,D,z,L,V,F,O;if(M>=w&&M>=v?(R=l,N=u,L=p,O=m,l>=0?(x=c,S=h,E=d,P=f,D=_,z=g,V=y,F=b):(x=h,S=c,E=f,P=d,D=g,z=_,V=b,F=y)):w>=v?(R=c,N=d,L=_,O=y,c>=0?(x=h,S=l,E=f,P=u,D=g,z=p,V=b,F=m):(x=l,S=h,E=u,P=f,D=p,z=g,V=m,F=b)):(R=h,N=f,L=g,O=b,h>=0?(x=l,S=c,E=u,P=d,D=p,z=_,V=m,F=y):(x=c,S=l,E=d,P=u,D=_,z=p,V=y,F=m)),R===0)return null;let G=x/R,q=S/R,ee=1/R,he=E-G*N,Le=P-q*N,$=D-G*L,le=z-q*L,Te=V-G*O,Be=F-q*O,oe=Te*le-Be*$,Ge=he*Be-Le*Te,Pt=$*Le-le*he;if(s){if(oe<0||Ge<0||Pt<0)return null}else if((oe<0||Ge<0||Pt<0)&&(oe>0||Ge>0||Pt>0))return null;let $e=oe+Ge+Pt;if($e===0)return null;let ot=ee*(oe*N+Ge*L+Pt*O);return($e>0?ot<0:ot>0)?null:this.at(ot/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pg=new Ke,mr=new ps,uu=new rn,Lg=new I,du=new I,fu=new I,pu=new I,Ng=new I,Dg=new I,Ug=new I,mu=new Q,gu=new Q,xu=new Q,Ep=new mt,_u=new mt,Fg=new I,vu=new I,Bt=class extends Rt{constructor(e=new tt,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_u.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ep.fromBufferAttribute(a[c],t),o?_u.addScaledVector(Ep,u):_u.addScaledVector(Ep.sub(n),u))}n.add(_u)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(uu.containsPoint(mr.origin)===!1&&(mr.intersectSphere(uu,Lg)===null||mr.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Pg.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Pg),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let v=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=yu(this,m,e,n,c,h,u,v,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=yu(this,a,e,n,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let v=M,x=M+1,S=M+2;s=yu(this,m,e,n,c,h,u,v,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,b=g+1,M=g+2;s=yu(this,a,e,n,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function N1(i,e,t,n,s,r,a,o){let l;if(e.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xs,o),l===null)return null;vu.copy(o),vu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vu);return c<t.near||c>t.far?null:{distance:c,point:vu.clone(),object:i}}function yu(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,du),i.getVertexAttribute("position",l,fu),i.getVertexAttribute("position",c,pu);let h=N1(i,e,t,n,du,fu,pu,Fg);if(h){let u=new I;Gs.getBarycoord(Fg,du,fu,pu,u),s&&(i.getVertexAttribute("uv",o,mu),i.getVertexAttribute("uv",l,gu),i.getVertexAttribute("uv",c,xu),h.uv=new Q().addScaledVector(mu,u.x).addScaledVector(gu,u.y).addScaledVector(xu,u.z)),r&&(i.getVertexAttribute("uv1",o,mu),i.getVertexAttribute("uv1",l,gu),i.getVertexAttribute("uv1",c,xu),h.uv1=new Q().addScaledVector(mu,u.x).addScaledVector(gu,u.y).addScaledVector(xu,u.z)),a&&(i.getVertexAttribute("normal",o,Ng),i.getVertexAttribute("normal",l,Dg),i.getVertexAttribute("normal",c,Ug),h.normal=new I().addScaledVector(Ng,u.x).addScaledVector(Dg,u.y).addScaledVector(Ug,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Gs.getNormal(du,fu,pu,d.normal),h.face=d,h.barycoord=u}return h}var ol=new mt,Og=new mt,Bg=new mt,zg=new mt,ll=new mt,Mu=new I,Rp=new rn,kg=new Ke,Cp=new ps,Pl=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mu),this.boundingBox.expandByPoint(Mu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mu),this.boundingSphere.expandByPoint(Mu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rp.copy(this.boundingSphere),Rp.applyMatrix4(s),e.ray.intersectsSphere(Rp)!==!1&&(kg.copy(s).invert(),Cp.copy(e.ray).applyMatrix4(kg),!(this.boundingBox!==null&&Cp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cp)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ll.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ll),n.x=ll.x,n.y=ll.y,n.z=ll.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Og.fromBufferAttribute(s.attributes.skinIndex,e),Bg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ol.copy(t),t.set(0,0,0,0)):(ol.set(t.x,t.y,t.z,1),t.set(0,0,0)),ol.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bg.getComponent(r);if(a!==0){let o=Og.getComponent(r);zg.copy(ol).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(zg,a)}}return t.isVector4&&(t.w=ol.w),t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vg=new Ke,D1=new Ke,Ll=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:D1;Vg.multiplyMatrices(o,t[r]),Vg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,Un,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(be("Skeleton: No bone found with UUID:",r),a=new Fa),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ci=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xa=new Ke,Gg=new Ke,Su=[],Hg=new ln,U1=new Ke,cl=new Bt,hl=new rn,Nl=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),Hg.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(Hg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),hl.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(n),e.ray.intersectsSphere(hl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xa),Gg.multiplyMatrices(n,xa),cl.matrixWorld=Gg,cl.raycast(e,Su);for(let a=0,o=Su.length;a<o;a++){let l=Su[a];l.instanceId=r,l.object=this,t.push(l)}Su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,qr,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gr=new rn,F1=new Q(.5,.5),bu=new I,qi=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],b=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-p,w-y).normalize(),s[1].setComponents(c+a,f+h,m+p,w+y).normalize(),s[2].setComponents(c+o,f+u,m+_,w+b).normalize(),s[3].setComponents(c-o,f-u,m-_,w-b).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,w-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,w-M).normalize(),t===Vn)s[5].setComponents(c+l,f+d,m+g,w+M).normalize();else if(t===ks)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=F1.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bu.x=s.normal.x>0?e.max.x:e.min.x,bu.y=s.normal.y>0?e.max.y:e.min.y,bu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wg=new Ke,Oa=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Wg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function O1(i,e){return i-e}function B1(i,e){return i.z-e.z}function z1(i,e){return e.z-i.z}var Wp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},kn=new Ke,k1=new xe(1,1,1),V1=new qi,G1=new Oa,wu=new ln,Hi=new rn,Ip=new I,Xg=new I,qg=new I,H1=new I,Pp=new Wp,En=new Bt,Tu=[];function W1(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Wi(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Dl=class extends Bt{constructor(e,t,n=t*2,s){super(new tt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new _n(t,e,e,uo,Kn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new _n(t,e,e,Un,vn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new _n(t,e,e,Un,vn);n.colorSpace=ut.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Nt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Nt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,kn),this.getBoundingBoxAt(r,wu).applyMatrix4(kn),e.union(wu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,kn),this.getBoundingSphereAt(r,Hi).applyMatrix4(kn),e.union(Hi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(s=fg(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;kn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(k1.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=fg(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);W1(u,d,l);let f=u.itemSize;for(let p=u.count,_=c;p<_;p++){let g=l+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,dg(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,dg(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,_=e-u;for(let g=h;g<h+d;g++)p[g]=p[g]+_;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:_,itemSize:g}=p;_.copyWithin(e*g,h*g,(h+u)*g),p.addUpdateRange(e*g,u*g),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new ln,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ip.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new rn;this.getBoundingBoxAt(e,wu),wu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Ip.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Ip))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(O1);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Wi(this._multiDrawCounts,s),Wi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Wi(this._mergedDrawCounts,a),Wi(this._mergedDrawStarts,o),Wi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Wi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Wi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Wi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new tt,this._initializeGeometry(r));let a=this.geometry;r.index&&Wi(r.index.array,a.index.array);for(let o in r.attributes)Wi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Hi.copy(this.boundingSphere),Hi.applyMatrix4(r),e.ray.intersectsSphere(Hi)!==!1){En.material=this.material,En.geometry.index=a.index,En.geometry.attributes=a.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new ln),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new rn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];En.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,En.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(e,Tu);for(let u=0,d=Tu.length;u<d;u++){let f=Tu[u];f.object=this,f.batchId=o,t.push(f)}Tu.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,y=e.isArrayCamera?G1:V1;g&&(e.isArrayCamera?y.setFromArrayCamera(e):(kn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(kn,e.coordinateSystem,e.reversedDepth)));let b=0,M=0;if(this.sortObjects){kn.copy(this.matrixWorld).invert(),Xg.setFromMatrixPosition(e.matrixWorld).applyMatrix4(kn),qg.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(kn);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,kn),this.getBoundingSphereAt(R,Hi).applyMatrix4(kn);let E=!1;if(g&&(E=!y.intersectsSphere(Hi)),!E){let P=_[R],N=H1.subVectors(Hi.center,Xg).dot(qg);Pp.push(P.start,P.count,N,x)}}let w=Pp.list,v=this.customSort;v===null?w.sort(n.transparent?z1:B1):v.call(this,w,e);for(let x=0,S=w.length;x<S;x++){let R=w[x],E=R.start*o*l,P=R.count*l;s==="merged"?M>0&&d[M-1]===E&&f[M-1]===P?p[M-1]++:(d[M]=E,f[M]=P,p[M]=1,M++):(h[b]=E,u[b]=P),m[b]=R.index,b++}Pp.reset()}else for(let w=0,v=c.length;w<v;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,S=!1;if(g&&(this.getMatrixAt(w,kn),this.getBoundingSphereAt(x,Hi).applyMatrix4(kn),S=!y.intersectsSphere(Hi)),!S){let R=_[x],E=R.start*o*l,P=R.count*l;s==="merged"?M>0&&d[M-1]===E&&f[M-1]===P?p[M-1]++:(d[M]=E,f[M]=P,p[M]=1,M++):(h[b]=E,u[b]=P),m[b]=w,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},pn=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nd=new I,id=new I,$g=new Ke,ul=new ps,Au=new rn,Lp=new I,Yg=new I,Ei=class extends Rt{constructor(e=new tt,t=new pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nd.fromBufferAttribute(t,s-1),id.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nd.distanceTo(id);e.setAttribute("lineDistance",new Pe(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Au.copy(n.boundingSphere),Au.applyMatrix4(s),Au.radius+=r,e.ray.intersectsSphere(Au)===!1)return;$g.copy(s).invert(),ul.copy(e.ray).applyMatrix4($g);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),y=h.getX(_+1),b=Eu(this,e,ul,l,m,y,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Eu(this,e,ul,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Eu(this,e,ul,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Eu(this,e,ul,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eu(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(nd.fromBufferAttribute(o,s),id.fromBufferAttribute(o,r),t.distanceSqToSegment(nd,id,Lp,Yg)>n)return;Lp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lp);if(!(c<e.near||c>e.far))return{distance:c,point:Yg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zg=new I,Jg=new I,Zn=class extends Ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zg.fromBufferAttribute(t,s),Jg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zg.distanceTo(Jg);e.setAttribute("lineDistance",new Pe(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ul=class extends Ei{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ba=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kg=new Ke,Xp=new ps,Ru=new rn,Cu=new I,Fl=class extends Rt{constructor(e=new tt,t=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ru.copy(n.boundingSphere),Ru.applyMatrix4(s),Ru.radius+=r,e.ray.intersectsSphere(Ru)===!1)return;Kg.copy(s).invert(),Xp.copy(e.ray).applyMatrix4(Kg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);Cu.fromBufferAttribute(u,g),Qg(Cu,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Cu.fromBufferAttribute(u,p),Qg(Cu,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qg(i,e,t,n,s,r,a){let o=Xp.distanceSqToPoint(i);if(o<t){let l=new I;Xp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ol=class extends Yt{constructor(e,t,n,s,r=Ot,a=Ot,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},sd=class extends Ol{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},rd=class extends Yt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Et,this.minFilter=Et,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this}},Lr=class extends Yt{constructor(e=[],t,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},ad=class extends Lr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Dn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},od=class extends Lr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ws=class extends Yt{constructor(e=[],t=ui,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ld=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cd=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},$i=class extends Yt{constructor(e,t,n=Kn,s,r,a,o=Et,l=Et,c,h=Ai,u=1){if(h!==Ai&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends $i{constructor(e,t=Kn,n=ui,s,r,a=Et,o=Et,l,c=Ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function p(_,g,m,y,b,M,w,v,x,S,R){let E=M/x,P=w/S,N=M/2,D=w/2,z=v/2,L=x+1,V=S+1,F=0,O=0,G=new I;for(let q=0;q<V;q++){let ee=q*P-D;for(let he=0;he<L;he++){let Le=he*E-N;G[_]=Le*y,G[g]=ee*b,G[m]=z,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(he/x),u.push(1-q/S),F+=1}}for(let q=0;q<S;q++)for(let ee=0;ee<x;ee++){let he=d+ee+L*q,Le=d+ee+L*(q+1),$=d+(ee+1)+L*(q+1),le=d+(ee+1)+L*q;l.push(he,Le,le),l.push(Le,$,le),O+=6}o.addGroup(f,O,R),f+=O,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Bl=class i extends tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,g=new I,m=new I;for(let y=0;y<=p;y++){let b=0,M=0,w=0,v=0;if(y<=n){let R=y/n,E=R*Math.PI/2;M=-h-e*Math.cos(E),w=e*Math.sin(E),v=-e*Math.cos(E),b=R*u}else if(y<=n+r){let R=(y-n)/r;M=-h+R*t,w=e,v=0,b=u+R*d}else{let R=(y-n-r)/n,E=R*Math.PI/2;M=h+e*Math.sin(E),w=e*Math.cos(E),v=e*Math.sin(E),b=u+d+R*u}let x=Math.max(0,Math.min(1,b/f)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let R=0;R<=s;R++){let E=R/s,P=E*Math.PI*2,N=Math.sin(P),D=Math.cos(P);m.x=-w*D,m.y=M,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*D,v,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+S,x)}if(y>0){let R=(y-1)*_;for(let E=0;E<s;E++){let P=R+E,N=R+E+1,D=y*_+E,z=y*_+E+1;a.push(P,N,D),a.push(N,z,D)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zl=class i extends tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Va=class i extends tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function y(){let M=new I,w=new I,v=0,x=(t-e)/n;for(let S=0;S<=r;S++){let R=[],E=S/r,P=E*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,z=D*l+o,L=Math.sin(z),V=Math.cos(z);w.x=P*L,w.y=-E*n+g,w.z=P*V,u.push(w.x,w.y,w.z),M.set(L,x,V).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-E),R.push(p++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let E=_[R][S],P=_[R+1][S],N=_[R+1][S+1],D=_[R][S+1];(e>0||R!==0)&&(h.push(E,P,D),v+=3),(t>0||R!==r-1)&&(h.push(P,N,D),v+=3)}c.addGroup(m,v,0),m+=v}function b(M){let w=p,v=new Q,x=new I,S=0,R=M===!0?e:t,E=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let z=N/s*l+o,L=Math.cos(z),V=Math.sin(z);x.x=R*V,x.y=g*E,x.z=R*L,u.push(x.x,x.y,x.z),d.push(0,E,0),v.x=L*.5+.5,v.y=V*.5*E+.5,f.push(v.x,v.y),p++}for(let N=0;N<s;N++){let D=w+N,z=P+N;M===!0?h.push(z,z+1,D):h.push(z+1,z,D),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class i extends Va{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ms=class i extends tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new I,M=new I,w=new I;for(let v=0;v<t.length;v+=3)f(t[v+0],b),f(t[v+1],M),f(t[v+2],w),l(b,M,w,y)}function l(y,b,M,w){let v=w+1,x=[];for(let S=0;S<=v;S++){x[S]=[];let R=y.clone().lerp(M,S/v),E=b.clone().lerp(M,S/v),P=v-S;for(let N=0;N<=P;N++)N===0&&S===v?x[S][N]=R:x[S][N]=R.clone().lerp(E,N/P)}for(let S=0;S<v;S++)for(let R=0;R<2*(v-S)-1;R++){let E=Math.floor(R/2);R%2===0?(d(x[S][E+1]),d(x[S+1][E]),d(x[S][E])):(d(x[S][E+1]),d(x[S+1][E+1]),d(x[S+1][E]))}}function c(y){let b=new I;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],M=a[y+2],w=a[y+4],v=Math.max(b,M,w),x=Math.min(b,M,w);v>.9&&x<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let y=new I,b=new I,M=new I,w=new I,v=new Q,x=new Q,S=new Q;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),v.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(y).add(b).add(M).divideScalar(3);let P=g(w);_(v,E+0,y,P),_(x,E+2,b,P),_(S,E+4,M,P)}}function _(y,b,M,w){w<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},kl=class i extends ms{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Iu=new I,Pu=new I,Np=new I,Lu=new Gs,Vl=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(br*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=Lu;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Lu.getNormal(Np),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let b=(y+1)%3,M=u[y],w=u[b],v=Lu[h[y]],x=Lu[h[b]],S=`${M}_${w}`,R=`${w}_${M}`,E=d.get(R);E?(Np.dot(E.normal)<=r&&(f.push(v.x,v.y,v.z),f.push(x.x,x.y,x.z)),d.set(R,null)):d.has(S)||d.set(S,{index0:c[y],index1:c[b],normal:Np.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;Iu.fromBufferAttribute(o,_),Pu.fromBufferAttribute(o,g),f.push(Iu.x,Iu.y,Iu.z),f.push(Pu.x,Pu.y,Pu.z)}this.setAttribute("position",new Pe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Q:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends Nr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gm(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jg=new I,ex=new I,Dp=new Gm,Up=new Gm,Fp=new Gm,Hl=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ex.subVectors(s[0],s[1]).add(s[0]),c=ex);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Dp.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Up.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),Fp.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Dp.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Up.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fp.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Dp.calc(l),Up.calc(l),Fp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tx(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function X1(i,e){let t=1-i;return t*t*e}function q1(i,e){return 2*(1-i)*i*e}function $1(i,e){return i*i*e}function gl(i,e,t,n){return X1(i,e)+q1(i,t)+$1(i,n)}function Y1(i,e){let t=1-i;return t*t*t*e}function Z1(i,e){let t=1-i;return 3*t*t*i*e}function J1(i,e){return 3*(1-i)*i*i*e}function K1(i,e){return i*i*i*e}function xl(i,e,t,n,s){return Y1(i,e)+Z1(i,t)+J1(i,n)+K1(i,s)}var Ha=class extends Hn{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xl(e,s.x,r.x,a.x,o.x),xl(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends Hn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xl(e,s.x,r.x,a.x,o.x),xl(e,s.y,r.y,a.y,o.y),xl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Hn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Hn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Hn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(e,s.x,r.x,a.x),gl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Hn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(e,s.x,r.x,a.x),gl(e,s.y,r.y,a.y),gl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(tx(o,l.x,c.x,h.x,u.x),tx(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},hd=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Hl,CubicBezierCurve:Ha,CubicBezierCurve3:Wl,EllipseCurve:Nr,LineCurve:Wa,LineCurve3:Xl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:$a}),ql=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends ql{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xa(this.currentPoint.clone(),new Q(e,t),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new Q(e,t),new Q(n,s),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Nr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends qs{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qs().fromJSON(s))}return this}};function Q1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=N_(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=iM(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $l(r,a,t,o,l,c,0),a}function N_(i,e,t,n,s){let r;if(s===pM(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nx(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nx(a/n|0,i[a],i[a+1],r);return r&&Ya(r,r.next)&&(Zl(r),r=r.next),r}function Dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ya(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Zl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $l(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lM(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?eM(i,n,s,r):j1(i)){e.push(l.i,i.i,c.i),Zl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tM(Dr(i),e),$l(i,e,t,n,s,r,2)):a===2&&nM(i,e,t,n,s,r):$l(Dr(i),e,t,n,s,r,1);break}}}function j1(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&dl(s,o,r,l,a,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=qp(f,p,e,t,n),y=qp(_,g,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&dl(o,h,l,u,c,d,b.x,b.y)&&Gt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&dl(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&dl(o,h,l,u,c,d,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&dl(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tM(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ya(n,s)&&U_(n,t,t.next,s)&&Yl(n,s)&&Yl(s,n)&&(e.push(n.i,t.i,s.i),Zl(t),Zl(t.next),t=i=s),t=t.next}while(t!==i);return Dr(t)}function nM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uM(a,o)){let l=F_(a,o);a=Dr(a,a.next),l=Dr(l,l.next),$l(a,e,t,n,s,r,0),$l(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function iM(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=N_(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hM(c))}s.sort(sM);for(let r=0;r<s.length;r++)t=rM(s[r],t);return t}function sM(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rM(i,e){let t=aM(i,e);if(!t)return e;let n=F_(t,i);return Dr(n,n.next),Dr(t,t.next)}function aM(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ya(i,t))return t;do{if(Ya(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&D_(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Yl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&oM(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function oM(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function lM(i,e,t,n){let s=i;do s.z===0&&(s.z=qp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cM(s)}function cM(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function D_(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dl(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&D_(i,e,t,n,s,r,a,o)}function uM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dM(i,e)&&(Yl(i,e)&&Yl(e,i)&&fM(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Ya(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ya(i,e){return i.x===e.x&&i.y===e.y}function U_(i,e,t,n){let s=Du(Gt(i,e,t)),r=Du(Gt(i,e,n)),a=Du(Gt(t,n,i)),o=Du(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Nu(i,t,e)||r===0&&Nu(i,n,e)||a===0&&Nu(t,i,n)||o===0&&Nu(t,e,n))}function Nu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Du(i){return i>0?1:i<0?-1:0}function dM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&U_(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yl(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function fM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function F_(i,e){let t=$p(i.i,i.x,i.y),n=$p(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nx(i,e,t,n){let s=$p(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $p(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yp=class{static triangulate(e,t,n=2){return Q1(e,t,n)}},ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ix(e),sx(n,e);let a=e.length;t.forEach(ix);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sx(n,t[l]);let o=Yp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ix(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sx(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jl=class i extends tt{constructor(e=new $s([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:mM,b,M=!1,w,v,x,S;if(m){b=m.getSpacedPoints(h),M=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,te),v=new I,x=new I,S=new I}d||(g=0,f=0,p=0,_=0);let R=o.extractPoints(c),E=R.shape,P=R.holes;!ai.isClockWise(E)&&(E=E.reverse());for(let te=0,me=P.length;te<me;te++){let de=P[te];ai.isClockWise(de)&&(P[te]=de.reverse())}function D(te){let de=10000000000000001e-36,Ne=te[0];for(let Me=1;Me<=te.length;Me++){let nt=Me%te.length,He=te[nt],lt=He.x-Ne.x,dt=He.y-Ne.y,yt=lt*lt+dt*dt,k=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Ne.x),Math.abs(Ne.y)),tn=de*k*k;if(yt<=tn){te.splice(nt,1),Me--;continue}Ne=He}}D(E),P.forEach(D);let z=P.length,L=E;for(let te=0;te<z;te++){let me=P[te];E=E.concat(me)}function V(te,me,de){return me||ze("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,de)}let F=E.length;function O(te,me,de){let Ne,Me,nt,He=te.x-me.x,lt=te.y-me.y,dt=de.x-te.x,yt=de.y-te.y,k=He*He+lt*lt,tn=He*yt-lt*dt;if(Math.abs(tn)>Number.EPSILON){let ct=Math.sqrt(k),Dt=Math.sqrt(dt*dt+yt*yt),fe=me.x-lt/ct,Wt=me.y+He/ct,Ye=de.x-yt/Dt,je=de.y+dt/Dt,C=((Ye-fe)*yt-(je-Wt)*dt)/(He*yt-lt*dt);Ne=fe+He*C-te.x,Me=Wt+lt*C-te.y;let T=Ne*Ne+Me*Me;if(T<=2)return new Q(Ne,Me);nt=Math.sqrt(T/2)}else{let ct=!1;He>Number.EPSILON?dt>Number.EPSILON&&(ct=!0):He<-Number.EPSILON?dt<-Number.EPSILON&&(ct=!0):Math.sign(lt)===Math.sign(yt)&&(ct=!0),ct?(Ne=-lt,Me=He,nt=Math.sqrt(k)):(Ne=He,Me=lt,nt=Math.sqrt(k/2))}return new Q(Ne/nt,Me/nt)}let G=[];for(let te=0,me=L.length,de=me-1,Ne=te+1;te<me;te++,de++,Ne++)de===me&&(de=0),Ne===me&&(Ne=0),G[te]=O(L[te],L[de],L[Ne]);let q=[],ee,he=G.concat();for(let te=0,me=z;te<me;te++){let de=P[te];ee=[];for(let Ne=0,Me=de.length,nt=Me-1,He=Ne+1;Ne<Me;Ne++,nt++,He++)nt===Me&&(nt=0),He===Me&&(He=0),ee[Ne]=O(de[Ne],de[nt],de[He]);q.push(ee),he=he.concat(ee)}let Le;if(g===0)Le=ai.triangulateShape(L,P);else{let te=[],me=[];for(let de=0;de<g;de++){let Ne=de/g,Me=f*Math.cos(Ne*Math.PI/2),nt=p*Math.sin(Ne*Math.PI/2)+_;for(let He=0,lt=L.length;He<lt;He++){let dt=V(L[He],G[He],nt);Ge(dt.x,dt.y,-Me),Ne===0&&te.push(dt)}for(let He=0,lt=z;He<lt;He++){let dt=P[He];ee=q[He];let yt=[];for(let k=0,tn=dt.length;k<tn;k++){let ct=V(dt[k],ee[k],nt);Ge(ct.x,ct.y,-Me),Ne===0&&yt.push(ct)}Ne===0&&me.push(yt)}}Le=ai.triangulateShape(te,me)}let $=Le.length,le=p+_;for(let te=0;te<F;te++){let me=d?V(E[te],he[te],le):E[te];M?(x.copy(w.normals[0]).multiplyScalar(me.x),v.copy(w.binormals[0]).multiplyScalar(me.y),S.copy(b[0]).add(x).add(v),Ge(S.x,S.y,S.z)):Ge(me.x,me.y,0)}for(let te=1;te<=h;te++)for(let me=0;me<F;me++){let de=d?V(E[me],he[me],le):E[me];M?(x.copy(w.normals[te]).multiplyScalar(de.x),v.copy(w.binormals[te]).multiplyScalar(de.y),S.copy(b[te]).add(x).add(v),Ge(S.x,S.y,S.z)):Ge(de.x,de.y,u/h*te)}for(let te=g-1;te>=0;te--){let me=te/g,de=f*Math.cos(me*Math.PI/2),Ne=p*Math.sin(me*Math.PI/2)+_;for(let Me=0,nt=L.length;Me<nt;Me++){let He=V(L[Me],G[Me],Ne);Ge(He.x,He.y,u+de)}for(let Me=0,nt=P.length;Me<nt;Me++){let He=P[Me];ee=q[Me];for(let lt=0,dt=He.length;lt<dt;lt++){let yt=V(He[lt],ee[lt],Ne);M?Ge(yt.x,yt.y+b[h-1].y,b[h-1].x+de):Ge(yt.x,yt.y,u+de)}}}Te(),Be();function Te(){let te=s.length/3;if(d){let me=0,de=F*me;for(let Ne=0;Ne<$;Ne++){let Me=Le[Ne];Pt(Me[2]+de,Me[1]+de,Me[0]+de)}me=h+g*2,de=F*me;for(let Ne=0;Ne<$;Ne++){let Me=Le[Ne];Pt(Me[0]+de,Me[1]+de,Me[2]+de)}}else{for(let me=0;me<$;me++){let de=Le[me];Pt(de[2],de[1],de[0])}for(let me=0;me<$;me++){let de=Le[me];Pt(de[0]+F*h,de[1]+F*h,de[2]+F*h)}}n.addGroup(te,s.length/3-te,0)}function Be(){let te=s.length/3,me=0;oe(L,me),me+=L.length;for(let de=0,Ne=P.length;de<Ne;de++){let Me=P[de];oe(Me,me),me+=Me.length}n.addGroup(te,s.length/3-te,1)}function oe(te,me){let de=te.length;for(;--de>=0;){let Ne=de,Me=de-1;Me<0&&(Me=te.length-1);for(let nt=0,He=h+g*2;nt<He;nt++){let lt=F*nt,dt=F*(nt+1),yt=me+Ne+lt,k=me+Me+lt,tn=me+Me+dt,ct=me+Ne+dt;$e(yt,k,tn,ct)}}}function Ge(te,me,de){l.push(te),l.push(me),l.push(de)}function Pt(te,me,de){ot(te),ot(me),ot(de);let Ne=s.length/3,Me=y.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);_t(Me[0]),_t(Me[1]),_t(Me[2])}function $e(te,me,de,Ne){ot(te),ot(me),ot(Ne),ot(me),ot(de),ot(Ne);let Me=s.length/3,nt=y.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);_t(nt[0]),_t(nt[1]),_t(nt[3]),_t(nt[1]),_t(nt[2]),_t(nt[3])}function ot(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function _t(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hd[s.type]().fromJSON(s)),new i(n,e.options)}},mM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Q(r,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-u),new Q(d,1-p),new Q(_,1-m)]:[new Q(o,1-l),new Q(h,1-u),new Q(f,1-p),new Q(g,1-m)]}};function gM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kl=class i extends ms{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ql=class i extends tt{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new Q,f=new I,p=new I,_=new I,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let b=n+y*h*s,M=Math.sin(b),w=Math.cos(b);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*M,u.y=e[v].y,u.z=e[v].x*w,a.push(u.x,u.y,u.z),d.x=y/t,d.y=v/(e.length-1),o.push(d.x,d.y);let x=l[3*v+0]*M,S=l[3*v+1],R=l[3*v+0]*w;c.push(x,S,R)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,w=M,v=M+e.length,x=M+e.length+1,S=M+1;r.push(w,v,S),r.push(x,S,v)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Za=class i extends ms{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yi=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-y,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,M=y+c*(m+1),w=y+1+c*(m+1),v=y+1+c*m;f.push(b,M,v),f.push(M,w,v)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jl=class i extends tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,p=new Q;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,b=y,M=y+n+1,w=y+n+2,v=y+1;o.push(b,M,v),o.push(M,w,v)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ec=class i extends tt{constructor(e=new $s([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];ai.isClockWise(y)===!0&&(p[g]=y.reverse())}let _=ai.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){let y=_[g],b=y[0]+u,M=y[1]+u,w=y[2]+u;n.push(b,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function xM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ja=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],b=m/n,M=a+b*o,w=e*Math.cos(M),v=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let R=S/t,E=s+R*r;u.x=-v*Math.cos(E),u.y=w,u.z=v*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-b),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let b=h[m][y+1],M=h[m][y],w=h[m+1][y],v=h[m+1][y+1];(m!==0||a>0)&&f.push(b,M,v),(m!==n-1||l<Math.PI)&&f.push(M,w,v)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tc=class i extends ms{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nc=class i extends tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ic=class i extends tt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new I,d=new I,f=new I,p=new I,_=new I,g=new I,m=new I;for(let b=0;b<=n;++b){let M=b/n*r*Math.PI*2;y(M,r,a,e,f),y(M+.01,r,a,e,p),g.subVectors(p,f),m.addVectors(p,f),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let w=0;w<=s;++w){let v=w/s*Math.PI*2,x=-t*Math.cos(v),S=t*Math.sin(v);u.x=f.x+(x*m.x+S*_.x),u.y=f.y+(x*m.y+S*_.y),u.z=f.z+(x*m.z+S*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(b/n),h.push(w/s)}}for(let b=1;b<=n;b++)for(let M=1;M<=s;M++){let w=(s+1)*(b-1)+(M-1),v=(s+1)*b+(M-1),x=(s+1)*b+M,S=(s+1)*(b-1)+M;o.push(w,v,S),o.push(v,x,S)}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2));function y(b,M,w,v,x){let S=Math.cos(b),R=Math.sin(b),E=w/M*b,P=Math.cos(E);x.x=v*(2+P)*.5*S,x.y=v*(2+P)*R*.5,x.z=v*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},sc=class i extends tt{constructor(e=new qa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new Q,h=new I,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),m()}function g(b){h=e.getPointAt(b/t,h);let M=a.normals[b],w=a.binormals[b];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*w.x,l.y=R*M.y+S*w.y,l.z=R*M.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let w=(s+1)*(b-1)+(M-1),v=(s+1)*b+(M-1),x=(s+1)*b+M,S=(s+1)*(b-1)+M;p.push(w,v,S),p.push(v,x,S)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},rc=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new I,r=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,_=Math.min(o.count,d+f);p<_;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),y=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),rx(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),rx(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rx(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var ax=Object.freeze({__proto__:null,BoxGeometry:Xs,CapsuleGeometry:Bl,CircleGeometry:zl,ConeGeometry:Ga,CylinderGeometry:Va,DodecahedronGeometry:kl,EdgesGeometry:Vl,ExtrudeGeometry:Jl,IcosahedronGeometry:Kl,LatheGeometry:Ql,OctahedronGeometry:Za,PlaneGeometry:Yi,PolyhedronGeometry:ms,RingGeometry:jl,ShapeGeometry:ec,SphereGeometry:Ja,TetrahedronGeometry:tc,TorusGeometry:nc,TorusKnotGeometry:ic,TubeGeometry:sc,WireframeGeometry:rc}),ac=class extends an{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ox(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ox(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let s in n)e[s]=n[s]}return e}function ox(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _M(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var vo={clone:$r,merge:Cn},vM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vM,this.fragmentShader=yM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=_M(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qa=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends Qa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lc=class extends an{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cc=class extends an{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=class extends an{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},uc=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dc=class extends an{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends pn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function O_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function B_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function MM(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*s;if(!(p<t||p>=n)){u.push(c.times[f]);for(let _=0;_<h;++_)d.push(c.values[f*h+_])}}u.length!==0&&(c.times=wi(u,c.times.constructor),c.values=wi(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function SM(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,_;if(r<=o.times[0]){let m=h,y=u-h;_=o.values.slice(m,y)}else if(r>=o.times[p]){let m=p*u+h,y=m+u-h;_=o.values.slice(m,y)}else{let m=o.createInterpolant();m.evaluate(r),_=m.resultBuffer.slice()}l==="quaternion"&&new fn().fromArray(_).normalize().conjugate().toArray(_);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let y=0;y<f;y+=4){let b=m*f+y;fn.multiplyQuaternionsFlat(c.values,b,_,0,c.values,b)}else{let y=m*f+d,b=f-d*2;for(let M=0;M<b;++M)c.values[y+M]-=_[M]}}return i.blendMode=vf,i}var ud=class{static convertArray(e,t){return wi(e,t)}static isTypedArray(e){return w_(e)}static hasTangents(e){return wa(e)}static getKeyframeOrder(e){return O_(e)}static sortedArray(e,t,n){return Zp(e,t,n)}static flattenJSON(e,t,n,s){B_(e,t,n,s)}static subclip(e,t,n,s,r=30){return MM(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return SM(e,t,n,s)}},gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case Ra:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,l=2*n-t;break;case Ra:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*_+.5*p,M=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[c+w]+b*a[l+w]+M*a[u+w];return r}},to=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},mc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gc=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,y=u[m],b=u[m+1],M=e*d+p*2,w=h[M],v=h[M+1],x=wM(n,t,y,w,s);r[p]=z_(x,_,b,v,g)}return r}};function z_(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wM(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=z_(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wi(t,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wi(e.times,Array),values:wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wa(e.settings)&&(n.settings={inTangents:wi(e.settings.inTangents,Array),outTangents:wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wa(this.settings)&&(lx(this.settings.inTangents,e),lx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wa(this.settings)&&(cx(this.settings.inTangents,e),cx(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&w_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Tl;var Zi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ea;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";var Ur=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ur.prototype.ValueTypeName="number";var xc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ea;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var Ys=class{constructor(e="",t=-1,n=[],s=xh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(AM(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=O_(l);l=Zp(l,1,h),c=Zp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ur(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function TM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ur;case"vector":case"vector2":case"vector3":case"vector4":return io;case"color":return no;case"quaternion":return Fr;case"bool":case"boolean":return Zi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function AM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=TM(i.type);if(i.times===void 0){let n=[],s=[];B_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),wa(i.settings)&&(t.settings={inTangents:wi(i.settings.inTangents,Float32Array),outTangents:wi(i.settings.outTangents,Float32Array)}),t}var Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hx(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hx(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hx(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wm=new so,yn=class{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},Jp=class extends Error{constructor(e,t){super(e),this.response=t}},hi=class extends yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=hs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:M})=>{if(b)m.close();else{_+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let v=0,x=h.length;v<x;v++){let S=h[v];S.onProgress&&S.onProgress(w)}m.enqueue(M),y()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Jp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ti.add(`file:${e}`,c);let h=hs[e];delete hs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=hs[e];if(h===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},dd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new hi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=Ys.parse(e[n]);t.push(s)}return t}},fd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Lr,l=new hi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let f=r.parse(d,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ot),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let _=0;_<d.mipmapCount;_++)a[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+_]),a[p].format=d.format,a[p].width=d.width,a[p].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Ot),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},_a=new WeakMap,Zs=class extends yn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=_a.get(a);u===void 0&&(u=[],_a.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ia("img");function l(){h(),t&&t(this);let u=_a.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}_a.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ti.remove(`image:${e}`);let d=_a.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}_a.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=new Ws;r.colorSpace=Nn;let a=new Zs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},md=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new _n,o=new hi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ze(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new _n;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Dn,e.wrapT=t.wrapT!==void 0?t.wrapT:Dn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ot,e.minFilter=t.minFilter!==void 0?t.minFilter:Ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=di),t.mipmapCount===1&&(e.minFilter=Ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},gd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new Zs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ri=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_c=class extends Ri{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Op=new Ke,ux=new I,dx=new I,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ux.setFromMatrixPosition(e.matrixWorld),t.position.copy(ux),dx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Op.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Op,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Op)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uu=new I,Fu=new fn,Xi=new I,Br=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uu,Fu,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uu,Fu,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Uu,Fu,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uu,Fu,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new I,fx=new Q,px=new Q,$t=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,fx,px),t.subVectors(px,fx)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kp=class extends Or{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vc=class extends Ri{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qp=class extends Or{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},yc=class extends Ri{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ci=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jp=class extends Or{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mc=class extends Ri{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new jp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sc=class extends Ri{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},bc=class extends Ri{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ro=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},wc=class extends Ri{constructor(e=new ro,t=1){super(void 0,t),xn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},mx={},Tc=class i extends yn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new hi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:ac,SpriteMaterial:Ua,RawShaderMaterial:Ka,ShaderMaterial:Kt,PointsMaterial:Ba,MeshPhysicalMaterial:oc,MeshStandardMaterial:Qa,MeshPhongMaterial:lc,MeshToonMaterial:cc,MeshNormalMaterial:hc,MeshLambertMaterial:uc,MeshDepthMaterial:ja,MeshDistanceMaterial:eo,MeshBasicMaterial:li,MeshMatcapMaterial:dc,LineDashedMaterial:fc,LineBasicMaterial:pn,Material:an,...mx}[e],s;return n===void 0?(xn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new an):s=new n,s}static registerMaterial(e,t){mx[e]=t}},ao=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},zr=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ac=class extends Pr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ec=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new hi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(f,p){if(t[p]!==void 0)return t[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),y=ba(g.type,m),b;return g.isInstancedInterleavedBuffer?b=new Ac(y,g.stride,g.meshPerAttribute):b=new Pr(y,g.stride),b.uuid=g.uuid,g.usage!==void 0&&b.setUsage(g.usage),t[p]=b,b}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=e.isInstancedBufferGeometry?new zr:new tt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let f=ba(o.type,o.array);a.setIndex(new Nt(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],_;if(p.isInterleavedBufferAttribute){let g=s(e.data,p.data);_=new Hs(g,p.itemSize,p.offset,p.normalized)}else{let g=ba(p.type,p.array);p.isInstancedBufferAttribute?_=new ci(g,p.itemSize,p.normalized,p.meshPerAttribute):_=new Nt(g,p.itemSize,p.normalized)}p.name!==void 0&&(_.name=p.name),p.usage!==void 0&&_.setUsage(p.usage),p.gpuType!==void 0&&(_.gpuType=p.gpuType),a.setAttribute(f,_)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],_=[];for(let g=0,m=p.length;g<m;g++){let y=p[g],b;if(y.isInterleavedBufferAttribute){let M=s(e.data,y.data);b=new Hs(M,y.itemSize,y.offset,y.normalized)}else{let M=ba(y.type,y.array);b=new Nt(M,y.itemSize,y.normalized)}y.name!==void 0&&(b.name=y.name),y.usage!==void 0&&b.setUsage(y.usage),y.gpuType!==void 0&&(b.gpuType=y.gpuType),_.push(b)}a.morphAttributes[f]=_}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let _=u[f],g=_.count===null?1/0:_.count;a.addGroup(_.start,g,_.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new rn().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Bp={},xd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new hi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){s!==void 0&&s(u),ze("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ze("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new hi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Bp[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new $s().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Ll().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new Ec;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in ax?o=ax[l.type].fromJSON(l,t):l.type in Bp?o=Bp[l.type].fromJSON(l,t):be(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new Tc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=Ys.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ba(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new so(t);r=new Zs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new _n(m.data,m.width,m.height)))}s[u.uuid]=new Yn(f)}else{let f=o(u.url);s[u.uuid]=new Yn(f)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:ba(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Zs(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new _n(p.data,p.width,p.height)))}n[l.uuid]=new Yn(h)}else{let h=await r(l.url);n[l.uuid]=new Yn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(be("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&be('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&be("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new _n:h=new Yt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,EM)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],gx),h.wrapT=n(o.wrap[1],gx)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,xx)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,xx)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(d){return t[d]===void 0&&be("ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,_=d.length;p<_;p++){let g=d[p];n[g]===void 0&&be("ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&be("ObjectLoader: Undefined material",d),n[d]}}function c(d){return s[d]===void 0&&be("ObjectLoader: Undefined texture",d),s[d]}let h,u;switch(e.type){case"Scene":a=new Ir,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new xe(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Rl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new El(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new $t(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Ci(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Sc(e.color,e.intensity);break;case"DirectionalLight":a=new Mc(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new yc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new bc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new vc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new _c(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new ro().fromArray(e.sh);a=new wc(d,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new Pl(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Bt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let f=e.count,p=e.instanceMatrix,_=e.instanceColor;a=new Nl(h,u,f),a.instanceMatrix=new ci(new Float32Array(p.array),16),_!==void 0&&(a.instanceColor=new ci(new Float32Array(_.array),_.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new Dl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(g=>{let m=null,y=null;return g.boundingBox!==void 0&&(m=new ln().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(y=new rn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=e.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new rn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new ln().fromJSON(e.boundingBox));break;case"LOD":a=new Il;break;case"Line":a=new Ei(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ul(o(e.geometry),l(e.material));break;case"LineSegments":a=new Zn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Fl(o(e.geometry),l(e.material));break;case"Sprite":a=new Cl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new ds;break;case"Bone":a=new Fa;break;default:a=new Rt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new I().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],t,n,s,r))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let p=d[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let d=e.levels;for(let f=0;f<d.length;f++){let p=d[f],_=a.getObjectByProperty("uuid",p.object);_!==void 0&&a.addLevel(_,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?be("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new Rt}})}},EM={UVMapping:Dc,CubeReflectionMapping:ui,CubeRefractionMapping:Ki,EquirectangularReflectionMapping:Hr,EquirectangularRefractionMapping:Wr},gx={RepeatWrapping:Bs,ClampToEdgeWrapping:Dn,MirroredRepeatWrapping:Aa},xx={NearestFilter:Et,NearestMipmapNearestFilter:ho,NearestMipmapLinearFilter:Uc,LinearFilter:Ot,LinearMipmapNearestFilter:df,LinearMipmapLinearFilter:di},zp=new WeakMap,_d=class extends yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{zp.has(a)===!0?(s&&s(zp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zp.set(l,c),Ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ou,oo=class{static getContext(){return Ou===void 0&&(Ou=new(window.AudioContext||window.webkitAudioContext)),Ou}static setContext(e){Ou=e}},vd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new hi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=oo.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){t(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ze(l),r.manager.itemError(e)}}},_x=new Ke,vx=new Ke,xr=new Ke,yd=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new $t,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new $t,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,xr.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(br*t.fov*.5)/t.zoom,o,l;vx.elements[12]=-s,_x.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,xr.elements[0]=2*t.near/(l-o),xr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(xr),o=-a*t.aspect-r,l=a*t.aspect-r,xr.elements[0]=2*t.near/(l-o),xr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(xr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(vx),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(_x),this.cameraR.matrixWorldNeedsUpdate=!0}},va=-90,ya=1,kr=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(va,ya,e,t);s.layers=this.layers,this.add(s);let r=new $t(va,ya,e,t);r.layers=this.layers,this.add(r);let a=new $t(va,ya,e,t);a.layers=this.layers,this.add(a);let o=new $t(va,ya,e,t);o.layers=this.layers,this.add(o);let l=new $t(va,ya,e,t);l.layers=this.layers,this.add(l);let c=new $t(va,ya,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=RM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function RM(){this._document.hidden===!1&&this.reset()}var _r=new I,kp=new fn,CM=new I,vr=new I,yr=new I,Md=class extends Rt{constructor(){super(),this.type="AudioListener",this.context=oo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Cc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(_r,kp,CM),vr.set(0,0,-1).applyQuaternion(kp),yr.set(0,1,0).applyQuaternion(kp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(_r.x,n),t.positionY.linearRampToValueAtTime(_r.y,n),t.positionZ.linearRampToValueAtTime(_r.z,n),t.forwardX.linearRampToValueAtTime(vr.x,n),t.forwardY.linearRampToValueAtTime(vr.y,n),t.forwardZ.linearRampToValueAtTime(vr.z,n),t.upX.linearRampToValueAtTime(yr.x,n),t.upY.linearRampToValueAtTime(yr.y,n),t.upZ.linearRampToValueAtTime(yr.z,n)}else t.setPosition(_r.x,_r.y,_r.z),t.setOrientation(vr.x,vr.y,vr.z,yr.x,yr.y,yr.z)}},Ic=class extends Rt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){be("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(be("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(be("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Mr=new I,yx=new fn,IM=new I,Sr=new I,Sd=class extends Ic{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Mr,yx,IM),Sr.set(0,0,1).applyQuaternion(yx);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Mr.x,n),t.positionY.linearRampToValueAtTime(Mr.y,n),t.positionZ.linearRampToValueAtTime(Mr.z,n),t.orientationX.linearRampToValueAtTime(Sr.x,n),t.orientationY.linearRampToValueAtTime(Sr.y,n),t.orientationZ.linearRampToValueAtTime(Sr.z,n)}else t.setPosition(Mr.x,Mr.y,Mr.z),t.setOrientation(Sr.x,Sr.y,Sr.z)}},bd=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Pc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){fn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;fn.multiplyQuaternionsFlat(e,a,e,t,e,n),fn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Xm="\\[\\]\\.:\\/",PM=new RegExp("["+Xm+"]","g"),qm="[^"+Xm+"]",LM="[^"+Xm.replace("\\.","")+"]",NM=/((?:WC+[\/:])*)/.source.replace("WC",qm),DM=/(WCOD+)?/.source.replace("WCOD",LM),UM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qm),FM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qm),OM=new RegExp("^"+NM+DM+UM+FM+"$"),BM=["material","materials","bones","map"],Bu=["__proto__","constructor","prototype"],em=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PM,"")}static parseTrackName(e){let t=OM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);BM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bu.includes(n)||Bu.includes(t.objectIndex)||Bu.includes(s)||Bu.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=em;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=fi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(d);for(let _=0,g=a;_!==g;++_)r[_].push(new At(d,n[_],s[_]))}else if(p<c){o=e[p];let _=--c,g=e[_];t[g.uuid]=p,e[p]=g,t[f]=_,e[_]=d;for(let m=0,y=a;m!==y;++m){let b=r[m],M=b[_],w=b[p];b[p]=M,w===void 0&&(w=new At(d,n[m],s[m])),b[_]=w}}else e[p]!==o&&ze("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let f=0,p=s;f!==p;++f){let _=n[f],g=_[u],m=_[h];_[h]=g,_[u]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,f=e[d],p=--a,_=e[p];u!==d&&(t[f.uuid]=u),e[u]=f,d!==p&&(t[_.uuid]=d),e[d]=_,e.pop();for(let g=0,m=s;g!==m;++g){let y=n[g],b=y[d],M=y[p];y[u]=b,y[d]=M,y.pop()}}else{let d=--a,f=e[d];u!==d&&(t[f.uuid]=u),e[u]=f,e.pop();for(let p=0,_=s;p!==_;++p){let g=n[p];g[u]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new At(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Lc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Fs,endingEnd:Fs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Rm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case vf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case xh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Cm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Em){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Fs:s.endingStart=Ra,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Fs:s.endingEnd=Ra),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},zM=new Float32Array(1),Td=class extends Gn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new Pc(At.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new to(new Float32Array(2),new Float32Array(2),1,zM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ys.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=xh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Lc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ys.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Ad=class extends La{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Er(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Ed=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},kM=0,Rd=class extends Gn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:kM++}),this.name="",this.usage=_h,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Cd=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Mx=new Ke,Id=class{constructor(e,t,n=0,s=1/0){this.ray=new ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mx),this}intersectObject(e,t=!0,n=[]){return tm(e,this,n,t),n.sort(Sx),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tm(e[s],this,n,t);return n.sort(Sx),n}};function Sx(i,e){return i.distance-e.distance}function tm(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)tm(r[a],e,t,!0)}}var Pd=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Ld=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Nd=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Dd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},bx=new Q,Nc=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bx.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bx).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wx=new I,zu=new I,Ma=new I,Sa=new I,Vp=new I,VM=new I,GM=new I,Ud=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){wx.subVectors(e,this.start),zu.subVectors(this.end,this.start);let n=zu.dot(zu);if(n===0)return 0;let r=zu.dot(wx)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=VM,n=GM){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Ma.subVectors(c,o),Sa.subVectors(h,l),Vp.subVectors(o,l);let u=Ma.dot(Ma),d=Sa.dot(Sa),f=Sa.dot(Vp);if(u<=s&&d<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=Ze(a,0,1);else{let p=Ma.dot(Vp);if(d<=s)a=0,r=Ze(-p/u,0,1);else{let _=Ma.dot(Sa),g=u*d-_*_;g!==0?r=Ze((_*f-p*d)/g,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=Ze(-p/u,0,1)):a>1&&(a=1,r=Ze((_-p)/u,0,1))}}return t.copy(o).addScaledVector(Ma,r),n.copy(l).addScaledVector(Sa,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Tx=new I,Fd=class extends Rt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new tt,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Pe(s,3));let r=new pn({fog:!1,toneMapped:!1});this.cone=new Zn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Tx.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Tx),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Us=new I,ku=new Ke,Gp=new Ke,Od=class extends Zn{constructor(e){let t=k_(e),n=new tt,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Pe(s,3)),n.setAttribute("color",new Pe(r,3));let a=new pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new xe(255),l=new xe(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Gp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(ku.multiplyMatrices(Gp,o.matrixWorld),Us.setFromMatrixPosition(ku),s.setXYZ(a,Us.x,Us.y,Us.z),ku.multiplyMatrices(Gp,o.parent.matrixWorld),Us.setFromMatrixPosition(ku),s.setXYZ(a+1,Us.x,Us.y,Us.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function k_(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...k_(i.children[t]));return e}var Bd=class extends Bt{constructor(e,t,n){let s=new Ja(t,4,2),r=new li({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},HM=new I,Ax=new xe,Ex=new xe,zd=class extends Rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Za(t);s.rotateY(Math.PI*.5),this.material=new li({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Nt(a,3)),this.add(new Bt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Ax.copy(this.light.color),Ex.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?Ax:Ex;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(HM.setFromMatrixPosition(this.light.matrixWorld).negate())}},kd=class extends Zn{constructor(e=10,t=10,n=4473924,s=8947848){n=new xe(n),s=new xe(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let _=d===r?n:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new tt;h.setAttribute("position",new Pe(l,3)),h.setAttribute("color",new Pe(c,3));let u=new pn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Vd=class extends Zn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new xe(r),a=new xe(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),f=Math.sin(d)*e,p=Math.cos(d)*e;o.push(0,0,0),o.push(f,0,p);let _=u&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){let d=u&1?r:a,f=e-e/n*u;for(let p=0;p<s;p++){let _=p/s*(Math.PI*2),g=Math.sin(_)*f,m=Math.cos(_)*f;o.push(g,0,m),l.push(d.r,d.g,d.b),_=(p+1)/s*(Math.PI*2),g=Math.sin(_)*f,m=Math.cos(_)*f,o.push(g,0,m),l.push(d.r,d.g,d.b)}}let c=new tt;c.setAttribute("position",new Pe(o,3)),c.setAttribute("color",new Pe(l,3));let h=new pn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Rx=new I,Vu=new I,Cx=new I,Gd=class extends Rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new tt;s.setAttribute("position",new Pe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new pn({fog:!1,toneMapped:!1});this.lightPlane=new Ei(s,r),this.add(this.lightPlane),s=new tt,s.setAttribute("position",new Pe([0,0,0,0,0,1],3)),this.targetLine=new Ei(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Rx.setFromMatrixPosition(this.light.matrixWorld),Vu.setFromMatrixPosition(this.light.target.matrixWorld),Cx.subVectors(Vu,Rx),this.lightPlane.lookAt(Vu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Vu),this.targetLine.scale.z=Cx.length()}},Gu=new I,qt=new Br,Hd=class extends Zn{constructor(e){let t=new tt,n=new pn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,_){l(p),l(_)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new Pe(s,3)),t.setAttribute("color",new Pe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new xe(16755200),h=new xe(16711680),u=new xe(43775),d=new xe(16777215),f=new xe(3355443);this.setColors(c,h,u,d,f)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(qt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Vn)r=-1,a=1;else if(this.camera.coordinateSystem===ks)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Jt("c",t,e,qt,0,0,r),Jt("t",t,e,qt,0,0,a),Jt("n1",t,e,qt,-n,-s,r),Jt("n2",t,e,qt,n,-s,r),Jt("n3",t,e,qt,-n,s,r),Jt("n4",t,e,qt,n,s,r),Jt("f1",t,e,qt,-n,-s,a),Jt("f2",t,e,qt,n,-s,a),Jt("f3",t,e,qt,-n,s,a),Jt("f4",t,e,qt,n,s,a),Jt("u1",t,e,qt,n*.7,s*1.1,r),Jt("u2",t,e,qt,-n*.7,s*1.1,r),Jt("u3",t,e,qt,0,s*2,r),Jt("cf1",t,e,qt,-n,0,a),Jt("cf2",t,e,qt,n,0,a),Jt("cf3",t,e,qt,0,-s,a),Jt("cf4",t,e,qt,0,s,a),Jt("cn1",t,e,qt,-n,0,r),Jt("cn2",t,e,qt,n,0,r),Jt("cn3",t,e,qt,0,-s,r),Jt("cn4",t,e,qt,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Jt(i,e,t,n,s,r,a){Gu.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Gu.x,Gu.y,Gu.z)}}var Hu=new ln,Wd=class extends Zn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new tt;r.setIndex(new Nt(n,1)),r.setAttribute("position",new Nt(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Hu.setFromObject(this.object),Hu.isEmpty())return;let e=Hu.min,t=Hu.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xd=class extends Zn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new tt;r.setIndex(new Nt(n,1)),r.setAttribute("position",new Pe(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},qd=class extends Ei{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new tt;a.setAttribute("position",new Pe(r,3)),a.computeBoundingSphere(),super(a,new pn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new tt;l.setAttribute("position",new Pe(o,3)),l.computeBoundingSphere(),this.add(new Bt(l,new li({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Ix=new I,Wu,Hp,$d=class extends Rt{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Wu===void 0&&(Wu=new tt,Wu.setAttribute("position",new Pe([0,0,0,0,1,0],3)),Hp=new Ga(.5,1,5,1),Hp.translate(0,-.5,0)),this.position.copy(t),this.line=new Ei(Wu,new pn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Bt(Hp,new li({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ix.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ix,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Yd=class extends Zn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new tt;s.setAttribute("position",new Pe(t,3)),s.setAttribute("color",new Pe(n,3));let r=new pn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new xe,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Zd=class{constructor(){this.type="ShapePath",this.color=new xe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],_=c[f];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Q);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let _=l[p],g=l[(p+1)%f];if(_.y>u!=g.y>u){let m=_.x+(u-_.y)*(g.x-_.x)/(g.y-_.y);d.push(m)}}return d.length>1&&(d.sort((p,_)=>p-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(be('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ai.area(c);if(h===0)continue;let u=new Nc;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new $s;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Jd=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},us=WM();function WM(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function XM(i){Math.abs(i)>65504&&be("DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),us.floatView[0]=i;let e=us.uint32View[0],t=e>>23&511;return us.baseTable[t]+((e&8388607)>>us.shiftTable[t])}function qM(i){let e=i>>10;return us.uint32View[0]=us.mantissaTable[us.offsetTable[e]+(i&1023)]+us.exponentTable[e],us.floatView[0]}var Kd=class{static toHalfFloat(e){return XM(e)}static fromHalfFloat(e){return qM(e)}};function $M(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function YM(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function ZM(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Tf(i,e,t,n){let s=JM(n);switch(t){case xf:return i*e;case qr:return i*e/s.components*s.byteLength;case uo:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case _f:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:case xo:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uh:case dh:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function JM(i){switch(i){case On:case ff:return{byteLength:1,components:1};case Xr:case pf:case cn:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case Kn:case Fc:case vn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Qd=class{static contain(e,t){return $M(e,t)}static cover(e,t){return YM(e,t)}static fill(e){return ZM(e)}static getByteLength(e,t,n,s){return Tf(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lv(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function KM(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var QM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jM=`#ifdef USE_ALPHAHASH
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
#endif`,eS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sS=`#ifdef USE_AOMAP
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
#endif`,rS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aS=`#ifdef USE_BATCHING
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
#endif`,oS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uS=`#ifdef USE_IRIDESCENCE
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
#endif`,dS=`#ifdef USE_BUMPMAP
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
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,MS=`#define PI 3.141592653589793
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
} // validated`,SS=`vec3 transformedNormal = objectNormal;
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
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ES="gl_FragColor = linearToOutputTexel( gl_FragColor );",RS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CS=`#ifdef USE_ENVMAP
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
#endif`,IS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,US=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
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
}`,zS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HS=`#ifdef USE_ANISOTROPY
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
#endif`,WS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YS=`PhysicalMaterial material;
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
#endif`,ZS=`uniform sampler2D dfgLUT;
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
}`,JS=`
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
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
#endif`,QS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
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
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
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
#endif`,pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yb=`#ifdef USE_NORMALMAP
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
#endif`,Mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fb=`float getShadowMask() {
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
}`,Ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,zb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,Vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ew=`uniform float backgroundBlurriness;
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
}`,tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iw=`#include <common>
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
}`,sw=`#if DEPTH_PACKING == 3200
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
}`,rw=`#define DISTANCE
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
}`,aw=`#define DISTANCE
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
}`,ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cw=`uniform float scale;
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
}`,hw=`uniform vec3 diffuse;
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
}`,uw=`#include <common>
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
}`,dw=`uniform vec3 diffuse;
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
}`,fw=`#define LAMBERT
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
}`,pw=`#define LAMBERT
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
}`,mw=`#define MATCAP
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
}`,gw=`#define MATCAP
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
}`,xw=`#define NORMAL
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
}`,_w=`#define NORMAL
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
}`,vw=`#define PHONG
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
}`,yw=`#define PHONG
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
}`,Mw=`#define STANDARD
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
}`,Sw=`#define STANDARD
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
}`,bw=`#define TOON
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
}`,ww=`#define TOON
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
}`,Tw=`uniform float size;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,Ew=`#include <common>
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
}`,Rw=`uniform vec3 color;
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
}`,Cw=`uniform float rotation;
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
}`,Iw=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:QM,alphahash_pars_fragment:jM,alphamap_fragment:eS,alphamap_pars_fragment:tS,alphatest_fragment:nS,alphatest_pars_fragment:iS,aomap_fragment:sS,aomap_pars_fragment:rS,batching_pars_vertex:aS,batching_vertex:oS,begin_vertex:lS,beginnormal_vertex:cS,bsdfs:hS,iridescence_fragment:uS,bumpmap_pars_fragment:dS,clipping_planes_fragment:fS,clipping_planes_pars_fragment:pS,clipping_planes_pars_vertex:mS,clipping_planes_vertex:gS,color_fragment:xS,color_pars_fragment:_S,color_pars_vertex:vS,color_vertex:yS,common:MS,defaultnormal_vertex:SS,displacementmap_pars_vertex:bS,displacementmap_vertex:wS,emissivemap_fragment:TS,emissivemap_pars_fragment:AS,colorspace_fragment:ES,colorspace_pars_fragment:RS,envmap_fragment:CS,envmap_common_pars_fragment:IS,envmap_pars_fragment:PS,envmap_pars_vertex:LS,envmap_physical_pars_fragment:HS,envmap_vertex:NS,fog_vertex:DS,fog_pars_vertex:US,fog_fragment:FS,fog_pars_fragment:OS,gradientmap_pars_fragment:BS,lightmap_pars_fragment:zS,lights_lambert_fragment:kS,lights_lambert_pars_fragment:VS,lights_pars_begin:GS,lights_toon_fragment:WS,lights_toon_pars_fragment:XS,lights_phong_fragment:qS,lights_phong_pars_fragment:$S,lights_physical_fragment:YS,lights_physical_pars_fragment:ZS,lights_fragment_begin:JS,lights_fragment_maps:KS,lights_fragment_end:QS,lightprobes_pars_fragment:jS,logdepthbuf_fragment:eb,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:nb,logdepthbuf_vertex:ib,map_fragment:sb,map_pars_fragment:rb,map_particle_fragment:ab,map_particle_pars_fragment:ob,metalnessmap_fragment:lb,metalnessmap_pars_fragment:cb,morphinstance_vertex:hb,morphcolor_vertex:ub,morphnormal_vertex:db,morphtarget_pars_vertex:fb,morphtarget_vertex:pb,normal_fragment_begin:mb,normal_fragment_maps:gb,normal_pars_fragment:xb,normal_pars_vertex:_b,normal_vertex:vb,normalmap_pars_fragment:yb,clearcoat_normal_fragment_begin:Mb,clearcoat_normal_fragment_maps:Sb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:wb,opaque_fragment:Tb,packing:Ab,premultiplied_alpha_fragment:Eb,project_vertex:Rb,dithering_fragment:Cb,dithering_pars_fragment:Ib,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Nb,shadowmap_pars_vertex:Db,shadowmap_vertex:Ub,shadowmask_pars_fragment:Fb,skinbase_vertex:Ob,skinning_pars_vertex:Bb,skinning_vertex:zb,skinnormal_vertex:kb,specularmap_fragment:Vb,specularmap_pars_fragment:Gb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Wb,transmission_fragment:Xb,transmission_pars_fragment:qb,uv_pars_fragment:$b,uv_pars_vertex:Yb,uv_vertex:Zb,worldpos_vertex:Jb,background_vert:Kb,background_frag:Qb,backgroundCube_vert:jb,backgroundCube_frag:ew,cube_vert:tw,cube_frag:nw,depth_vert:iw,depth_frag:sw,distance_vert:rw,distance_frag:aw,equirect_vert:ow,equirect_frag:lw,linedashed_vert:cw,linedashed_frag:hw,meshbasic_vert:uw,meshbasic_frag:dw,meshlambert_vert:fw,meshlambert_frag:pw,meshmatcap_vert:mw,meshmatcap_frag:gw,meshnormal_vert:xw,meshnormal_frag:_w,meshphong_vert:vw,meshphong_frag:yw,meshphysical_vert:Mw,meshphysical_frag:Sw,meshtoon_vert:bw,meshtoon_frag:ww,points_vert:Tw,points_frag:Aw,shadow_vert:Ew,shadow_frag:Rw,sprite_vert:Cw,sprite_frag:Iw},Mo=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Js});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Ot),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Rf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Bt(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=G_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cf(i,e,t){return new Mo(i,{minFilter:di,generateMipmaps:e,type:cn,colorSpace:zs,depthBuffer:t})}function So(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Rn,blending:Js,depthTest:!1,depthWrite:!1})}function V_(i){return So(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G_(i){return So(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pw=256,H_=256,Lw=512,Zm=class{constructor(e){this._cubeMapGenerator=new Rf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yh(6/r),16),Pw),o=Math.min(2*a,H_),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cf(a,!1,!1),n.texture.minFilter=Ot);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Nw());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===Ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yh(s),H_),Lw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Nw(){return So("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Li={basic:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Cn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Cn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new xe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Cn([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Cn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Cn([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Cn([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Cn([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Cn([Re.lights,Re.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Li.physical={uniforms:Cn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Af={r:0,b:0,g:0},Dw=new Ke,cv=new et;cv.set(-1,0,0,0,1,0,0,0,1);function Uw(i,e,t,n,s,r){let a=new xe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let x=v.mapping;(x===ui||x===Ki||x===Hr||x===Wr)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=e.get(v)}return v}function g(w){let v=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==S){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Zm(i)),x.renderTarget=p.fromTexture(v,S,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let v=!1,x=_(w);x===null?b(a,o):x&&x.isColor&&(b(x,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,v){let x=_(v);x&&x.isCubeTexture?(c===void 0&&(c=new Bt(new Xs(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:$r(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cv),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Tt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new Yi(2,2),new Kt({name:"BackgroundMaterial",uniforms:$r(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,v){w.getRGB(Af,Hm(i)),t.buffers.color.setClear(Af.r,Af.g,Af.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:m,addToRenderList:y,dispose:M}}function Fw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,N,D,z,L){let V=!1,F=u(P,z,D,N);r!==F&&(r=F,c(r.object)),V=f(P,z,D,L),V&&p(P,z,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(P,N,D,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,D,z){let L=z.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let F=P.isInstancedMesh===!0?P.id:0,O=V[F];O===void 0&&(O={},V[F]=O);let G=O[D.id];G===void 0&&(G={},O[D.id]=G);let q=G[L];return q===void 0&&(q=d(l()),G[L]=q),q}function d(P){let N=[],D=[],z=[];for(let L=0;L<t;L++)N[L]=0,D[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,N,D,z){let L=r.attributes,V=N.attributes,F=0,O=D.getAttributes();for(let G in O)if(O[G].location>=0){let ee=L[G],he=V[G];if(he===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function p(P,N,D,z){let L={},V=N.attributes,F=0,O=D.getAttributes();for(let G in O)if(O[G].location>=0){let ee=V[G];ee===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),L[G]=he,F++}r.attributes=L,r.attributesNum=F,r.index=z}function _(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){let D=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;D[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),L[P]!==N&&(i.vertexAttribDivisor(P,N),L[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,z=N.length;D<z;D++)N[D]!==P[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function b(P,N,D,z,L,V,F){F===!0?i.vertexAttribIPointer(P,N,D,L,V):i.vertexAttribPointer(P,N,D,z,L,V)}function M(P,N,D,z){_();let L=z.attributes,V=D.getAttributes(),F=N.defaultAttributeValues;for(let O in V){let G=V[O];if(G.location>=0){let q=L[O];if(q===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let ee=q.normalized,he=q.itemSize,Le=e.get(q);if(Le===void 0)continue;let $=Le.buffer,le=Le.type,Te=Le.bytesPerElement,Be=le===i.INT||le===i.UNSIGNED_INT||q.gpuType===Fc;if(q.isInterleavedBufferAttribute){let oe=q.data,Ge=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Pt=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let $e=0;$e<G.locationSize;$e++)m(G.location+$e,oe.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let $e=0;$e<G.locationSize;$e++)g(G.location+$e);i.bindBuffer(i.ARRAY_BUFFER,$);for(let $e=0;$e<G.locationSize;$e++)b(G.location+$e,he/G.locationSize,le,ee,Ge*Te,(Pt+he/G.locationSize*$e)*Te,Be)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe,q.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<G.locationSize;oe++)g(G.location+oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let oe=0;oe<G.locationSize;oe++)b(G.location+oe,he/G.locationSize,le,ee,he*Te,he/G.locationSize*oe*Te,Be)}}else if(F!==void 0){let ee=F[O];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}y()}function w(){R();for(let P in n){let N=n[P];for(let D in N){let z=N[D];for(let L in z){let V=z[L];for(let F in V)h(V[F].object),delete V[F];delete z[L]}}delete n[P]}}function v(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let z=N[D];for(let L in z){let V=z[L];for(let F in V)h(V[F].object),delete V[F];delete z[L]}}delete n[P.id]}function x(P){for(let N in n){let D=n[N];for(let z in D){let L=D[z];if(L[P.id]===void 0)continue;let V=L[P.id];for(let F in V)h(V[F].object),delete V[F];delete L[P.id]}}}function S(P){for(let N in n){let D=n[N],z=P.isInstancedMesh===!0?P.id:0,L=D[z];if(L!==void 0){for(let V in L){let F=L[V];for(let O in F)h(F[O].object),delete F[O];delete L[V]}delete D[z],Object.keys(D).length===0&&delete n[N]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Ow(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==vn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:v}}function zw(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,b=y*4,M=m.clippingState||null;l.value=M,M=h(p,d,b,f);for(let w=0;w!==b;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=f;b!==_;++b,M+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var W_=256,kw=3,Vw=20,hv=256,uv=16,Gw=3,Hw=new I,Ww=new xe,bh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ww));let g=new kr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(W_,yh(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ki?this._setSize(e.image.length===0?W_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cf(e,!1,!1),n=Math.log2(e)-kw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xw(),this._integrationMaterial=qw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uv);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$w());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Xw(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hv}u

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
	`)}function qw(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uv}},`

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
	`)}function $w(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vw}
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
	`)}function Yw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Hr||f===Wr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Mo(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Hr||f===Wr,_=f===ui||f===Ki;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new bh(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new bh(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Hr?d.mapping=ui:f===Wr&&(d.mapping=Ki),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Jw(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,b=g.count>=65535?Da:Na,M=new b(Math.ceil(y/3)*6,1),w=M.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,R=0;S<y;S+=3){let E=x[S+0],P=x[S+1],N=x[S+2];w[R++]=E,w[R++]=P,w[R++]=P,w[R++]=N,w[R++]=N,w[R++]=E}}else{m=g.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,E=x+1,P=x+2;w[S++]=R,w[S++]=E,w[S++]=E,w[S++]=P,w[S++]=P,w[S++]=R}}M.version=m;let v=r.get(p);v&&e.remove(v),r.set(p,M)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Kw(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jw(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*w*4*u),x=new Ar(v,M,w,u);x.type=vn,x.needsUpdate=!0;let S=b*4;for(let E=0;E<u;E++){let P=g[E],N=m[E],D=y[E],z=M*w*4*E;for(let L=0;L<P.count;L++){let V=L*S;f===!0&&(s.fromBufferAttribute(P,L),v[z+V+0]=s.x,v[z+V+1]=s.y,v[z+V+2]=s.z,v[z+V+3]=0),p===!0&&(s.fromBufferAttribute(N,L),v[z+V+4]=s.x,v[z+V+5]=s.y,v[z+V+6]=s.z,v[z+V+7]=0),_===!0&&(s.fromBufferAttribute(D,L),v[z+V+8]=s.x,v[z+V+9]=s.y,v[z+V+10]=s.z,v[z+V+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Q(M,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function eT(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var tT={[rf]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function nT(i,e,t,n,s,r){let a=new Ht(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tt;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),f=new Ci(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,b=[],M=!1,w=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(v,x)}},this.setEffects=function(v){b=v,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new Ht(x,S,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(x,S,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new $i(x,S),r===!0&&(c.format=Pi,c.type=js)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<b.length;E++){let P=b[E];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(v,x){if(g||v.toneMapping===Ii&&b.length===0)return!1;if(y=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let R=a,E=o;for(let P=0;P<b.length;P++){let N=b[P];N.enabled!==!1&&(N.render(v,E,R,S),N.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==v.outputColorSpace||_!==v.toneMapping){p=v.outputColorSpace,_=v.toneMapping,u.defines={},ut.getTransfer(p)===Tt&&(u.defines.SRGB_TRANSFER="");let P=tT[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(y),v.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dv=new Yt,fv=new $i(1,1),pv=new za(1),mv=new Ar,gv=new Er,xv=new Ws,X_=[],q_=[],$_=new Float32Array(16),Y_=new Float32Array(9),Z_=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=X_[s];if(r===void 0&&(r=new Float32Array(s),X_[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function If(i,e){let t=q_[e];t===void 0&&(t=new Int32Array(e),q_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function rT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function aT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function oT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Z_.set(n),i.uniformMatrix2fv(this.addr,!1,Z_),un(t,n)}}function lT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Y_.set(n),i.uniformMatrix3fv(this.addr,!1,Y_),un(t,n)}}function cT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;$_.set(n),i.uniformMatrix4fv(this.addr,!1,$_),un(t,n)}}function hT(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function dT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function fT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function pT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function gT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function xT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Pf(i){return i.version===0&&(i.compareFunction=Sf,i.needsUpdate=!0),i}function _T(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pf(fv):r=dv,t.setTexture2D(e||r,s)}function vT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gv,s)}function yT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pf(pv):r=xv,t.setTextureCube(e||r,s)}function MT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mv,s)}function ST(i){switch(i){case 5126:return iT;case 35664:return sT;case 35665:return rT;case 35666:return aT;case 35674:return oT;case 35675:return lT;case 35676:return cT;case 5124:case 35670:return hT;case 35667:case 35671:return uT;case 35668:case 35672:return dT;case 35669:case 35673:return fT;case 5125:return pT;case 36294:return mT;case 36295:return gT;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return _T;case 35679:case 36299:case 36307:return vT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return MT}}function bT(i,e){i.uniform1fv(this.addr,e)}function wT(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function TT(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function AT(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function ET(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RT(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function CT(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function IT(i,e){i.uniform1iv(this.addr,e)}function PT(i,e){i.uniform2iv(this.addr,e)}function LT(i,e){i.uniform3iv(this.addr,e)}function NT(i,e){i.uniform4iv(this.addr,e)}function DT(i,e){i.uniform1uiv(this.addr,e)}function UT(i,e){i.uniform2uiv(this.addr,e)}function FT(i,e){i.uniform3uiv(this.addr,e)}function OT(i,e){i.uniform4uiv(this.addr,e)}function BT(i,e,t){let n=this.cache,s=e.length,r=If(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Pf(fv):a=dv;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zT(i,e,t){let n=this.cache,s=e.length,r=If(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gv,r[a])}function kT(i,e,t){let n=this.cache,s=e.length,r=If(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Pf(pv):a=xv;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function VT(i,e,t){let n=this.cache,s=e.length,r=If(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mv,r[a])}function GT(i){switch(i){case 5126:return bT;case 35664:return wT;case 35665:return TT;case 35666:return AT;case 35674:return ET;case 35675:return RT;case 35676:return CT;case 5124:case 35670:return IT;case 35667:case 35671:return PT;case 35668:case 35672:return LT;case 35669:case 35673:return NT;case 5125:return DT;case 36294:return UT;case 36295:return FT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return VT}}var Jm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ST(t.type)}},Km=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GT(t.type)}},Qm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$m=/(\w+)(\])?(\[|\.)?/g;function J_(i,e){i.seq.push(e),i.map[e.id]=e}function HT(i,e,t){let n=i.name,s=n.length;for($m.lastIndex=0;;){let r=$m.exec(n),a=$m.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){J_(t,c===void 0?new Jm(o,i,e):new Km(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Qm(o),J_(t,u)),t=u}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);HT(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function K_(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var WT=37297,XT=0;function qT(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Q_=new et;function $T(i){ut._getMatrix(Q_,ut.workingColorSpace,i);let e=`mat3( ${Q_.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ca:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j_(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qT(i.getShaderSource(e),o)}else return r}function YT(i,e){let t=$T(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ZT={[rf]:"Linear",[af]:"Reinhard",[of]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[cf]:"Custom"};function JT(i,e){let t=ZT[e];return t===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ef=new I;function KT(){ut.getLuminanceCoefficients(Ef);let i=Ef.x.toFixed(4),e=Ef.y.toFixed(4),t=Ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sh).join(`
`)}function jT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sh(i){return i!==""}function ev(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jm(i){return i.replace(t2,n2)}function n2(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jm(t)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nv(i){return i.replace(i2,s2)}function s2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var r2={[lo]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function a2(i){return r2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o2={[Ki]:"ENVMAP_MODE_REFRACTION"};function l2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c2={[co]:"ENVMAP_BLENDING_MULTIPLY",[wm]:"ENVMAP_BLENDING_MIX",[Tm]:"ENVMAP_BLENDING_ADD"};function h2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c2[i.combine]||"ENVMAP_BLENDING_NONE"}function u2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=a2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l2(t),u=h2(t),d=QT(t),f=jT(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sh).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sh).join(`
`),g.length>0&&(g+=`
`)):(_=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sh).join(`
`),g=[iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?JT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,YT("linearToOutputTexel",t.outputColorSpace),KT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sh).join(`
`)),a=jm(a),a=ev(a,t),a=tv(a,t),o=jm(o),o=ev(o,t),o=tv(o,t),a=nv(a),o=nv(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,b=m+g+o,M=K_(s,s.VERTEX_SHADER,y),w=K_(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",z=P.trim(),L=N.trim(),V=D.trim(),F=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let G=j_(s,M,"vertex"),q=j_(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+G+`
`+q)}else z!==""?be("WebGLProgram: Program Info Log:",z):(L===""||V==="")&&(O=!1);O&&(E.diagnostics={runnable:F,programLog:z,vertexShader:{log:L,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(M),s.deleteShader(w),x=new yo(s,p),S=e2(s,p)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,WT)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var d2=0,e0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t0(e),t.set(e,n)),n}},t0=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function f2(i){return i===_s||i===xo||i===_o}function p2(i,e,t,n,s,r){let a=new Rr,o=new e0,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,E,P,N){let D=E.fog,z=P.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||L,V),O=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&be("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=q!==void 0?q.length:0,he=0;z.morphAttributes.position!==void 0&&(he=1),z.morphAttributes.normal!==void 0&&(he=2),z.morphAttributes.color!==void 0&&(he=3);let Le,$,le,Te;if(O){let Ee=Li[O];Le=Ee.vertexShader,$=Ee.fragmentShader}else{Le=x.vertexShader,$=x.fragmentShader;let Ee=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,Ee,at),le=Ee.id,Te=at.id}let Be=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Pt=P.isBatchedMesh===!0,$e=!!x.map,ot=!!x.matcap,_t=!!F,te=_t&&F.isPMREMTexture===!0,me=!!x.aoMap,de=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,nt=!!x.displacementMap,He=!!x.emissiveMap,lt=!!x.metalnessMap,dt=!!x.roughnessMap,yt=x.anisotropy>0,k=x.clearcoat>0,tn=x.diffuseRoughness>0,ct=x.dispersion>0,Dt=x.retroreflectivity>0,fe=x.iridescence>0,Wt=x.sheen>0,Ye=x.transmission>0,je=yt&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,H=k&&!!x.clearcoatRoughnessMap,se=tn&&!!x.diffuseRoughnessMap,j=fe&&!!x.iridescenceMap,pe=fe&&!!x.iridescenceThicknessMap,_e=Wt&&!!x.sheenColorMap,J=Wt&&!!x.sheenRoughnessMap,K=!!x.specularMap,ge=!!x.specularColorMap,Ue=!!x.specularIntensityMap,U=Ye&&!!x.transmissionMap,Z=Ye&&!!x.thicknessMap,re=!!x.gradientMap,ue=!!x.alphaMap,Se=x.alphaTest>0,Ae=!!x.alphaHash,Je=!!x.extensions,ae=Ii;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ae=i.toneMapping);let st=te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ve={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:$,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Pt,batchingColor:Pt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:ot,envMap:_t,envMapMode:_t&&F.mapping,envMapPMREM:te,envMapMaxLod:te?st.length-1:null,envMapSize:te?st[0].width:null,aoMap:me,lightMap:de,bumpMap:Ne,normalMap:Me,displacementMap:nt,emissiveMap:He,normalMapObjectSpace:Me&&x.normalMapType===Pm,normalMapTangentSpace:Me&&x.normalMapType===Qi,packedNormalMap:Me&&x.normalMapType===Qi&&f2(x.normalMap.format),metalnessMap:lt,roughnessMap:dt,anisotropy:yt,anisotropyMap:je,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:se,dispersion:ct,retroreflection:Dt,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:pe,sheen:Wt,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:K,specularColorMap:ge,specularIntensityMap:Ue,transmission:Ye,transmissionMap:U,thicknessMap:Z,gradientMap:re,opaque:x.transparent===!1&&x.blending===Gr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Se,alphaHash:Ae,combine:x.combine,mapUv:$e&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:de&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:Me&&f(x.normalMap.channel),displacementMapUv:nt&&f(x.displacementMap.channel),emissiveMapUv:He&&f(x.emissiveMap.channel),metalnessMapUv:lt&&f(x.metalnessMap.channel),roughnessMapUv:dt&&f(x.roughnessMap.channel),anisotropyMapUv:je&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:Ue&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||yt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&($e||ue),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],R;if(S){let E=Li[S];R=vo.clone(E.uniforms)}else R=x.uniforms;return R}function b(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new u2(i,S,x,s),c.push(R),h.set(S,R)),R}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:v}}function m2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,f,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let b=o(d,f,p,_,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,f,p,_,g,m){let y=o(d,f,p,_,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||g2),n.length>1&&n.sort(f||sv),s.length>1&&s.sort(f||sv)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function x2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rv,i.set(n,[a])):s>=r.length?(a=new rv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new xe};break;case"SpotLight":t={position:new I,direction:new I,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function v2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y2=0;function M2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S2(i){let e=new _2,t=v2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,y=0,b=0,M=0,w=0,v=0,x=0,S=0,R=0;c.sort(M2);for(let P=0,N=c.length;P<N;P++){let D=c[P],z=D.color,L=D.intensity,V=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_s?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*L,u+=z.g*L,d+=z.b*L;else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=F;let ee=G.getViewportCount();for(let he=0;he<ee;he++)n.sunShadowMatrix[_+he]=G.getMatrix(he),n.sunShadowCascade[_+he]=G._cascadeData[he];_+=ee,p++}n.sun[f]=O,f++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=O,g++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(z).multiplyScalar(L),O.distance=V,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[y]=O;let G=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,G.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=G.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=F,x++}y++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(z).multiplyScalar(L),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=O,b++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=O,m++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(L),O.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[M]=O,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==v||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=S,n.version=y2++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function av(i){let e=new S2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new av(i),e.set(s,[o])):r>=a.length?(o=new av(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`,A2=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],E2=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ov=new Ke,Mh=new I,Ym=new I;function R2(i,e,t){let n=new qi,s=new Q,r=new Q,a=new mt,o=new ja,l=new eo,c={},h=t.maxTextureSize,u={[xs]:Rn,[Rn]:xs,[Jn]:Jn},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:w2,fragmentShader:T2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let m=this.type;this.render=function(v,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===rm&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(L=>L.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,L=v.length;z<L;z++){let V=v[z],F=V.shadow;if(F===void 0){be("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vr){if(V.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ht(s.x,s.y,{format:_s,type:cn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new $i(s.x,s.y,vn),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Ai,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et}else V.isPointLight?(F.map=new Mo(s.x),F.map.depthTexture=new za(s.x,Kn)):(F.map=new Ht(s.x,s.y),F.map.depthTexture=new $i(s.x,s.y,Kn)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Ai,this.type===lo?(F.map.depthTexture.compareFunction=G?Mf:yf,F.map.depthTexture.minFilter=Ot,F.map.depthTexture.magFilter=Ot):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,S);let ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let he=0;he<q;he++){let Le=F.getCamera(he);if(V.isPointLight){let $=F.camera,le=F.matrix,Te=V.distance||$.far;Te!==$.far&&($.far=Te,$.updateProjectionMatrix()),Mh.setFromMatrixPosition(V.matrixWorld),$.position.copy(Mh),Ym.copy($.position),Ym.add(A2[he]),$.up.copy(E2[he]),$.lookAt(Ym),$.updateMatrixWorld(),le.makeTranslation(-Mh.x,-Mh.y,-Mh.z),ov.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ov,$.coordinateSystem,$.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,he),i.clear();else{he===0&&(i.setRenderTarget(F.map),i.clear());let $=F.getViewport(he);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=F.getFrustum(he),M(x,S,Le,V,ee,this.type)}F.isPointLightShadow!==!0&&this.type===Vr&&y(F,S),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,P)};function y(v,x){let S=e.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ht(s.x,s.y,{format:_s,type:cn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function b(v,x,S,R){let E=null,P=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,D=x.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let L=z[D];L===void 0&&(L=E.clone(),z[D]=L,x.addEventListener("dispose",w)),E=L}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Vr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=S}return E}function M(v,x,S,R,E,P){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===Vr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let z=e.update(v),L=v.material;if(Array.isArray(L)){let V=z.groups;for(let F=0,O=V.length;F<O;F++){let G=V[F],q=L[G.materialIndex];if(q&&q.visible){let ee=b(v,q,R,P);v.onBeforeShadow(i,v,x,S,z,ee,G),i.renderBufferDirect(S,null,z,ee,v,G),v.onAfterShadow(i,v,x,S,z,ee,G)}}}else if(L.visible){let V=b(v,L,R,P);v.onBeforeShadow(i,v,x,S,z,V,null),i.renderBufferDirect(S,null,z,V,v,null),v.onAfterShadow(i,v,x,S,z,V,null)}}let D=v.children;for(let z=0,L=D.length;z<L;z++)M(D[z],x,S,R,E,P)}function w(v){v.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],E=v.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function C2(i,e){function t(){let U=!1,Z=new mt,re=null,ue=new mt(0,0,0,0);return{setMask:function(Se){re!==Se&&!U&&(i.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){U=Se},setClear:function(Se,Ae,Je,ae,st){st===!0&&(Se*=ae,Ae*=ae,Je*=ae),Z.set(Se,Ae,Je,ae),ue.equals(Z)===!1&&(i.clearColor(Se,Ae,Je,ae),ue.copy(Z))},reset:function(){U=!1,re=null,ue.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,re=null,ue=null,Se=null;return{setReversed:function(Ae){if(Z!==Ae){let Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Z=Ae;let ae=Se;Se=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(Ae){Ae?oe(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Ae){re!==Ae&&!U&&(i.depthMask(Ae),re=Ae)},setFunc:function(Ae){if(Z&&(Ae=C_[Ae]),ue!==Ae){switch(Ae){case _l:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ae}},setLocked:function(Ae){U=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,Z&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){U=!1,re=null,ue=null,Se=null,Z=!1}}}function s(){let U=!1,Z=null,re=null,ue=null,Se=null,Ae=null,Je=null,ae=null,st=null;return{setTest:function(Ve){U||(Ve?oe(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Ve){Z!==Ve&&!U&&(i.stencilMask(Ve),Z=Ve)},setFunc:function(Ve,Ee,at){(re!==Ve||ue!==Ee||Se!==at)&&(i.stencilFunc(Ve,Ee,at),re=Ve,ue=Ee,Se=at)},setOp:function(Ve,Ee,at){(Ae!==Ve||Je!==Ee||ae!==at)&&(i.stencilOp(Ve,Ee,at),Ae=Ve,Je=Ee,ae=at)},setLocked:function(Ve){U=Ve},setClear:function(Ve){st!==Ve&&(i.clearStencil(Ve),st=Ve)},reset:function(){U=!1,Z=null,re=null,ue=null,Se=null,Ae=null,Je=null,ae=null,st=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,b=null,M=null,w=null,v=null,x=null,S=new xe(0,0,0),R=0,E=!1,P=null,N=null,D=null,z=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=O>=2);let q=null,ee={},he=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),$=new mt().fromArray(he),le=new mt().fromArray(Le);function Te(U,Z,re,ue){let Se=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(U,Ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<re;Je++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Z+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ae}let Be={};Be[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(wr),Me(!1),nt(jd),oe(i.CULL_FACE),de(Js);function oe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ge(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Pt(U,Z){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[U]===Z?!1:(i.bindFramebuffer(U,Z),d[U]=Z,!0)}function $e(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function ot(U,Z){let re=p,ue=!1;if(U){re=f.get(Z),re===void 0&&(re=[],f.set(Z,re));let Se=U.textures;if(re.length!==Se.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Je=Se.length;Ae<Je;Ae++)re[Ae]=i.COLOR_ATTACHMENT0+Ae;re.length=Se.length,ue=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ue=!0);ue&&i.drawBuffers(re)}function _t(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let te={[Qs]:i.FUNC_ADD,[om]:i.FUNC_SUBTRACT,[lm]:i.FUNC_REVERSE_SUBTRACT};te[cm]=i.MIN,te[hm]=i.MAX;let me={[um]:i.ZERO,[dm]:i.ONE,[fm]:i.SRC_COLOR,[nf]:i.SRC_ALPHA,[vm]:i.SRC_ALPHA_SATURATE,[xm]:i.DST_COLOR,[mm]:i.DST_ALPHA,[pm]:i.ONE_MINUS_SRC_COLOR,[sf]:i.ONE_MINUS_SRC_ALPHA,[_m]:i.ONE_MINUS_DST_COLOR,[gm]:i.ONE_MINUS_DST_ALPHA,[ym]:i.CONSTANT_COLOR,[Mm]:i.ONE_MINUS_CONSTANT_COLOR,[Sm]:i.CONSTANT_ALPHA,[bm]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,Z,re,ue,Se,Ae,Je,ae,st,Ve){if(U===Js){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),U!==am){if(U!==m||Ve!==E){if((y!==Qs||w!==Qs)&&(i.blendEquation(i.FUNC_ADD),y=Qs,w=Qs),Ve)switch(U){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.ONE,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",U);break}else switch(U){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ef:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",U);break}b=null,M=null,v=null,x=null,S.set(0,0,0),R=0,m=U,E=Ve}return}Se=Se||Z,Ae=Ae||re,Je=Je||ue,(Z!==y||Se!==w)&&(i.blendEquationSeparate(te[Z],te[Se]),y=Z,w=Se),(re!==b||ue!==M||Ae!==v||Je!==x)&&(i.blendFuncSeparate(me[re],me[ue],me[Ae],me[Je]),b=re,M=ue,v=Ae,x=Je),(ae.equals(S)===!1||st!==R)&&(i.blendColor(ae.r,ae.g,ae.b,st),S.copy(ae),R=st),m=U,E=!1}function Ne(U,Z){U.side===Jn?Ge(i.CULL_FACE):oe(i.CULL_FACE);let re=U.side===Rn;Z&&(re=!re),Me(re),U.blending===Gr&&U.transparent===!1?de(Js):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;o.setTest(ue),ue&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function nt(U){U!==im?(oe(i.CULL_FACE),U!==N&&(U===jd?i.cullFace(i.BACK):U===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),N=U}function He(U){U!==D&&(F&&i.lineWidth(U),D=U)}function lt(U,Z,re){U?(oe(i.POLYGON_OFFSET_FILL),(z!==Z||L!==re)&&(z=Z,L=re,a.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Ge(i.POLYGON_OFFSET_FILL)}function dt(U){U?oe(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function yt(U){U===void 0&&(U=i.TEXTURE0+V-1),q!==U&&(i.activeTexture(U),q=U)}function k(U,Z,re){re===void 0&&(q===null?re=i.TEXTURE0+V-1:re=q);let ue=ee[re];ue===void 0&&(ue={type:void 0,texture:void 0},ee[re]=ue),(ue.type!==U||ue.texture!==Z)&&(q!==re&&(i.activeTexture(re),q=re),i.bindTexture(U,Z||Be[U]),ue.type=U,ue.texture=Z)}function tn(){let U=ee[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function fe(){try{i.texSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function H(){try{i.texImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function j(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function pe(U,Z){u[U]!==Z&&(i.pixelStorei(U,Z),u[U]=Z)}function _e(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function J(U){le.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function K(U,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let ue=re.get(U);ue===void 0&&(ue=i.getUniformBlockIndex(Z,U.name),i.uniformBlockBinding(Z,ue,ue),re.set(U,ue))}function ge(U,Z,re){let Se=c.get(Z).get(U);l[Se]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,re),l[Se]=re)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,ee={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,b=null,M=null,w=null,v=null,x=null,S=new xe(0,0,0),R=0,E=!1,P=null,N=null,D=null,z=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ge,bindFramebuffer:Pt,getBoundFramebuffer:$e,drawBuffers:ot,useProgram:_t,setBlending:de,setMaterial:Ne,setFlipSided:Me,setCullFace:nt,setLineWidth:He,setPolygonOffset:lt,setScissorTest:dt,activeTexture:yt,bindTexture:k,unbindTexture:tn,compressedTexImage2D:ct,compressedTexImage3D:Dt,texImage2D:H,texImage3D:se,pixelStorei:pe,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ge,texStorage2D:C,texStorage3D:T,texSubImage2D:fe,texSubImage3D:Wt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:je,scissor:_e,viewport:J,reset:Ue}}function I2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):Ia("canvas")}function y(C,T,H){let se=1,j=je(C);if((j.width>H||j.height>H)&&(se=H/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(se*j.width),_e=Math.floor(se*j.height);d===void 0&&(d=m(pe,_e));let J=T?m(pe,_e):d;return J.width=pe,J.height=_e,J.getContext("2d").drawImage(C,0,0,pe,_e),be("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pe+"x"+_e+")."),J}else return"data"in C&&be("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function b(C){return C.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,H,se,j,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),H===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),T===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),H===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),H===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=pe?Ca:ut.getTransfer(j);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===Tt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),H===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(C,T){let H;return C?T===null||T===Kn||T===js?H=i.DEPTH24_STENCIL8:T===vn?H=i.DEPTH32F_STENCIL8:T===Xr&&(H=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===js?H=i.DEPTH_COMPONENT24:T===vn?H=i.DEPTH_COMPONENT32F:T===Xr&&(H=i.DEPTH_COMPONENT16),H}function S(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Et&&C.minFilter!==Ot?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function P(C){D(C.target)}function N(C){z(C.target)}function D(C){C.removeEventListener("dispose",P),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function z(C){C.removeEventListener("dispose",N),E(C),O(C)}function L(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):D(T))}p.clear(),u.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,se=f.get(H);if(se){let j=se[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(C),Object.keys(se).length===0&&f.delete(H)}n.remove(C)}function F(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let H=C.source,se=f.get(H);delete se[T.__cacheKey],a.memory.textures--}function O(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&D(H),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let pe=0;pe<T.__webglFramebuffer[j].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[j][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=C.textures;for(let j=0,pe=se.length;j<pe;j++){let _e=n.get(se[j]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(se[j])}n.remove(C)}let G=0;function q(){G=0}function ee(){return G}function he(C){G=C}function Le(){let C=G;return C>=s.maxTextures&&be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function le(C,T){let H=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let se=C.image;if(se===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function Te(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){de(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Be(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){de(H,C,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function oe(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Ne(H,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ge={[Bs]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},Pt={[Et]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[Uc]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},$e={[Nm]:i.NEVER,[Sf]:i.ALWAYS,[Dm]:i.LESS,[yf]:i.LEQUAL,[Um]:i.EQUAL,[Mf]:i.GEQUAL,[Fm]:i.GREATER,[Om]:i.NOTEQUAL};function ot(C,T){let H=T.magFilter,se=T.minFilter;if(T.type===vn&&T.format!==Ai&&T.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((H!==Et||se!==Et&&se!==ho)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Et,se=se!==Et&&se!==Ot&&T.mipmaps.length>0?ho:Et),i.texParameteri(C,i.TEXTURE_WRAP_S,Ge[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ge[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ge[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Pt[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Pt[se]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==Uc&&T.minFilter!==di||T.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let se=T.source,j=f.get(se);j===void 0&&(j={},f.set(se,j));let pe=$(T);if(pe!==C.__cacheKey){j[pe]===void 0&&(j[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[pe].usedTimes++;let _e=j[C.__cacheKey];_e!==void 0&&(j[C.__cacheKey].usedTimes--,_e.usedTimes===0&&F(T)),C.__cacheKey=pe,C.__webglTexture=j[pe].texture}return H}function te(C,T,H){return Math.floor(Math.floor(C/H)/T)}function me(C,T,H,se){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,se,T.data);else{pe.sort((Ue,U)=>Ue.start-U.start);let _e=0;for(let Ue=1;Ue<pe.length;Ue++){let U=pe[_e],Z=pe[Ue],re=U.start+U.count,ue=te(Z.start,T.width,4),Se=te(U.start,T.width,4);Z.start<=re+1&&ue===Se&&te(Z.start+Z.count-1,T.width,4)===ue?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++_e,pe[_e]=Z)}pe.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ue=0,U=pe.length;Ue<U;Ue++){let Z=pe[Ue],re=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),Se=re%T.width,Ae=Math.floor(re/T.width),Je=ue,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ae,Je,ae,H,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function de(C,T,H){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);let j=_t(C,T),pe=T.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+H);let _e=n.get(pe);if(pe.version!==_e.__version||j===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),st=T.colorSpace===ji?null:ut.getPrimaries(T.colorSpace),Ve=T.colorSpace===ji||ae===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,s.maxTextureSize);K=Ye(T,K);let ge=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type),U=v(T.internalFormat,ge,Ue,T.normalized,T.colorSpace,T.isVideoTexture);ot(se,T);let Z,re=T.mipmaps,ue=T.isVideoTexture!==!0,Se=_e.__version===void 0||j===!0,Ae=pe.dataReady,Je=S(T,K);if(T.isDepthTexture)U=x(T.format===Pi,T.type),Se&&(ue?t.texStorage2D(i.TEXTURE_2D,1,U,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ge,Ue,null));else if(T.isDataTexture)if(re.length>0){ue&&Se&&t.texStorage2D(i.TEXTURE_2D,Je,U,re[0].width,re[0].height);for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Ue,Z.data):t.texImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,ge,Ue,Z.data);T.generateMipmaps=!1}else ue?(Se&&t.texStorage2D(i.TEXTURE_2D,Je,U,K.width,K.height),Ae&&me(T,K,ge,Ue)):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ge,Ue,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,U,re[0].width,re[0].height,K.depth);for(let ae=0,st=re.length;ae<st;ae++)if(Z=re[ae],T.format!==Un)if(ge!==null)if(ue){if(Ae)if(T.layerUpdates.size>0){let Ve=Tf(Z.width,Z.height,T.format,T.type);for(let Ee of T.layerUpdates){let at=Z.data.subarray(Ee*Ve/Z.data.BYTES_PER_ELEMENT,(Ee+1)*Ve/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ee,Z.width,Z.height,1,ge,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ge,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,U,Z.width,Z.height,K.depth,0,Z.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ge,Ue,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,U,Z.width,Z.height,K.depth,0,ge,Ue,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&Se&&t.texStorage2D(i.TEXTURE_2D,Je,U,re[0].width,re[0].height);for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],T.format!==Un?ge!==null?ue?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,Z.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Ue,Z.data):t.texImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,ge,Ue,Z.data)}else if(T.isDataArrayTexture)if(ue){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,U,K.width,K.height,K.depth),Ae)if(T.layerUpdates.size>0){let ae=Tf(K.width,K.height,T.format,T.type);for(let st of T.layerUpdates){let Ve=K.data.subarray(st*ae/K.data.BYTES_PER_ELEMENT,(st+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,K.width,K.height,1,ge,Ue,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,Ue,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,ge,Ue,K.data);else if(T.isData3DTexture)ue?(Se&&t.texStorage3D(i.TEXTURE_3D,Je,U,K.width,K.height,K.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,Ue,K.data)):t.texImage3D(i.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,ge,Ue,K.data);else if(T.isFramebufferTexture){if(Se)if(ue)t.texStorage2D(i.TEXTURE_2D,Je,U,K.width,K.height);else{let ae=K.width,st=K.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,U,ae,st,0,ge,Ue,null),ae>>=1,st>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ae){ae.appendChild(K),u.add(T),ae.onpaint=at=>{let nn=at.changedElements;for(let _i of u)nn.includes(_i.image)&&(_i.needsUpdate=!0)},ae.requestPaint();return}let st;try{st=ae.getElementImageDefaultSize(K)}catch(at){if(at.name!=="InvalidStateError")throw at;ae.requestPaint();return}let Ve=Math.ceil(st.width),Ee=Math.ceil(st.height);if(Ve===0||Ee===0)return;(Se||C.__width!==Ve||C.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ve,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&Se){let ae=je(re[0]);t.texStorage2D(i.TEXTURE_2D,Je,U,ae.width,ae.height)}for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ge,Ue,Z):t.texImage2D(i.TEXTURE_2D,ae,U,ge,Ue,Z);T.generateMipmaps=!1}else if(ue){if(Se){let ae=je(K);t.texStorage2D(i.TEXTURE_2D,Je,U,ae.width,ae.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ue,K)}else t.texImage2D(i.TEXTURE_2D,0,U,ge,Ue,K);b(T)&&T.mipmapsAutoUpdate===!0&&M(se),_e.__version=pe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ne(C,T,H){if(T.image.length!==6)return;let se=_t(C,T),j=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let pe=n.get(j);if(j.version!==pe.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let _e=ut.getPrimaries(ut.workingColorSpace),J=T.colorSpace===ji?null:ut.getPrimaries(T.colorSpace),K=T.colorSpace===ji||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Ue=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Ee=0;Ee<6;Ee++)!ge&&!Ue?U[Ee]=y(T.image[Ee],!0,s.maxCubemapSize):U[Ee]=Ue?T.image[Ee].image:T.image[Ee],U[Ee]=Ye(T,U[Ee]);let Z=U[0],re=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Se=v(T.internalFormat,re,ue,T.normalized,T.colorSpace),Ae=T.isVideoTexture!==!0,Je=pe.__version===void 0||se===!0,ae=j.dataReady,st=S(T,Z);ot(i.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(Se=x(T.format===Pi,T.type),Je)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,Z.width,Z.height,0,re,ue,null)}else if(ge){Ae&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){Ve=U[Ee].mipmaps;for(let at=0;at<Ve.length;at++){let nn=Ve[at];T.format!==Un?re!==null?Ae?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,nn.width,nn.height,re,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,Se,nn.width,nn.height,0,nn.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,nn.width,nn.height,re,ue,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,Se,nn.width,nn.height,0,re,ue,nn.data)}}}else{if(Ve=T.mipmaps,Ae&&Je){Ve.length>0&&st++;let Ee=je(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ue){Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,U[Ee].width,U[Ee].height,re,ue,U[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,U[Ee].width,U[Ee].height,0,re,ue,U[Ee].data);for(let at=0;at<Ve.length;at++){let _i=Ve[at].image[Ee].image;Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,_i.width,_i.height,re,ue,_i.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,Se,_i.width,_i.height,0,re,ue,_i.data)}}else{Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,ue,U[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,re,ue,U[Ee]);for(let at=0;at<Ve.length;at++){let nn=Ve[at];Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,re,ue,nn.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,Se,re,ue,nn.image[Ee])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=j.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Me(C,T,H,se,j,pe){let _e=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=v(H.internalFormat,_e,J,H.normalized,H.colorSpace),ge=n.get(T),Ue=n.get(H);if(Ue.__renderTarget=T,!ge.__hasExternalTextures){let U=Math.max(1,T.width>>pe),Z=Math.max(1,T.height>>pe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,pe,K,U,Z,T.depth,0,_e,J,null):t.texImage2D(j,pe,K,U,Z,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,Ue.__webglTexture,0,Dt(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,j,Ue.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(C,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let se=T.depthTexture,j=se&&se.isDepthTexture?se.type:null,pe=x(T.stencilBuffer,j),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(T),pe,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,C)}else{let se=T.textures;for(let j=0;j<se.length;j++){let pe=se[j],_e=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),K=v(pe.internalFormat,_e,J,pe.normalized,pe.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(T),K,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(C,T,H){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let pe=se?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),se?oe(T.depthTexture,0):le(T.depthTexture,0);let _e=j.__webglTexture,J=Dt(T),K=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ge=T.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,K,_e,0);else if(T.depthTexture.format===Pi)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,K,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,K,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)He(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?He(T.__webglFramebuffer[0],C,0):He(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=i.createRenderbuffer(),nt(T.__webglDepthbuffer[se],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),nt(T.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,T,H){let se=n.get(C);T!==void 0&&Me(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&lt(C)}function yt(C){let T=C.texture,H=n.get(C),se=n.get(T);C.addEventListener("dispose",N),R(C);let j=C.textures,pe=C.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,a.memory.textures++),pe){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,K=j.length;J<K;J++){let ge=n.get(j[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ge=r.convert(K.format,K.colorSpace),Ue=r.convert(K.type),U=v(K.internalFormat,ge,Ue,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=Dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Me(H.__webglFramebuffer[J][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Me(H.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,K=j.length;J<K;J++){let ge=j[J],Ue=n.get(ge),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ue.__webglTexture),ot(U,ge),Me(H.__webglFramebuffer,C,ge,i.COLOR_ATTACHMENT0+J,U,0),b(ge)&&M(U)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ot(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Me(H.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,J,K);else Me(H.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,J,0);b(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function k(C){let T=C.textures;for(let H=0,se=T.length;H<se;H++){let j=T[H];if(b(j)&&j.mipmapsAutoUpdate===!0){let pe=w(C),_e=n.get(j).__webglTexture;t.bindTexture(pe,_e),M(pe),t.unbindTexture()}}}let tn=[];function ct(C){if(C.samples>0){if(fe(C)===!1){let T=C.textures,H=C.width,se=C.height,j=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(C),J=T.length>1;if(J)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ue=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,j,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ue=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function fe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ye(C,T){let H=C.colorSpace,se=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==zs&&H!==ji&&(ut.getTransfer(H)===Tt?(se!==Un||j!==On)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",H)),T}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=he,this.setTexture2D=le,this.setTexture2DArray=Te,this.setTexture3D=Be,this.setTextureCube=oe,this.rebindTextures=dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=fe,this.dispose=L}function _v(i,e){function t(n,s=ji){let r,a=ut.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===pf)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===_f)return i.RGB;if(n===Un)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===qr)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===xo||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kc||n===Qc||n===jc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ah)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uh||n===dh||n===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uh)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===_o||n===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L2=`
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

}`,n0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:P2,fragmentShader:L2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i0=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new n0,m={},y=t.getContextAttributes(),b=null,M=null,w=[],v=[],x=new Q,S=null,R=null,E=new $t;E.viewport=new mt;let P=new $t;P.viewport=new mt;let N=[E,P],D=new Rc,z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=w[$];return le===void 0&&(le=new Cr,w[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=w[$];return le===void 0&&(le=new Cr,w[$]=le),le.getGripSpace()},this.getHand=function($){let le=w[$];return le===void 0&&(le=new Cr,w[$]=le),le.getHandSpace()};function V($){let le=v.indexOf($.inputSource);if(le===-1)return;let Te=w[le];Te!==void 0&&(Te.update($.inputSource,$.frame,c||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let $=0;$<w.length;$++){let le=v[$];le!==null&&(v[$]=null,w[$].disconnect(le))}z=null,L=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Be=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Pi:Ai,Be=y.stencil?js:Kn);let Ge={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ht(d.textureWidth,d.textureHeight,{format:Un,type:On,depthTexture:new $i(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ht(f.framebufferWidth,f.framebufferHeight,{format:Un,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O($){for(let le=0;le<$.removed.length;le++){let Te=$.removed[le],Be=v.indexOf(Te);Be>=0&&(v[Be]=null,w[Be].disconnect(Te))}for(let le=0;le<$.added.length;le++){let Te=$.added[le],Be=v.indexOf(Te);if(Be===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=v.length){v.push(Te),Be=Ge;break}else if(v[Ge]===null){v[Ge]=Te,Be=Ge;break}if(Be===-1)break}let oe=w[Be];oe&&oe.connect(Te)}}function G($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let le=$.near,Te=$.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),D.near=P.near=E.near=le,D.far=P.far=E.far=Te,(z!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,L=D.far),D.layers.mask=$.layers.mask|6,E.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Be=$.parent,oe=D.cameras;G(D,Be);for(let Ge=0;Ge<oe.length;Ge++)G(oe[Ge],Be);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),q($,D,Be)};function q($,le,Te){Te===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let ee=null;function he($,le){if(h=le.getViewerPose(c||a),p=le,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Be=!1;Te.length!==D.cameras.length&&(D.cameras.length=0,Be=!0);for(let $e=0;$e<Te.length;$e++){let ot=Te[$e],_t=null;if(f!==null)_t=f.getViewport(ot);else{let me=u.getViewSubImage(d,ot);_t=me.viewport,$e===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let te=N[$e];te===void 0&&(te=new $t,te.layers.enable($e),te.viewport=new mt,N[$e]=te),te.matrix.fromArray(ot.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ot.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_t.x,_t.y,_t.width,_t.height),$e===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Be===!0&&D.cameras.push(te)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let $e=u.getDepthInformation(Te[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<Te.length;$e++){let ot=Te[$e].camera;if(ot){let _t=m[ot];_t||(_t=new ka,m[ot]=_t);let te=u.getCameraImage(ot);_t.sourceTexture=te}}}}for(let Te=0;Te<w.length;Te++){let Be=v[Te],oe=w[Te];Be!==null&&oe!==void 0&&oe.update(Be,le,c||a)}ee&&ee($,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}let Le=new lv;Le.setAnimationLoop(he),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},N2=new Ke,vv=new et;vv.set(-1,0,0,0,1,0,0,0,1);function D2(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hm(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,M=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vv),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U2(i,e,t,n){let s={},r={};function a(y,b){let M=b.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,b){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let w=b.program;n.updateUBOMapping(y,w);let v=e.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let b=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,x=M.length;v<x;v++){let S=M[v];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)h(S[R],v,R,w);else h(S,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,M,w){if(d(y,b,M,w)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let E=x[R],P=_(E,!0);u(E,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function d(y,b,M,w){let v=y.value,x=b+"_"+M;if(Array.isArray(v)){w[x]===void 0&&(w[x]=[]);let S=w[x],R=!1;for(let E=0;E<v.length;E++)f(v[E],S,E)===!0&&(R=!0);return R}return f(v,w,x)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let w=b[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let b=y.uniforms,M=0,w=16;for(let x=0,S=b.length;x<S;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,P=R.length;E<P;E++){let N=R[E],D=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(b[x])||Array.isArray(N.value),L=M;for(let F=0,O=D.length;F<O;F++){let G=D[F],q=_(G,z),ee=M%w,he=ee%q.boundary,Le=ee+he;M+=he,Le!==0&&w-Le<q.storage&&(M+=w-Le),F===0&&(L=M),M+=q.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((M-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let v=M%w;return v>0&&(M+=w-v),y.__size=M,y.__cache={},this}function _(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):be("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var F2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function O2(){return es===null&&(es=new _n(F2,16,16,_s,cn),es.name="DFG_LUT",es.minFilter=Ot,es.magFilter=Ot,es.wrapS=Dn,es.wrapT=Dn,es.generateMipmaps=!1,es.needsUpdate=!0),es}var wh=class{constructor(e={}){let{canvas:t=Bm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([kc,zc,uo]),m=new Set([On,Kn,Xr,js,Oc,Bc]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,N=null,D=null,z=null,L=null;this._outputColorSpace=Nn;let V=0,F=0,O=null,G=-1,q=null,ee=new mt,he=new mt,Le=null,$=new xe(0),le=0,Te=t.width,Be=t.height,oe=1,Ge=null,Pt=null,$e=new mt(0,0,Te,Be),ot=new mt(0,0,Te,Be),_t=!1,te=new qi,me=new Oa,de=!1,Ne=!1,Me=new Ke,nt=new I,He=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function yt(){return O===null?oe:1}let k=n;function tn(A,B){return t.getContext(A,B)}let ct,Dt,fe,Wt,Ye,je,C,T,H,se,j,pe,_e,J,K,ge,Ue,U,Z,re,ue,Se,Ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let B="webgl2";if(k=tn(B,A),k===null)throw tn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ze("WebGLRenderer: "+A.message),A}function Je(){ct=new Zw(k),ct.init(),ue=new _v(k,ct),Dt=new Bw(k,ct,e,ue),fe=new C2(k,ct),Dt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),D=k.createFramebuffer(),z=k.createFramebuffer(),L=k.createFramebuffer(),Wt=new Qw(k),Ye=new m2,je=new I2(k,ct,fe,Ye,Dt,ue,Wt),C=new Yw(E),T=new KM(k),Se=new Fw(k,T),H=new Jw(k,T,Wt,Se),se=new eT(k,H,T,Se,Wt),U=new jw(k,Dt,je),K=new zw(Ye),j=new p2(E,C,ct,Dt,Se,K),pe=new D2(E,Ye),_e=new x2,J=new b2(ct),Ue=new Uw(E,C,fe,se,p,l),ge=new R2(E,se,Dt),Ae=new U2(k,Wt,Dt,fe),Z=new Ow(k,ct,Wt),re=new Kw(k,ct,Wt),Wt.programs=j.programs,E.capabilities=Dt,E.extensions=ct,E.properties=Ye,E.renderLists=_e,E.shadowMap=ge,E.state=fe,E.info=Wt}_!==On&&(R=new nT(_,t.width,t.height,o,s,r));let ae=new i0(E,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(A){A===void 0||A===oe||(oe=A,this.setSize(Te,Be,!1))},this.getSize=function(A){return A.set(Te,Be)},this.setSize=function(A,B,Y=!0){if(ae.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Be=B,t.width=Math.floor(A*oe),t.height=Math.floor(B*oe),Y===!0&&(t.style.width=A+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Te*oe,Be*oe).floor()},this.setDrawingBufferSize=function(A,B,Y){Te=A,Be=B,oe=Y,t.width=Math.floor(A*Y),t.height=Math.floor(B*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===On){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,B,Y,W){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,B,Y,W),fe.viewport(ee.copy($e).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,B,Y,W){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,B,Y,W),fe.scissor(he.copy(ot).multiplyScalar(yt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){fe.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){Pt=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let W=0;if(A){let X=!1;if(O!==null){let ve=O.texture.format;X=g.has(ve)}if(X){let ve=O.texture.type,Fe=m.has(ve),ye=Ue.getClearColor(),Ce=Ue.getClearAlpha(),We=ye.r,Qe=ye.g,ft=ye.b;Fe?(y[0]=We,y[1]=Qe,y[2]=ft,y[3]=Ce,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=We,b[1]=Qe,b[2]=ft,b[3]=Ce,k.clearBufferiv(k.COLOR,0,b))}else W|=k.COLOR_BUFFER_BIT}B&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Ue.dispose(),_e.dispose(),J.dispose(),je.dispose(),Ye.dispose(),C.dispose(),se.dispose(),H.dispose(),Se.dispose(),Ae.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",D0),ae.removeEventListener("sessionend",U0),rr.stop()};function st(A){A.preventDefault(),Pa("WebGLRenderer: Context Lost."),P=!0}function Ve(){Pa("WebGLRenderer: Context Restored."),P=!1;let A=Wt.autoReset,B=ge.enabled,Y=ge.autoUpdate,W=ge.needsUpdate,X=ge.type;Je(),Wt.autoReset=A,ge.enabled=B,ge.autoUpdate=Y,ge.needsUpdate=W,ge.type=X}function Ee(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let B=A.target;B.removeEventListener("dispose",at),nn(B)}function nn(A){_i(A),Ye.remove(A)}function _i(A){let B=Ye.get(A).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,W,X,ve){B===null&&(B=lt);let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=yy(A,B,Y,W,X);fe.setMaterial(W,Fe);let Ce=Y.index,We=1;if(W.wireframe===!0){if(Ce=H.getWireframeAttribute(Y),Ce===void 0)return;We=2}let Qe=Y.drawRange,ft=Y.attributes.position,ke=Qe.start*We,ht=(Qe.start+Qe.count)*We;ve!==null&&(ke=Math.max(ke,ve.start*We),ht=Math.min(ht,(ve.start+ve.count)*We)),Ce!==null?(ke=Math.max(ke,0),ht=Math.min(ht,Ce.count)):ft!=null&&(ke=Math.max(ke,0),ht=Math.min(ht,ft.count));let Xt=ht-ke;if(Xt<0||Xt===1/0)return;Se.setup(X,W,ye,Y,Ce);let Ft,Ut=Z;if(Ce!==null&&(Ft=T.get(Ce),Ut=re,Ut.setIndex(Ft)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*yt()),Ut.setMode(k.LINES)):Ut.setMode(k.TRIANGLES);else if(X.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),fe.setLineWidth(bn*yt()),X.isLineSegments?Ut.setMode(k.LINES):X.isLineLoop?Ut.setMode(k.LINE_LOOP):Ut.setMode(k.LINE_STRIP)}else X.isPoints?Ut.setMode(k.POINTS):X.isSprite&&Ut.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Oe=X._multiDrawCounts,Pn=X._multiDrawCount,bt=Ce?T.get(Ce).bytesPerElement:1,ar=Ye.get(W).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)ar.setValue(k,"_gl_DrawID",wn),Ut.render(bn[wn]/bt,Oe[wn])}else if(X.isInstancedMesh)Ut.renderInstances(ke,Xt,X.count);else if(Y.isInstancedBufferGeometry){let bn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,bn);Ut.renderInstances(ke,Xt,Oe)}else Ut.render(ke,Xt)};function N0(A,B,Y,W){N!==null&&A.isNodeMaterial&&N.setObject(W,A),de===!0&&K.setState(A,Y,!1),A.transparent===!0&&A.side===Jn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,$o(A,B,W),A.side=xs,A.needsUpdate=!0,$o(A,B,W),A.side=Jn):$o(A,B,W)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),N!==null&&N.renderStart(A,B,Y),v=J.get(Y),v.init(B),S.push(v),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),Ne=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ne),de===!0&&K.setGlobalState(this.clippingPlanes,B),N!==null&&ge.render(v.state.shadowsArray,Y,B);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Fe=0;Fe<ve.length;Fe++){let ye=ve[Fe];N0(ye,Y,B,X),W.add(ye)}else N0(ve,Y,B,X),W.add(ve)}),v=S.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(A,B,Y=null){let W=this.compile(A,B,Y);return new Promise(X=>{function ve(){if(W.forEach(function(Fe){let Ce=Ye.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Fe)}),W.size===0){X(A);return}setTimeout(ve,10)}ct.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Qf=null;function _y(A){Qf&&Qf(A)}function D0(){rr.stop()}function U0(){rr.start()}let rr=new lv;rr.setAnimationLoop(_y),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(A){Qf=A,ae.setAnimationLoop(A),A===null?rr.stop():rr.start()},ae.addEventListener("sessionstart",D0),ae.addEventListener("sessionend",U0),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(A,B);let Y=ae.enabled===!0&&ae.isPresenting===!0,W=R!==null&&(O===null||Y)&&R.begin(E,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,O),v=J.get(A,S.length),v.init(B),v.state.textureUnits=je.getTextureUnits(),S.push(v),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):te.setFromProjectionMatrix(Me,Vn,B.reversedDepth),Ne=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ne),w=_e.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=E.xr.getDepthSensingMesh();Fe!==null&&jf(Fe,B,-1/0,E.sortObjects)}jf(A,B,0,E.sortObjects),w.finish(),N!==null&&N.updateLights(v.state.lightsArray),E.sortObjects===!0&&w.sort(Ge,Pt),dt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,dt&&Ue.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();let X=v.state.shadowsArray;if(ge.render(X,A,B),de===!0&&K.endShadows(),(W&&R.hasRenderPass())===!1){let Fe=w.opaque,ye=w.transmissive;if(v.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(ye.length>0)for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];O0(Fe,ye,A,ft)}dt&&Ue.render(A);for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];F0(w,A,ft,ft.viewport)}}else ye.length>0&&O0(Fe,ye,A,B),dt&&Ue.render(A),F0(w,A,B)}O!==null&&F===0&&(je.updateMultisampleRenderTarget(O),je.updateRenderTargetMipmap(O)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),Se.resetDefaultState(),G=-1,q=null,S.pop(),S.length>0?(v=S[S.length-1],je.setTextureUnits(v.state.textureUnits),de===!0&&K.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function jf(A,B,Y,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Fe=B.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(Fe)){W&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let ye=se.update(A),Ce=A.material;Ce.visible&&w.push(A,ye,Ce,Y,He.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=B.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let ye=se.update(A),Ce=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),He.copy(ye.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(Ce)){let We=ye.groups;for(let Qe=0,ft=We.length;Qe<ft;Qe++){let ke=We[Qe],ht=Ce[ke.materialIndex];ht&&ht.visible&&w.push(A,ye,ht,Y,He.z,ke,B)}}else Ce.visible&&w.push(A,ye,Ce,Y,He.z,null,B)}}}let ve=A.children;for(let Fe=0,ye=ve.length;Fe<ye;Fe++)jf(ve[Fe],B,Y,W)}function F0(A,B,Y,W){let{opaque:X,transmissive:ve,transparent:Fe}=A;v.setupLightsView(Y),de===!0&&K.setGlobalState(E.clippingPlanes,Y),W&&fe.viewport(ee.copy(W)),X.length>0&&qh(X,B,Y),ve.length>0&&qh(ve,B,Y),Fe.length>0&&qh(Fe,B,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function O0(A,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let ke=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Ht(1,1,{generateMipmaps:!0,type:ke?cn:On,minFilter:di,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ve=v.state.transmissionRenderTarget[W.id],Fe=W.viewport||ee;ve.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let ye=E.getRenderTarget(),Ce=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor($),le=E.getClearAlpha(),le<1&&E.setClearColor(16777215,.5),E.clear(),dt&&Ue.render(Y);let Qe=E.toneMapping;E.toneMapping=Ii;let ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),de===!0&&K.setGlobalState(E.clippingPlanes,W),qh(A,Y,W),je.updateMultisampleRenderTarget(ve),je.updateRenderTargetMipmap(ve),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ht=0,Xt=B.length;ht<Xt;ht++){let Ft=B[ht],{object:Ut,geometry:bn,material:Oe,group:Pn}=Ft;if(Oe.side===Jn&&Ut.layers.test(W.layers)){let bt=Oe.side;Oe.side=Rn,Oe.needsUpdate=!0,B0(Ut,Y,W,bn,Oe,Pn),Oe.side=bt,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(je.updateMultisampleRenderTarget(ve),je.updateRenderTargetMipmap(ve))}E.setRenderTarget(ye,Ce,We),E.setClearColor($,le),ft!==void 0&&(W.viewport=ft),E.toneMapping=Qe}function qh(A,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){let Fe=A[X],{object:ye,geometry:Ce,group:We}=Fe,Qe=Fe.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),ye.layers.test(Y.layers)&&B0(ye,B,Y,Ce,Qe,We)}}function B0(A,B,Y,W,X,ve){N!==null&&X.isNodeMaterial&&N.setObject(A,X),A.onBeforeRender(E,B,Y,W,X,ve),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(E,B,Y,W,A,ve),X.transparent===!0&&X.side===Jn&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,E.renderBufferDirect(Y,B,W,X,A,ve),X.side=xs,X.needsUpdate=!0,E.renderBufferDirect(Y,B,W,X,A,ve),X.side=Jn):E.renderBufferDirect(Y,B,W,X,A,ve),A.onAfterRender(E,B,Y,W,X,ve)}function z0(A){let B=0;for(let Y of A)Y.texture!==null&&B++;return B}function $o(A,B,Y){B.isScene!==!0&&(B=lt);let W=Ye.get(A),X=v.state.lights,ve=v.state.shadowsArray,Fe=X.state.version,ye=j.getParameters(A,X.state,ve,B,Y,v.state.lightProbeGridArray),Ce=j.getProgramCacheKey(ye),We=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",at),We=new Map,W.programs=We,W.programVariants=new Map);let ft=We.get(Ce);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===Fe)return V0(A,ye),ft}else ye.uniforms=j.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Y,ye),A.onBeforeCompile(ye,E),ft=j.acquireProgram(ye,Ce),We.set(Ce,ft),W.uniforms=ye.uniforms;let ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=K.uniform),V0(A,ye),W.needsLights=Sy(A),W.lightsStateVersion=Fe,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=z0(v.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function vy(A,B,Y,W,X){let ve=Ye.get(A),Fe=ve.currentProgram.id+","+W+","+X,ye=ve.programVariants.get(Fe);return ye===void 0?(ye=$o(A,B,Y),ve.programVariants.set(Fe,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=X),ye}function k0(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=yo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function V0(A,B){let Y=Ye.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function yy(A,B,Y,W,X){B.isScene!==!0&&(B=lt),je.resetTextureUnits();let ve=B.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,ye=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ut.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,We=C.get(W.envMap||Fe,Ce),Qe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,Ft=Ii;W.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=E.toneMapping);let Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bn=Ut!==void 0?Ut.length:0,Oe=Ye.get(W),Pn=v.state.lights;if(de===!0&&(Ne===!0||A!==q)){let zt=A===q&&W.id===G;K.setState(W,A,zt)}let bt=!1,ar=!1;W.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==We||W.fog===!0&&Oe.fog!==ve||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==K.numPlanes||Oe.numIntersection!==K.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==ft||Oe.morphTargets!==ke||Oe.morphNormals!==ht||Oe.morphColors!==Xt||Oe.morphTargetsCount!==bn||Oe.numLightProbeGrids!==z0(v.state.lightProbeGridArray)?bt=!0:(Oe.outputColorSpace!==ye||Oe.toneMapping!==Ft)&&(ar=!0):(bt=!0,Oe.__version=W.version);let wn=Oe.currentProgram;(bt===!0||ar===!0)&&(wn=ar===!0?vy(W,B,X,ye,Ft):$o(W,B,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,wn,Oe));let $h=!1,Rs=!1,or=!1,vt=wn.getUniforms(),dn=Oe.uniforms;if(fe.useProgram(wn.program)&&($h=!0,Rs=!0,or=!0),W.id!==G&&(G=W.id,Rs=!0),$h||q!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(k,"projectionMatrix",A.projectionMatrix),vt.setValue(k,"viewMatrix",A.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(k,nt.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&vt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Rs=!0,or=!0)}if(Oe.needsLights&&(Pn.state.sunShadowMap.length>0&&vt.setValue(k,"sunShadowMap",Pn.state.sunShadowMap,je),Pn.state.directionalShadowMap.length>0&&vt.setValue(k,"directionalShadowMap",Pn.state.directionalShadowMap,je),Pn.state.spotShadowMap.length>0&&vt.setValue(k,"spotShadowMap",Pn.state.spotShadowMap,je),Pn.state.pointShadowMap.length>0&&vt.setValue(k,"pointShadowMap",Pn.state.pointShadowMap,je)),X.isSkinnedMesh){vt.setOptional(k,X,"bindMatrix"),vt.setOptional(k,X,"bindMatrixInverse");let zt=X.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(k,"boneTexture",zt.boneTexture,je))}X.isBatchedMesh&&(vt.setOptional(k,X,"batchingTexture"),vt.setValue(k,"batchingTexture",X._matricesTexture,je),vt.setOptional(k,X,"batchingIdTexture"),vt.setValue(k,"batchingIdTexture",X._indirectTexture,je),vt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(k,"batchingColorTexture",X._colorsTexture,je));let vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&U.update(X,Y,wn),(Rs||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,vt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(dn.envMapIntensity.value=B.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=O2()),Rs){if(vt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&My(dn,or),ve&&W.fog===!0&&pe.refreshFogUniforms(dn,ve),pe.refreshMaterialUniforms(dn,W,oe,Be,v.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let zt=M,on=0;for(let zi of v.state.lightProbeGridArray)zi.texture!==null&&(zt.textures[on]=zi.texture,zt.min[on]=zi.boundingBox.min,zt.max[on]=zi.boundingBox.max,zt.resolution[on]=zi.resolution,zt.intensity[on]=zi.intensity,on++);for(let zi in zt)zt[zi].length=on;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution,dn.probesIntensity.value=zt.intensity}yo.upload(k,k0(Oe),dn,je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(yo.upload(k,k0(Oe),dn,je),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(k,"center",X.center),vt.setValue(k,"modelViewMatrix",X.modelViewMatrix),vt.setValue(k,"normalMatrix",X.normalMatrix),vt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let zt=W.uniformsGroups;for(let on=0,zi=zt.length;on<zi;on++){let H0=zt[on];Ae.update(H0,wn),Ae.bind(H0,wn)}}return wn}function My(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Sy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,B,Y){let W=Ye.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=B,Ye.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=Ye.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){O=A,V=B,F=Y;let W=null,X=!1,ve=!1;if(A){let ye=Ye.get(A);if(ye.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(A.viewport),he.copy(A.scissor),Le=A.scissorTest,fe.viewport(ee),fe.scissor(he),fe.setScissorTest(Le),G=-1;return}else if(ye.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(ye.__hasExternalTextures)je.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(ye.__boundDepthTexture!==Qe){if(Qe!==null&&Ye.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ve=!0);let We=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[B])?W=We[B][Y]:W=We[B],X=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?W=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?W=We[Y]:W=We,ee.copy(A.viewport),he.copy(A.scissor),Le=A.scissorTest}else ee.copy($e).multiplyScalar(oe).round(),he.copy(ot).multiplyScalar(oe).round(),Le=_t;if(Y!==0&&(W=D),fe.bindFramebuffer(k.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(ee),fe.scissor(he),fe.setScissorTest(Le),X){let ye=Ye.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,Y)}else if(ve){let ye=B;for(let Ce=0;Ce<A.textures.length;Ce++){let We=Ye.get(A.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,We.__webglTexture,Y,ye)}}else if(A!==null&&Y!==0){let ye=Ye.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,Y)}G=-1};function G0(A){let B=Ye.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Dt.textureFormatReadable(A.format),B.__typeReadable=Dt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Y,W,X,ve,Fe,ye=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);try{let Qe=A.textures[ye],ft=Qe.format,ke=Qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let ht=G0(Qe);if(ht.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&Y>=0&&Y<=A.height-X&&k.readPixels(B,Y,W,X,ue.convert(ft),ue.convert(ke),ve)}finally{fe.bindFramebuffer(k.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,W,X,ve,Fe,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(B>=0&&B<=A.width-W&&Y>=0&&Y<=A.height-X){let We=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);let Qe=A.textures[ye],ft=Qe.format,ke=Qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let ht=G0(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.bufferData(k.PIXEL_PACK_BUFFER,ve.byteLength,k.STREAM_READ),k.readPixels(B,Y,W,X,ue.convert(ft),ue.convert(ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(k.READ_FRAMEBUFFER,We);let Ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await R_(k,Ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ve),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Xt),k.deleteSync(Ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(A.image.width*W),ve=Math.floor(A.image.height*W),Fe=B!==null?B.x:0,ye=B!==null?B.y:0;je.setTexture2D(A,0),fe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Fe,ye,X,ve),fe.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,W=null,X=0,ve=0){let Fe,ye,Ce,We,Qe,ft,ke,ht,Xt,Ft=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Y!==null)Fe=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,Qe=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let vt=Math.pow(2,-X);Fe=Math.floor(A.width*vt),ye=Math.floor(A.height*vt),A.isDataArrayTexture?Ce=Ft.depth:A.isData3DTexture?Ce=Math.floor(Ft.depth*vt):Ce=1,We=0,Qe=0,ft=0}W!==null?(ke=W.x,ht=W.y,Xt=W.z):(ke=0,ht=0,Xt=0);let Ut=ue.convert(B.format),bn=ue.convert(B.type),Oe;B.isData3DTexture?(je.setTexture3D(B,0),Oe=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(je.setTexture2DArray(B,0),Oe=k.TEXTURE_2D_ARRAY):(je.setTexture2D(B,0),Oe=k.TEXTURE_2D),fe.activeTexture(k.TEXTURE0),fe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=fe.getParameter(k.UNPACK_ROW_LENGTH),bt=fe.getParameter(k.UNPACK_IMAGE_HEIGHT),ar=fe.getParameter(k.UNPACK_SKIP_PIXELS),wn=fe.getParameter(k.UNPACK_SKIP_ROWS),$h=fe.getParameter(k.UNPACK_SKIP_IMAGES);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,We),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,ft);let Rs=A.isDataArrayTexture||A.isData3DTexture,or=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let vt=Ye.get(A),dn=Ye.get(B),vi=Ye.get(vt.__renderTarget),zt=Ye.get(dn.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,vi.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let on=0;on<Ce;on++)Rs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,X,ft+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(B).__webglTexture,ve,Xt+on)),k.blitFramebuffer(We,Qe,We+Fe,Qe+ye,ke,ht,ke+Fe,ht+ye,k.DEPTH_BUFFER_BIT,k.NEAREST);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ye.has(A)){let vt=Ye.get(A),dn=Ye.get(B);fe.bindFramebuffer(k.READ_FRAMEBUFFER,z),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let vi=0;vi<Ce;vi++)Rs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.__webglTexture,X,ft+vi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,X),or?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,ve,Xt+vi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,ve),X!==0?k.blitFramebuffer(We,Qe,We+Fe,Qe+ye,ke,ht,ke+Fe,ht+ye,k.COLOR_BUFFER_BIT,k.NEAREST):or?k.copyTexSubImage3D(Oe,ve,ke,ht,Xt+vi,We,Qe,Fe,ye):k.copyTexSubImage2D(Oe,ve,ke,ht,We,Qe,Fe,ye);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else or?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Oe,ve,ke,ht,Xt,Fe,ye,Ce,Ut,bn,Ft.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,ve,ke,ht,Xt,Ft.width,Ft.height,Ce,Ut,Ft.data):k.texSubImage3D(Oe,ve,ke,ht,Xt,Fe,ye,Ce,Ut,bn,Ft):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ve,ke,ht,Fe,ye,Ut,bn,Ft.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ve,ke,ht,Ft.width,Ft.height,Ut,Ft.data):k.texSubImage2D(k.TEXTURE_2D,ve,ke,ht,Fe,ye,Ut,bn,Ft);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Pn),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,ar),fe.pixelStorei(k.UNPACK_SKIP_ROWS,wn),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,$h),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Oe),fe.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){V=0,F=0,O=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Lf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B2=new Ci(-1,1,1,-1,0,1),s0=class extends tt{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},z2=new s0,Nf=class{constructor(e){this._mesh=new Bt(z2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wo=class i extends Lf{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,a,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ht(r,a,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ht(r,a,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=yv;this.highPassUniforms=vo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vo.clone(Df.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:Df.vertexShader,fragmentShader:Df.fragmentShader,premultipliedAlpha:!0,blending:Ks,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new Nf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};wo.BlurDirectionX=new Q(1,0);wo.BlurDirectionY=new Q(0,1);var k2=document.querySelector("#paper"),Mn=new wh({canvas:k2,powerPreference:"high-performance",antialias:!1});Mn.outputColorSpace=zs;Mn.autoClear=!1;var mn=new Ir,Qt=new $t(22,1,1,400);function V2(i=512){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=5,s=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="rgb(128,128,0)",t.fillRect(0,0,i,i);let r=l=>{for(let c of[0,-i,i])for(let h of[0,-i,i])t.save(),t.translate(c,h),l(),t.restore()};for(let l=0;l<130;l++){let[c,h,u,d]=[s()*i,s()*i,20+s()*60,s()>.5?255:0];r(()=>{let f=t.createRadialGradient(c,h,0,c,h,u);f.addColorStop(0,`rgba(${d},128,0,.10)`),f.addColorStop(1,`rgba(${d},128,0,0)`),t.fillStyle=f,t.fillRect(c-u,h-u,u*2,u*2)})}t.lineCap="round";for(let l=0;l<2600;l++){let[c,h,u,d,f]=[s()*i,s()*i,s()*6.3,6+s()*26,(s()-.5)*14],p=s()>.45?255:0;t.strokeStyle=`rgba(${p},${p},0,${.05+s()*.13})`,t.lineWidth=.6+s()*1.1;let[_,g]=[Math.cos(u),Math.sin(u)],m=()=>{t.beginPath(),t.moveTo(c,h),t.quadraticCurveTo(c+_*d*.5-g*f,h+g*d*.5+_*f,c+_*d,h+g*d),t.stroke()};c<34||h<34||c>i-34||h>i-34?r(m):m()}let{data:a}=t.getImageData(0,0,i,i);for(let l=0;l<a.length;l+=4){let c=(s()-.5)*34;a[l]+=c*.5,a[l+1]+=c}let o=new _n(new Uint8Array(a.buffer),i,i);return o.wrapS=o.wrapT=Bs,o.magFilter=Ot,o.minFilter=di,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var a0=new Ht(4,4,{type:cn,format:qr,minFilter:Et,magFilter:Et,generateMipmaps:!1}),Th=7,Sn={time:{value:0},beat:{value:0},fibre:{value:V2()},shadowMap:{value:a0.texture},shadowAt:{value:new Ke},shadowUnit:{value:new Q(1,1)},lamp:{value:new I(0,0,30)},key:{value:new xe(1,1,1)},fill:{value:new xe(.4,.3,.5)},skyKey:{value:new xe(1,1,1)},rings:{value:Array.from({length:Th},()=>new mt(0,0,0,0))},ringWide:{value:.13},heart:{value:new mt(0,0,0,1)}},Mv=`
uniform float time, ringWide, beat;
uniform vec4 rings[${Th}];
uniform vec4 heart;
float ringOf(vec2 p, out vec2 slope){
  float sum = 0.; slope = vec2(0.);
  for (int i = 0; i < ${Th}; i++) {
    if (rings[i].w < .002) continue;
    vec2 v = p - rings[i].xy; float d = length(v) + 1e-4;
    float w = ringWide * (1. + rings[i].z * .06);
    float x = (d - rings[i].z) / w;
    float e = exp(-x * x) * rings[i].w;
    sum += e; slope += v / d * (-2. * x * e);
  }
  return sum;
}`,G2=`
precision highp float;
uniform sampler2D fibre, shadowMap;
uniform mat4 shadowAt;
uniform vec2 shadowUnit;
uniform vec3 lamp, key, fill, skyKey;
varying vec3 P, N, A;
varying vec4 E; // x: shines by itself, y: number of the sheet, z: how much light falls through, w: free
varying vec2 L; // the place on a small thing
${Mv}
#ifdef DEPTH
void main(){
  #ifdef CUT
  CUT
  #endif
  gl_FragColor = vec4(P.z, 0., 0., 1.);
}
#else
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Looks around a point in a spiral. Each look is turned on by the golden angle: a multiplication and no sine.
const mat2 GOLDEN = mat2(-.737369, .675490, -.675490, -.737369);
float dark(vec2 at){ return texture2D(shadowMap, at).r; }
float litBy(vec3 p){
  vec4 q = shadowAt * vec4(p, 1.);
  vec2 at = q.xy / q.w * .5 + .5;
  vec2 unit = shadowUnit / (lamp.z - p.z);
  float turn = dither(gl_FragCoord.xy) * 6.2832;
  float over = 0., n = 0.;
  vec2 to = vec2(cos(turn), sin(turn));
  for (int i = 0; i < 7; i++) {
    float z = dark(at + to * sqrt((float(i) + .5) / 7.) * unit * .42);
    if (z > p.z + .045) { over += z; n += 1.; }
    to = GOLDEN * to;
  }
  if (n < .5) return 1.;
  float gap = over / n - p.z;
  float wide = clamp(gap * .085, .012, .8);
  // Deep inside a narrow shadow there is nothing left to look for.
  if (n > 6.5 && wide < .3) return 0.;
  float light = 0.;
  to = vec2(cos(turn + 1.), sin(turn + 1.));
  for (int i = 0; i < 10; i++) {
    light += step(dark(at + to * sqrt((float(i) + .5) / 10.) * unit * wide), p.z + .045);
    to = GOLDEN * to;
  }
  return light / 10.;
}
// The table under the stage throws light back from below. A sheet that stands in front keeps it away: that is the soft dark over every ridge.
float openTo(vec3 p){
  float turn = dither(gl_FragCoord.yx + 7.);
  float open = 0.;
  // A straight way stays straight for the lamp: where it begins and where it goes is worked out once.
  vec3 q0 = (shadowAt * vec4(p - vec3(0., .02, 0.), 1.)).xyw, up = (shadowAt * vec4(0., -.30, 1., 0.)).xyw, aside = shadowAt[0].xyw * .7;
  for (int i = 0; i < 7; i++) {
    float k = (float(i) + turn) / 7.;
    float high = .06 + k * k * 4.2;
    float side = fract(float(i) * .618 + turn) - .5;
    vec3 q = q0 + (up + aside * side) * high;
    open += step(dark(q.xy / q.z * .5 + .5), p.z + high + .03);
  }
  return open / 7.;
}
void main(){
  #ifdef CUT
  CUT
  #endif
  // The grain is as fine as the eye is close: two sizes of the same fibres, and the one that fits is shown.
  float zoom = log2(.0125 / max(length(fwidth(P.xy)) * .7, 1e-6));
  float size = .235 * exp2(floor(zoom)), part = smoothstep(.25, .75, fract(zoom));
  vec2 own = vec2(E.y * .377, E.y * .219), up = vec2(-.6, .8) * .0036;
  vec2 at1 = P.xy * size + own, at2 = at1 * 2. + .37;
  vec4 near = mix(texture2D(fibre, at1), texture2D(fibre, at2), part);
  float bump = near.g - mix(texture2D(fibre, at1 + up).g, texture2D(fibre, at2 + up).g, part);
  // No sheet lies quite flat.
  vec2 bow = vec2(sin(P.x * .31 + E.y * 2.1 + P.y * .23), cos(P.y * .37 + E.y * 1.3 - P.x * .17)) * .075;
  vec2 slope; float ring = ringOf(P.xy, slope);
  vec3 n = normalize(normalize(N) + vec3(bow - slope * 1.25, 0.));
  vec3 to = normalize(lamp - P);
  float face = dot(n, to);
  float light = litBy(P);
  float open = openTo(P);
  light *= .45 + .55 * open;
  vec3 paper = A * (1. + (near.r - .5) * .42);
  float warm = clamp(face * 1.12 - .06, 0., 1.4) * (1. + bump * 1.7);
  vec3 c = paper * ((E.z > .6 ? skyKey : key) * light * warm + fill * (.2 + .8 * open) * (.9 - .2 * n.y + bump * .8));
  // The sky behind her shines through the sheets that hang near it.
  float close = heart.z / (heart.z + length(P.xy - heart.xy));
  c += paper * vec3(1., .55, .42) * E.z * close * close * heart.w * (.8 + .5 * (near.r - .5));
  c += (paper * .55 + vec3(.30, .16, .12)) * ring * .62 * (key.r * .7 + .12);
  c = mix(c, A * (1. + (near.r - .5) * .22), E.x);
  #ifdef SHINE
  SHINE
  #endif
  gl_FragColor = vec4(c, 1.);
}
#endif`,H2=`
attribute vec3 tint; attribute vec4 extra;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`;function Wn({vertex:i=H2,cut:e,shine:t,uniforms:n={},side:s=Jn}={}){let r=o=>{let l={};return o&&(l.DEPTH=""),new Kt({side:s,uniforms:{...Sn,...n},vertexShader:`varying vec3 P, N, A; varying vec4 E; varying vec2 L;
${Mv}
${i}`,fragmentShader:Object.keys(l).map(h=>`#define ${h}
`).join("")+G2.replace(`#ifdef CUT
  CUT
  #endif`,e??"").replace(`#ifdef CUT
  CUT
  #endif`,e??"").replace(`#ifdef SHINE
  SHINE
  #endif`,t??"")})},a=r(!1);return a.userData.depth=r(!0),a}var Eh=Wn();function Sv(i){let e=new Yi(2,2),t=new zr;t.index=e.index,t.setAttribute("position",e.attributes.position);let n=new ci(new Float32Array(i*4),4).setUsage(vh),s=new ci(new Float32Array(i*4),4).setUsage(vh);t.setAttribute("at",n),t.setAttribute("is",s),t.instanceCount=i;let r=new Bt(t,new Kt({transparent:!0,blending:Ks,depthWrite:!1,vertexShader:`attribute vec4 at, is; varying vec2 q; varying vec3 c;
void main(){ q = position.xy; c = is.rgb * is.a; vec3 p = at.xyz + vec3(position.xy * at.w, 0.); gl_Position = is.a < .003 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:"varying vec2 q; varying vec3 c; void main(){ float d = length(q); float g = max(0., 1. - d); g = g * g * (.35 + .65 * g) + .5 * exp(-d * d * 34.); gl_FragColor = vec4(c * g, 1.); }"}));return r.frustumCulled=!1,r.userData.isLight=r.userData.isHigh=!0,mn.add(r),{mesh:r,set(a,o,l,c,h,u,d,f,p){n.array.set([o,l,c,h],a*4),s.array.set([u,d,f,p],a*4),n.needsUpdate=s.needsUpdate=!0}}}var r0=new Bt(new Yi(2,2));r0.frustumCulled=!1;var W2=new Ci(-1,1,1,-1,0,1),Ah=new Ht(4,4,{type:cn,samples:4}),Uf=new wo(new Q(4,4),.2,.5,1);Uf.needsSwap=!1;var o0=new Kt({depthTest:!1,depthWrite:!1,uniforms:{picture:{value:Ah.texture},time:Sn.time,dim:{value:1},wide:{value:1}},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 q; uniform sampler2D picture; uniform float time, dim, wide;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(picture, q).rgb * dim;
  vec2 v = (q - .5) * vec2(min(wide, 1.25), min(1. / wide, 1.25));
  c *= 1. - .62 * smoothstep(.28, .95, length(v));
  // Only what is brighter than paper bends towards white.
  float most = max(c.r, max(c.g, c.b));
  if (most > .72) c *= (.72 + .28 * (1. - exp(-(most - .72) / .28 * .7))) / most * mix(1., 1.02, .5);
  c = mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  c += (hash(gl_FragCoord.xy + fract(time) * 71.) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}`}),bv=o0.uniforms.dim,wv=i=>Uf.strength=i,Ni=new $t;Ni.matrixAutoUpdate=!1;var pi=[];mn.add(Ni);function Tv({W:i,H:e,ratio:t}){Mn.setPixelRatio(t),Mn.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Ah.samples=t>1.4?2:4,Ah.setSize(n,s),Uf.setSize(n/3,s/3);let r=Math.min(2048,Math.max(n,s)*1.35);a0.setSize(Math.round(i>e?r:r*i/e),Math.round(i>e?r*e/i:r)),o0.uniforms.wide.value=i/e,Qt.aspect=i/e}function Av({depth:i=-5,near:e=1,reach:t=90,room:n=100,front:s=0}={}){Qt.updateProjectionMatrix(),Qt.updateMatrixWorld();let r=Qt.position,a=r.z-i,[o,l]=[-.2*a,.27*a];Sn.lamp.value.set(r.x+o,r.y+l,r.z);let c=Math.tan(Qt.fov*Math.PI/360),[h,u]=[c*Qt.aspect*1.22,c*1.22],[d,f]=[-o/a,-l/a],p=Ni.projectionMatrix,_=Math.max(e,a-n),g=a+t*.8,m=Math.max(a*.4,r.z-s),y=Math.min(d-h,-h/1.22*1.05-o/g),b=Math.max(f+u,u/1.22*1.05-l/g),M=Math.max(d+h,h/1.22*1.05-o/m),w=Math.min(f-u,-u/1.22*1.05-l/m);p.makePerspective(y*_,M*_,b*_,w*_,_,t+a),Ni.projectionMatrixInverse.copy(p).invert(),Ni.matrixWorld.makeTranslation(Sn.lamp.value.x,Sn.lamp.value.y,Sn.lamp.value.z),Ni.matrixWorldInverse.copy(Ni.matrixWorld).invert(),Ni.matrix.copy(Ni.matrixWorld),Sn.shadowAt.value.multiplyMatrices(p,Ni.matrixWorldInverse),Sn.shadowUnit.value.set(1/(M-y),1/(b-w)),pi.length=0,mn.traverseVisible(v=>v.isMesh&&pi.push(v,v.material));for(let v=0;v<pi.length;v+=2)pi[v].userData.isLight||(pi[v].material=pi[v+1].userData.depth),pi[v].visible=!pi[v].userData.isHigh;Mn.setRenderTarget(a0),Mn.setClearColor(new xe(-60,0,0),1),Mn.clear(),Mn.render(mn,Ni);for(let v=0;v<pi.length;v+=2)pi[v].material=pi[v+1],pi[v].visible=!0;Mn.setRenderTarget(Ah),Mn.setClearColor(0,1),Mn.clear(),Mn.render(mn,Qt),Uf.render(Mn,null,Ah,0,!1),Mn.setRenderTarget(null),r0.material=o0,Mn.render(r0,W2)}var X2=new De.Color,Ev={night:"#1d0f28",plum:"#3c1b41",wine:"#5b2450",mauve:"#7c4a80",lilac:"#a57cb8",pale:"#cbacd6",grey:"#cdbfc3",rose:"#e79aa8",coral:"#f4745f",ember:"#d64b46",peach:"#ffb18c",cream:"#fff0d6",gold:"#e3a233",brown:"#6d3b27",dark:"#2a1326",white:"#fff8ee"},mi=i=>X2.set(Ev[i]??i).clone();function l0(i,e,t=[0,0,0,0],n,s=.2){let r=i.attributes.position.count,[a,o]=[new Float32Array(r*3),new Float32Array(r*4)],l=mi(e),{array:c}=i.attributes.position,h=i.attributes.normal?.array;for(let u=0;u<r;u++){let d=n?n(c[u*3],c[u*3+1]):1,f=h&&h[u*3+2]<.95?s:0;a.set([l.r,l.g,l.b].map(p=>p*d*(1-f)+.92*f),u*3),o.set(t,u*4)}return i.setAttribute("tint",new De.BufferAttribute(a,3)),i.setAttribute("extra",new De.BufferAttribute(o,4)),i.attributes.uv||i.setAttribute("uv",new De.BufferAttribute(new Float32Array(r*2),2)),i}function q2(i){let e=new De.Shape,t=i.trim().match(/[MLQCZ]|-?[\d.]+/g),n=0,s,r=()=>Number(t[n++]);for(;n<t.length;){if(/[MLQCZ]/.test(t[n])&&(s=t[n++]),s==="Z"){e.closePath();continue}s==="M"?(e.moveTo(r(),r()),s="L"):s==="L"?e.lineTo(r(),r()):s==="Q"?e.quadraticCurveTo(r(),r(),r(),r()):e.bezierCurveTo(r(),r(),r(),r(),r(),r())}return e}var gt=(i,e,t,n=t)=>{let s=new De.Shape;return s.absellipse(i,e,t,n,0,Math.PI*2),s};function ne(i,e,{z:t=0,thick:n=.03,edge:s=.01,fine:r=10,sheet:a=0,shines:o=0,through:l=0,free:c=0,shade:h,map:u,white:d}={}){let f=new De.ExtrudeGeometry(typeof i=="string"?q2(i):i,{depth:n,bevelEnabled:s>0,bevelSize:s,bevelOffset:-s,bevelThickness:s,bevelSegments:1,curveSegments:r,steps:1});f.translate(0,0,t-n);let[p,_]=[f.attributes.position.array,f.attributes.normal.array],[g,m]=[[],[]];for(let M=0;M<p.length;M+=9)if(!(_[M+2]<-.3))for(let w=M;w<M+9;w++)g.push(p[w]),m.push(_[w]);let y=new De.BufferGeometry;y.setAttribute("position",new De.BufferAttribute(new Float32Array(g),3)),y.setAttribute("normal",new De.BufferAttribute(new Float32Array(m),3));let b=new Float32Array(g.length/3*2);if(u)for(let M=0;M<b.length/2;M++)b.set(u(g[M*3],g[M*3+1]),M*2);return y.setAttribute("uv",new De.BufferAttribute(b,2)),l0(y,e,[o,a,l,c],h,d)}function Xn(i){let e=new De.BufferGeometry;for(let[t,n]of[["position",3],["normal",3],["uv",2],["tint",3],["extra",4]]){let s=i.reduce((o,l)=>o+l.attributes[t].array.length,0),r=new Float32Array(s),a=0;for(let o of i)r.set(o.attributes[t].array,a),a+=o.attributes[t].array.length;e.setAttribute(t,new De.BufferAttribute(r,n))}return e}var To=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};var Eo=12,gn=4,$2=[["plum","wine"],["wine","mauve"],["coral","ember"],["lilac","mauve"],["mauve","wine"],["ember","wine"],["wine","plum"],["lilac","mauve"],["coral","ember"],["mauve","wine"],["wine","plum"],["plum","plum"]],Qn=i=>i<gn?-3.2*i:4.6*(i-gn+1);function Yr(i,e){let[t,n,s]=[i*2.37+1.1,i*4.11,i*1.73+2];return(.52+i%3*.09)*(Math.sin(e*.36+t)*.62+Math.sin(e*.83+n)*.3+Math.sin(e*1.9+s)*.1)+Math.abs(Math.sin(e*.19+t*1.7))**3*.7*(i<gn?1:.7)}var Rh=(i,e,t=1)=>Yr(i,e)-.5*t-.24*t*Math.sin(e*(.7-.13*t)+i*3.1+t)-.1*Math.sin(e*1.7+i+t*2);function Ao(i,{from:e,to:t,step:n=.14,bottom:s=-26,z:r=0,thick:a=.05,edge:o=.034,ink:l,sheet:c=0,through:h=0,shade:u}){let d=Math.ceil((t-e)/n),[f,p,_]=[[],[],[]];for(let m=0;m<=d;m++){let y=e+(t-e)*m/d,b=i(y),M=(i(y+.03)-i(y-.03))/.06,w=Math.hypot(M,1),[v,x]=[-M/w,1/w];if(f.push(y,b,r-a,y,b,r-o*.7,y,b,r-o*.7,y-v*o,b-x*o,r,y-v*o,b-x*o,r,y,s,r),p.push(v,x,0,v,x,0,v*.75,x*.75,.66,v*.75,x*.75,.66,0,0,1,0,0,1),m<d)for(let S of[0,2,4]){let[R,E]=[m*6+S,(m+1)*6+S];_.push(R,R+1,E,E,R+1,E+1)}}let g=new De.BufferGeometry;return g.setAttribute("position",new De.BufferAttribute(new Float32Array(f),3)),g.setAttribute("normal",new De.BufferAttribute(new Float32Array(p),3)),g.setIndex(_),l0(g.toNonIndexed(),l,[0,c,h,0],u)}function h0(i,e,t,n,s,r,a,o){let l=f=>f.replace(/-?[\d.]+/g,p=>(Number(p)*e).toFixed(4)),c=["M 0 .32 C -.5 .3 -.5 1.02 0 1.12 C .5 1.02 .5 .3 0 .32 Z","M -.34 .2 L 0 1.35 L .34 .2 Z","M 0 .16 C -.26 .3 -.2 1.1 0 1.5 C .2 1.1 .26 .3 0 .16 Z"][i],h=["M 0 .32 C .5 .3 .5 1.02 0 1.12 Z","M 0 .2 L 0 1.35 L .34 .2 Z","M 0 .16 C .26 .3 .2 1.1 0 1.5 Z"][i],u=[ne(l("M -.035 -.3 L -.025 .8 L .025 .8 L .035 -.3 Z"),"dark",{z:.01,edge:0,thick:.02,fine:2}),ne(l(c),t,{z:.05,thick:.03,edge:.012,fine:7,sheet:o}),ne(l(h),n,{z:.085,thick:.02,edge:.008,fine:7,sheet:o})],d=Xn(u);return d.rotateZ(o*.05),d.translate(s,r,a),d}function Rv(i=()=>!0){let e=[];for(let n=0;n<Eo;n++){let s=To(n*91+5),[r,a]=$2[n],o=n<gn?46:34,l=[],c=n<gn?.11:.16;l.push(Ao(p=>Yr(n,p),{from:-o,to:o,step:c,ink:r,sheet:n*3,shade:(p,_)=>.8+.2*Math.min(1,Math.max(0,(_+2.4)/2.4))}));let h=p=>_=>Rh(n,_,p),u=mi(r).lerp(mi(a),.45);l.push(Ao(h(1),{from:-o,to:o,step:c,z:.42,ink:`#${u.getHexString()}`,sheet:n*3+1,shade:(p,_)=>.8+.2*Math.min(1,Math.max(0,(_+2.8)/2))})),l.push(Ao(h(2.05),{from:-o,to:o,step:c,z:.84,ink:a,sheet:n*3+2,shade:(p,_)=>.72+.28*Math.min(1,Math.max(0,(_+3.2)/2))}));let d=[["rose","coral"],["lilac","mauve"],["grey","pale"],["mauve","wine"],["ember","wine"]].filter(([p])=>p!==r);for(let p=-o+1;p<o-1;p+=1.1+s()*3.4){let _=s()>.6?3:s()>.4?2:1;for(let g=0;g<_;g++){let m=p+g*.34+s()*.1,[y,b]=d[Math.floor(s()*d.length)],M=s()>.55,[w,v,x]=[Math.floor(s()*3),.4+s()**2*.75,(s()-.5)*3];if(!i(n,m,M))continue;let S=M?h(1)(m):Yr(n,m);l.push(h0(w,v,y,b,m,S-.16,M?.2:-.14-.2*(g%2),x))}}let f=new De.Mesh(Xn(l),Eh);f.frustumCulled=!1,f.position.z=Qn(n),f.renderOrder=-Qn(n),mn.add(f),e.push({mesh:f,y:0,rise:n<gn?1:0})}let t=[["pale",1.5,.23,-11.4],["grey",1.9,.17,-12.8]].map(([n,s,r,a],o)=>{let l=h=>s*(1-Math.abs(((h*r+o*.37)%1+1)%1*2-1))**1.25*(.7+.3*Math.sin(h*.31+o))*1.6+.12*Math.sin(h*1.3+o),c=new De.Mesh(Xn([Ao(l,{from:-70,to:70,step:.16,ink:n,sheet:50+o,through:.9}),Ao(h=>l(h)-.5-.35*Math.sin(h*.9+o*2)-.12*Math.sin(h*2.3),{from:-70,to:70,step:.2,z:.4,ink:o?"pale":"lilac",sheet:53+o,through:.5})]),Eh);return c.frustumCulled=!1,c.position.z=a,c.renderOrder=60+o,mn.add(c),c});return{rows:e,peaks:t}}var c0=["plum","wine","mauve","lilac","pale","rose","coral","peach","cream"];function Cv(){let i=c0.map((t,n)=>{let r=[0,0,1],[a,o]=[[],[]];for(let f=0;f<=320;f++)for(let p=0;p<4;p++)a.push(f/320*Math.PI*2,p,r[Math.min(2,p)]);for(let f=0;f<320;f++)for(let p=0;p<3;p++){let[_,g]=[f*4+p,(f+1)*4+p];o.push(_,g,_+1,g,g+1,_+1)}let l=new De.BufferGeometry;l.setAttribute("position",new De.BufferAttribute(new Float32Array(a),3)),l.setIndex(o);let c={hole:{value:3},own:{value:n},tint:{value:mi(t)},wild:{value:1}},h=n===c0.length-1,u=Wn({uniforms:c,vertex:`uniform float hole, own, wild; uniform vec3 tint;
void main(){
  float a = position.x, j = position.y;
  float turn = time * .02 * (mod(own, 2.) * 2. - 1.);
  float wave = sin(a * 3. + own * 1.7 + turn) * .055 + sin(a * 5. - own * 2.3 - turn * 1.4) * .035 + sin(a * 8. + own * 4.1) * .02 + sin(a * 13. + own * 2.9 + turn) * .009;
  float R = hole * (1. + wave * wild);
  vec2 way = vec2(cos(a), sin(a));
  vec2 slope; R += ringOf(heart.xy + way * R, slope) * (.24 + hole * .075);
  float thick = .06, edge = .03;
  if (hole < .03) { R = 0.; edge = 0.; } // shut
  float r = j < .5 ? R : j < 1.5 ? R : j < 2.5 ? R + edge : 260.;
  P = vec3(heart.xy + way * r, ${(-14.2-n*.95).toFixed(2)} + (j < .5 ? -thick : j < 1.5 ? -edge : 0.));
  N = j < 1.5 ? normalize(vec3(-way, .5)) : vec3(0., 0., 1.);
  A = tint; E = vec4(0., 60. + own, ${h?"2.2":"1.15"}, 0.); L = way * r;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`});u.userData.depth.uniforms=u.uniforms;let d=new De.Mesh(l,u);return d.frustumCulled=!1,d.renderOrder=70+n,mn.add(d),{uniforms:c,mesh:d}}),e=new De.Mesh(new De.PlaneGeometry(600,400),Wn({vertex:"void main(){ P = vec3(position.xy + heart.xy, -24.5); N = vec3(0., 0., 1.); A = vec3(1., .86, .66); E = vec4(1., 70., 0., 0.); L = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }",shine:"float d = length(L); c = vec3(1.0, .80, .56) * (.12 + .95 * heart.w) * (.78 + .22 * exp(-d * d * .05)) * (1. + (near.r - .5) * .18);"}));return e.frustumCulled=!1,e.renderOrder=90,mn.add(e),{set(t,n,s,r){Sn.heart.value.set(n,s,1.6+t*3.4,r),i.forEach(({uniforms:a},o)=>{let l=c0.length-1-o;a.hole.value=Math.min(1,t*9)*.12+(.5+l*.2)*Math.min(1,t*2)*.35+t*(.75+l*.78+l*l*.035)})}}}var Pv={value:1},vs=Wn({uniforms:{seen:Pv},vertex:`attribute vec3 tint; attribute vec4 extra; uniform float seen;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * seen; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`}),jt=(i,e,t=Eh)=>{let n=new De.Mesh(Xn(i),t);return n.frustumCulled=!1,e?.add(n),n},ts=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`,Ro=(i,e,t,n,s,r)=>{let a=Math.atan2(n-e,t-i),[o,l]=[Math.cos(a+Math.PI/2),Math.sin(a+Math.PI/2)],c=new De.Shape;return c.moveTo(i+o*s,e+l*s),c.absarc(i,e,s,a+Math.PI/2,a+Math.PI*1.5,!1),c.lineTo(t-o*r,n-l*r),c.absarc(t,n,r,a-Math.PI/2,a+Math.PI/2,!1),c},u0="#7a4229",Ff="#5d2f20",Of="#9a5a36",d0="#e0a132",Iv="#b9761f",Co="#f2c56a",Y2="#d8402f";function Lv(){let i=new De.Group,e={edge:.035,thick:.1,white:.12},t=new De.Group,n=new De.Group,s=new De.Group,r=(v,x)=>{let S=x?Ff:u0,R=[ne(Ro(-1.1,.35,-2.55,1.25,.24,.17),S,{z:v+.02,...e})];R.push(ne(Ro(-2.5,1.22,-2.95,1.62,.18,.24),S,{z:v+.04,...e}));for(let[P,N,D]of[[-3.62,1.72,.075],[-3.56,1.98,.08],[-3.4,2.2,.08],[-3.14,2.32,.075]])R.push(ne(Ro(-2.98,1.66,P,N,.1,D),S,{z:v+.05,edge:.02,thick:.08,fine:5}));R.push(ne(Ro(-2.9,1.5,-3.2,1.24,.11,.08),x?S:Of,{z:v+.1,edge:.02,thick:.06,fine:5}));for(let[P,N]of[[0,Co],[1,"coral"],[2,Co]])R.push(ne(Ro(-2.2-P*.12,.72+P*.075,-2.34-P*.12,1.36+P*.05-.02,.055,.055),N,{z:v+.12,edge:.015,thick:.06,fine:4}));return R.push(ne("M .3 .42 C -.5 .62 -1.2 .72 -1.85 1.08 C -2.05 .3 -1.95 -.7 -1.6 -1.55 C -1.2 -1.05 -.5 -.85 .1 -.85 C .85 -.7 .95 .35 .3 .42 Z",x?Iv:d0,{z:v+.18,...e})),R.push(ne("M -1.72 1.0 C -1.95 .3 -1.86 -.65 -1.56 -1.36 L -1.38 -1.14 C -1.62 -.5 -1.68 .3 -1.5 .9 Z",x?"wine":"ember",{z:v+.22,edge:.02,thick:.05})),R};jt(r(-.55,!0),t,vs),t.position.set(.55,6.75,0),i.add(t);let a=[ne("M -.95 7.05 C -1.2 6.2 -.72 5.8 -.85 5.2 C -1.2 3.6 -2.5 1.6 -3.1 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 C .8 5.9 1.3 6.4 1.15 7.0 Q .1 7.6 -.95 7.05 Z",d0,{z:0,...e}),ne("M .35 5.2 C .9 3.4 1.5 1.6 1.7 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 Z",Iv,{z:.09,...e}),ne("M -.55 5.2 C -.7 3.6 -1.3 1.6 -1.6 -.6 L -.2 -.6 C -.15 1.6 -.2 3.6 -.1 5.2 Z",Co,{z:.07,...e}),ne("M -.93 5.55 Q 0 5.2 .98 5.55 L 1.0 5.05 Q 0 4.7 -.95 5.05 Z","ember",{z:.2,...e}),ne("M .5 5.2 C .95 4.4 .9 3.6 1.25 2.7 L .78 2.85 C .6 3.6 .55 4.4 .28 5.05 Z","coral",{z:.25,...e}),ne("M -1.0 7.02 C -.6 6.35 .7 6.3 1.2 6.98 C .9 7.35 .5 7.45 .1 7.45 C -.3 7.45 -.7 7.35 -1.0 7.02 Z","coral",{z:.12,...e})];for(let v=0;v<15;v++){let x=-2.62+v*.42;a.push(ne(`M ${x} .3 L ${x+.21} .8 L ${x+.42} .3 Z`,v%2?"wine":"ember",{z:.16,edge:.02,thick:.04,fine:2})),v%2&&v<13&&a.push(ne(gt(x+.2,1.25,.1),"cream",{z:.16,edge:.015,thick:.04,fine:6}))}jt(a,i,vs);let o=[ne("M -.3 6.95 C -.22 7.4 -.3 7.7 -.35 8.1 L .55 8.1 C .5 7.7 .6 7.3 .72 6.95 Q .2 6.55 -.3 6.95 Z",Ff,{z:.2,...e})];for(let[v,x,S]of[[7.12,.62,Co],[6.98,.72,"cream"],[6.82,.82,"ember"]])for(let R=0;R<9;R++){let E=Math.PI*(1.12+R/8*.76);o.push(ne(gt(.2+Math.cos(E)*x,v+.42+Math.sin(E)*x*.72,.062),S,{z:.3,edge:.015,thick:.05,fine:5}))}jt(o,i,vs);let l={edge:.03,thick:.08,white:.05},c=[ne("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .3 7.42 -.25 7.22 -.5 7.3 C -.85 7.4 -1.02 7.85 -1.0 8.15 C -1.06 8.3 -1.02 8.42 -.98 8.5 C -1.02 8.9 -.9 9.3 -.5 9.5 C -.1 9.7 .3 9.5 .5 9.2 Z",u0,{z:.42,fine:14,...l}),ne("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .42 7.55 .1 7.36 -.18 7.29 C .3 7.75 .42 8.5 .2 9.3 Z",Ff,{z:.45,edge:.015,thick:.03,white:0}),ne(gt(.74,8.3,.17,.24),u0,{z:.5,...l}),ne(gt(.76,8.29,.08,.13),Ff,{z:.53,edge:.01,thick:.03,white:0}),ne("M -.88 8.52 Q -.74 8.38 -.58 8.5 Q -.74 8.44 -.88 8.52 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.34 8.5 Q -.12 8.32 .12 8.48 Q -.1 8.4 -.34 8.5 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.36 8.52 Q -.12 8.72 .14 8.5 Q -.1 8.34 -.36 8.52 Z",Of,{z:.485,edge:.01,thick:.03,white:0}),ne("M -.9 8.54 Q -.74 8.68 -.57 8.52 Q -.74 8.4 -.9 8.54 Z",Of,{z:.485,edge:.01,thick:.03,white:0}),ne("M -.38 8.8 Q -.1 9.0 .24 8.78 Q -.08 8.9 -.38 8.8 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.94 8.84 Q -.76 8.98 -.58 8.84 Q -.76 8.9 -.94 8.84 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.56 8.62 C -.62 8.4 -.8 8.24 -.78 8.14 C -.7 8.04 -.5 8.05 -.42 8.13 C -.42 8.3 -.5 8.45 -.48 8.62 Z",Of,{z:.52,edge:.02,thick:.05,white:0}),ne(gt(-.1,8.12,.2,.14),"#a4523a",{z:.47,edge:.01,thick:.02,white:0})];for(let v of[-.28,-.16,-.02,.09])c.push(ne(Ro(v,8.42,v-.03,8.35,.018,.008),"dark",{z:.51,edge:0,thick:.02,fine:2}));let u=[ne(((v,x,S,R,E,P,N=0)=>{let D=(z,L)=>{let V=N+z/E*Math.PI*2;return`${(v+Math.cos(V)*S*L).toFixed(3)} ${(x+Math.sin(V)*R*L).toFixed(3)}`};return`M ${D(0,1)} ${Array.from({length:E},(z,L)=>`Q ${D(L+.5,1+P)} ${D(L+1,1)}`).join(" ")} Z`})(.62,9.35,1.62,1.5,17,.2),"#2b0f26",{z:.12,fine:8,...l}),ne("M -1.08 8.9 C -1.32 9.7 -.8 10.5 .1 10.72 C 1.1 10.95 1.95 10.3 2.0 9.4 C 2.02 8.8 1.7 8.2 1.2 8.0 C .95 8.2 .92 8.5 .84 8.62 C .5 9.1 -.3 9.3 -1.08 8.9 Z","#431a38",{z:.6,fine:14,...l})];for(let[v,x,S,R]of[[-.72,9.5,.3,"#5a2648"],[-.12,9.82,.36,"#5a2648"],[.6,9.72,.34,"#5a2648"],[1.24,9.3,.33,"#5a2648"],[.28,10.3,.27,"#6d3155"],[1.05,10.02,.28,"#6d3155"],[-.5,10.1,.22,"#6d3155"],[1.42,8.72,.25,"#5a2648"]]){let E=gt(v,x,S);E.holes.push(gt(v+S*.12,x-S*.1,S*.62)),u.push(ne(E,R,{z:.68,edge:.02,thick:.05,white:.03,fine:12}))}for(let v=0;v<6;v++){let x=v/6*Math.PI*2+.3;u.push(ne(gt(.98+Math.cos(x)*.25,9.02+Math.sin(x)*.25,.19),v%2?"coral":Co,{z:.76+v%2*.03,edge:.02,thick:.05,fine:8}))}u.push(ne(gt(.98,9.02,.13),d0,{z:.86,edge:.03,thick:.06,fine:10}));let d=gt(.78,7.55,.34);d.holes.push(gt(.78,7.47,.15));let f=[ne(d,Co,{z:.62,edge:.04,thick:.08,fine:14}),ne(gt(.78,7.96,.06),"cream",{z:.6,edge:.02,thick:.05,fine:6})];jt(c,s,vs),jt(u,s,vs);let p=jt(f,new De.Group,vs);p.geometry.translate(-.78,-8,0),p.position.set(.78,8,0),s.add(p);let _=new De.Group;jt([ne(gt(0,0,.27,.3),Y2,{z:0,edge:.04,thick:.05,fine:14}),ne(gt(0,-.01,.18,.21),"#2a0d14",{z:.07,edge:0,thick:.02,fine:14}),ne("M -.13 .13 Q 0 .23 .13 .13 L .12 .08 Q 0 .13 -.12 .08 Z","white",{z:.09,edge:0,thick:.01,fine:6}),ne(gt(0,-.13,.1,.06),"#b33a3a",{z:.09,edge:0,thick:.01,fine:8})],_,vs),_.position.set(-.55,7.78,.52),s.add(_);let g=[.15,7.6];s.children.forEach(v=>(v.position.x-=g[0],v.position.y-=g[1])),s.position.set(g[0],g[1],0),i.add(s),jt(r(.72,!1),n,vs);let m=new De.Group;jt([ne("M -.36 -.62 L .36 -.62 Q .44 -.62 .44 -.54 L .44 .54 Q .44 .62 .36 .62 L -.36 .62 Q -.44 .62 -.44 .54 L -.44 -.54 Q -.44 -.62 -.36 -.62 Z","night",{z:0,thick:.08,edge:.025,fine:4}),ne(ts(-.35,-.5,.35,.5),"#ffe0a0",{z:.05,thick:.02,edge:0,shines:1,shade:()=>1.3}),ne(gt(-.08,-.17,.12,.09),"ember",{z:.07,thick:.01,edge:0,fine:6,shines:.6}),ne("M -.02 -.16 L -.02 .22 L .2 .13 L .2 .03 L .05 .09 L .05 -.16 Z","ember",{z:.07,thick:.01,edge:0,fine:1,shines:.6})],m,vs),m.position.set(-3.3,1.98,1),m.rotation.z=.32,n.add(m),n.position.set(-.55,6.7,0),i.add(n),i.traverse(v=>(v.frustumCulled=!1,v.renderOrder=-20)),mn.add(i);let y=new De.Group,b=(v,x)=>S=>S<-4.5+v?-30:-.02-x+.05*Math.sin(S*2.1)+(S>1.5?2.3*(1-Math.exp(-((S-1.5)**2)*.05))*Math.exp(-((Math.max(0,S-8)/9)**2))-Math.max(0,S-12)*.5+.14*Math.sin(S*.9)-.12:0)-Math.max(0,-S-2.4+v)**2*.16,M=(v,x,S,R)=>{let E=N=>b(v,v*.5)(N),P=new De.Shape;P.moveTo(-3.2+v,E(-3.2+v)-.25);for(let N=-3.1+v;N<40;N+=.12)P.lineTo(N,E(N));return P.lineTo(40,-26),P.lineTo(3.2+v,-26),P.bezierCurveTo(1.6+v,-9,1.9+v,-3.4,-.6+v,-1.9-v*.6),P.bezierCurveTo(-1.8+v,-1.3-v*.4,-2.7+v,-.9-v*.3,-3.2+v,E(-3.2+v)-.25),ne(P,S,{z:x,thick:.06,edge:.034,sheet:R,fine:14,shade:(N,D)=>.72+.28*Math.min(1,Math.max(0,(D+7)/7))})},w=[[3.1,1.5,"coral","ember",1],[3.75,1,"lilac","mauve",0],[5.6,1.7,"pale","lilac",2],[6.3,1.2,"rose","coral",1],[8.4,1.6,"ember","wine",0],[9.2,1.1,"lilac","mauve",2]].map(([v,x,S,R,E],P)=>h0(E,x,S,R,v,b(0,0)(v)-.4,-.16,P%3-1));return jt([...w,M(0,0,"mauve",81),M(.55,.34,"wine",82),M(1.4,.68,"plum",83)],y),y.children[0].renderOrder=8,mn.add(y),{whole:i,rock:y,seen:Pv,phone(v=new De.Vector3){return m.getWorldPosition(v)},mouth(v=new De.Vector3){return _.getWorldPosition(v)},sing(v,x,S,R){_.scale.set(.62+v*.42-x*.1,.16+v*(.75+x*.55),1),s.rotation.z=-.1*x*v-.03+.035*S,i.rotation.z=.018*S;let E=v*(.25+x*.75);n.rotation.z+=(-.02-E*.62+.05*S-n.rotation.z)*.09,t.rotation.z+=(.34-E*.75-.04*S-t.rotation.z)*.08,p.rotation.z=Math.sin(R*2.6)*.09-S*.12}}}var Io={y:.98,w:.42,h:.46};function Nv(){let i=new De.Group,{y:e,w:t,h:n}=Io,s=v=>{let x=new De.Path;return x.moveTo(-t-v,e-n-v),x.lineTo(-t-v,e+n*.35),x.quadraticCurveTo(-t-v,e+n+v,0,e+n+v),x.quadraticCurveTo(t+v,e+n+v,t+v,e+n*.35),x.lineTo(t+v,e-n-v),x.closePath(),x},r=new De.Shape([[-.78,-.9],[.78,-.9],[.78,1.58],[0,2.25],[-.78,1.58]].map(([v,x])=>new De.Vector2(v,x)));r.holes.push(s(0));let a=new De.Shape(s(.07).getPoints(12));a.holes.push(s(-.005));let o={edge:.012,thick:.05};jt([ne(r,"rose",{z:0,...o,fine:12}),ne(a,"white",{z:.05,...o,fine:12}),ne("M 0 2.42 L -.96 1.6 L -.96 1.4 L 0 2.2 Z","wine",{z:.12,...o}),ne("M 0 2.42 L .96 1.6 L .96 1.4 L 0 2.2 Z","wine",{z:.12,...o,shade:()=>.8}),ne(ts(.34,1.7,.56,2.38),"coral",{z:-.05,...o}),ne(ts(-t-.14,e-n-.13,t+.14,e-n-.04),"white",{z:.17,thick:.14,edge:.012}),ne(ts(-.3,1.72,-.18,1.84),"peach",{z:.04,edge:.01,thick:.03,shines:0})],i);let l=.62,c=new De.Group,h=.62,u=[ne(ts(-h,e-n-.1,h,e+n+.1),"#f6a45e",{z:-.42,thick:.02,edge:0,shines:l,shade:(v,x)=>.62+.75*Math.exp(-((v-.24)**2+(x-e-.02)**2)*6)})];for(let v=0;v<9;v++)for(let x=0;x<8;x++)u.push(ne(gt(-.56+v*.14+x%2*.07,e-.48+x*.14,.018),"#ffd9a0",{z:-.41,thick:.01,edge:0,fine:3,shines:l}));let d="#8a5236";jt([...u,ne(ts(-.7,e+.24,-.2,e+.27),"wine",{z:-.33,thick:.05,edge:.006,shines:.3}),...[["coral",.1,.05],["lilac",.14,.04],["cream",.12,.035],["ember",.09,.05]].map(([v,x,S],R)=>ne(ts(-.42+R*.055,e+.27,-.42+R*.055+S,e+.27+x),v,{z:-.31,thick:.03,edge:.005,shines:.4})),ne(ts(.255,e-.5,.275,e-.02),"dark",{z:-.34,thick:.02,edge:0,shines:.2}),ne(`M .17 ${e-.04} L .36 ${e-.04} L .32 ${e+.13} L .21 ${e+.13} Z`,"#ffe9b8",{z:-.3,thick:.03,edge:.006,shines:1,shade:()=>1.35})],c),i.add(c);let f=new De.Group,p={edge:.009,thick:.03,shines:.32,white:.05};jt([ne("M -.26 -.5 C -.27 -.22 -.17 -.16 -.07 -.13 L .07 -.13 C .17 -.16 .27 -.22 .26 -.5 Z","lilac",{z:-.15,...p}),...[[-.14,-.27],[.1,-.31],[-.02,-.38],[.18,-.4],[-.2,-.42]].map(([v,x])=>ne(`M ${v} ${x+.035} L ${v+.01} ${x+.01} L ${v+.035} ${x} L ${v+.01} ${x-.01} L ${v} ${x-.035} L ${v-.01} ${x-.01} L ${v-.035} ${x} L ${v-.01} ${x+.01} Z`,"cream",{z:-.14,thick:.01,edge:0,shines:.4})),ne("M -.055 -.05 L -.05 -.17 Q 0 -.2 .05 -.17 L .055 -.05 Z","#6f3f29",{z:-.135,...p})],f);let _=new De.Group;jt([ne(gt(-.2,.17,.105),"#23111f",{z:-.17,...p}),ne(gt(.2,.17,.105),"#23111f",{z:-.17,...p}),ne(gt(0,.075,.2,.185),"#23111f",{z:-.14,...p}),ne(gt(-.185,0,.035,.045),d,{z:-.13,...p}),ne(gt(.185,0,.035,.045),d,{z:-.13,...p}),ne("M -.175 .03 C -.185 -.1 -.09 -.17 0 -.17 C .09 -.17 .185 -.1 .175 .03 C .16 .14 .08 .13 0 .1 C -.08 .13 -.16 .14 -.175 .03 Z",d,{z:-.105,...p}),ne(gt(-.105,-.065,.034,.024),"#c9664a",{z:-.095,thick:.01,edge:0,shines:.3}),ne(gt(.105,-.065,.034,.024),"#c9664a",{z:-.095,thick:.01,edge:0,shines:.3}),ne("M -.014 -.02 Q 0 -.055 .018 -.045 Q .012 -.02 .008 0 Z","#6f3f29",{z:-.09,thick:.012,edge:0,shines:.3}),ne(gt(-.075,0,.036,.034),"white",{z:-.092,thick:.012,edge:0,shines:.7}),ne(gt(.075,0,.036,.034),"white",{z:-.092,thick:.012,edge:0,shines:.7}),ne("M -.115 .055 Q -.075 .078 -.038 .058 Q -.075 .066 -.115 .055 Z","#23111f",{z:-.09,thick:.01,edge:0}),ne("M .115 .055 Q .075 .078 .038 .058 Q .075 .066 .115 .055 Z","#23111f",{z:-.09,thick:.01,edge:0})],_);let g=jt([-.075,.075].flatMap(v=>[ne(gt(v,0,.0265),"#1b0b16",{z:-.076,thick:.01,edge:0}),ne(gt(v-.009,.01,.0085),"white",{z:-.068,thick:.006,edge:0,shines:1})]),_),m=jt([-.075,.075].map(v=>ne(gt(v,.001,.039,.037),d,{z:-.064,thick:.01,edge:0,shines:.32})),_),y=jt([ne(gt(0,0,.026,.026),"#7c2430",{z:-.085,thick:.01,edge:0,fine:10})],_);y.position.y=-.105,f.position.set(-.06,e-.02,0),_.position.set(0,.06,0),f.add(_),c.add(f),jt([-.15,.17].map(v=>ne(gt(v-.06,e-n-.02,.05,.036),d,{z:.06,thick:.05,edge:.008,shines:.25})),c),jt([-1,1].map(v=>ne(`M ${v*(t+.06)} ${e+n+.05} L ${v*.12} ${e+n+.05} C ${v*.2} ${e+.2} ${v*.34} ${e+.02} ${v*(t-.02)} ${e-.12} L ${v*(t+.06)} ${e-.12} Z`,"coral",{z:-.06,thick:.02,edge:.01,shines:.18,fine:10})),c);let b=new De.Group;jt([ne(ts(-.003,.05,.003,.4),"wine",{z:-.05,thick:.004,edge:0}),ne("M 0 .085 Q .012 .012 .075 0 Q .012 -.012 0 -.085 Q -.012 -.012 -.075 0 Q -.012 .012 0 .085 Z","#ffd46a",{z:-.045,thick:.02,edge:.006,shines:.8,shade:()=>1.25})],b),b.position.set(-.24,e+.2,0),c.add(b);let M=[-1,1].map(v=>{let x=new De.Group,S=`M 0 ${-n-.03} L 0 ${n*.35} Q 0 ${n+.03} ${-v*t} ${n+.03} L ${-v*t} ${-n-.03} Z`,R=[ne(S,"coral",{z:.02,...o,fine:10})];for(let E=0;E<5;E++){let P=-n+.06+E*.145,[N,D]=v<0?[.06,t-.06]:[-t+.06,-.06];R.push(ne(ts(N,P,D,P+.075),"ember",{z:.045,thick:.02,edge:.01}))}return jt(R,x),x.position.set(v*t,e,.09),i.add(x),{hinge:x,side:v}});i.traverse(v=>(v.frustumCulled=!1,v.renderOrder=-20)),mn.add(i);let w=new De.Vector3;return{whole:i,room:c,star:()=>b.getWorldPosition(w),set({open:v=1,sing:x=0,look:S=[0,0],blink:R=0,sway:E=0,time:P=0,near:N=0}){for(let{hinge:D,side:z}of M)D.rotation.y=z*v*2.55*-1*-1;g.position.set(S[0]*.015,S[1]*.013,0),m.visible=R>.5,y.scale.set(.75+x*.5-N*.1,.22+x*1.2,1),_.rotation.z=E*.06-S[0]*.05,_.position.x=S[0]*.012,b.rotation.z=Math.sin(P*1.3)*.12,c.visible=v>.02}}}var ys=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`,Dv=1,[Po,Ms,Lo,Ch,Bf]=[1.86,.92,3,3,7];function Uv(){let i={value:1},e=Wn({uniforms:{light:i},vertex:`attribute vec3 tint; attribute vec4 extra; uniform float light;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  float inside = step(.5, extra.w);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * mix(1., mix(.16, 1., light), inside); E = vec4(extra.x * mix(.35, 1., light), extra.yz, 0.); L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`}),t={edge:.02,thick:.08},n=(o,l)=>.55+.65*Math.exp(-(o*o*.35+(l-2.7)**2*.5)),s=[ne(ys(-2.3,-1.6,2.3,3.55),"#d9bfc4",{z:0,...t}),...[-2.12,2.12].map(o=>ne(ys(o-.13,-1.6,o+.13,3.5),"cream",{z:.06,...t,thick:.05})),ne("M -2.62 3.4 L -2.15 4.25 L 2.15 4.25 L 2.62 3.4 Z","ember",{z:.2,...t}),ne(ys(-2.7,3.28,2.7,3.46),"gold",{z:.26,...t}),ne(ys(1.2,4.1,1.55,4.75),"coral",{z:-.05,...t}),ne(ys(-Po-.13,Ms-.13,Po+.13,Lo+.13),"white",{z:.09,...t}),ne(ys(-Po,Ms,Po,Lo),"#ff9d4a",{z:.11,thick:.01,edge:0,shines:.92,free:Dv,shade:n}),ne(ys(-2.2,Ms-.24,2.2,Ms-.1),"white",{z:.24,thick:.16,edge:.02}),ne("M -.38 -1.6 L -.38 .1 Q -.38 .5 0 .5 Q .38 .5 .38 .1 L .38 -1.6 Z","wine",{z:.1,...t})];for(let o=0;o<13;o++)s.push(ne(ys(-2.42+o*.4-.07,3.08,-2.42+o*.4+.07,3.3),"gold",{z:.14,edge:.01,thick:.05,shade:()=>.85}));for(let o=1;o<Ch;o++)s.push(ne(ys(-Po,Ms+o*(Lo-Ms)/Ch-.04,Po,Ms+o*(Lo-Ms)/Ch),"brown",{z:.18,thick:.05,edge:.006,shines:.35,free:Dv}));let r=new De.Mesh(Xn(s),e);r.frustumCulled=!1,r.renderOrder=-15;let a=new De.Group;return a.add(r),mn.add(a),{whole:a,light:i,many:Ch*Bf,top:4.3,shelf(o){let[l,c]=[Math.floor(o/Bf),o%Bf],h=a.scale.x,{x:u,y:d,z:f}=a.position;return{x:u+h*((c-(Bf-1)/2)*.5),y:d+h*(Lo-(l+1)*((Lo-Ms)/Ch)+.31),z:f+h*.2}}}}var f0=1,zf=2,p0=3,Ph=4,x0=5,zv=6,m0=7,kv=8,g0=9,kf=10,Vv={x:0,y:.56,w:.27,h:.33},Fv=(i,e,t)=>`M ${-i} ${t-e} L ${-i} ${t+e*.45} Q ${-i} ${t+e} 0 ${t+e} Q ${i} ${t+e} ${i} ${t+e*.45} L ${i} ${t-e} Z`,Ih=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`;function Z2(i,e){let[t,n,s]=[[.5,.98,1.42],[.41,1.12,1.72],[.56,.98,1.26]][i],{y:r,w:a,h:o}=Vv,l=e?(f,p,_)=>ne(f,p,{..._,edge:0,fine:3}):ne,c=[l(`M ${-t} -.5 L ${-t} ${n} L 0 ${s} L ${t} ${n} L ${t} -.5 Z`,"white",{z:0,thick:.05,edge:.014,free:f0})],h=.1,u=(s-n)/t,d=f=>`M 0 ${s+.11} L ${f*(t+h)} ${n-u*h+.09} L ${f*(t+h)} ${n-u*h-.05} L 0 ${s-.05} Z`;i===2?c.push(l(`M ${-t-.09} ${n-.06} L ${-t*.7} ${s+.12} L ${t*.7} ${s+.12} L ${t+.09} ${n-.06} Z`,"white",{z:.09,edge:.012,free:zf})):c.push(l(d(-1),"white",{z:.09,edge:.012,free:zf}),l(d(1),"white",{z:.09,edge:.012,free:zf,shade:()=>.82})),c.push(l(Ih(t*.42,n,t*.42+.13,s+.12),"white",{z:-.03,edge:.01,free:f0,shade:()=>.8})),c.push(l(Fv(a+.045,o+.045,r),"white",{z:.035,thick:.03,edge:.01,fine:6})),c.push(l(Fv(a,o,r),"peach",{z:.045,thick:.01,edge:0,fine:6,free:p0,map:(f,p)=>[f/a,(p-r)/o]})),c.push(l(Ih(-.012,r-o,.012,r+o),"white",{z:.066,thick:.015,edge:0}),l(Ih(-a,r+.06,a,r+.084),"white",{z:.066,thick:.015,edge:0})),c.push(l(Ih(-a-.09,r-o-.07,a+.09,r-o-.01),"white",{z:.11,thick:.08,edge:.01}));for(let f of[-1,1]){let p=`M 0 ${r-o} L 0 ${r+o*.45} Q 0 ${r+o*.93} ${-f*a} ${r+o} L ${-f*a} ${r-o} Z`,_=f<0?Ph:x0;c.push(l(p,"white",{z:.02,thick:.03,edge:.01,fine:6,free:_}));for(let g of e?[]:[0,1,2,3]){let m=r-o+.08+g*.125;c.push(l(Ih(...f<0?[.05,m,a-.05,m+.055]:[-a+.05,m,-.05,m+.055]),"white",{z:.036,thick:.012,edge:.008,free:_,shade:()=>.84}))}}return Xn(c)}function J2(){let i=ne,e=[],t="M -.045 .3 L -.05 .02 L -.1 .02 L -.1 -.02 L .03 -.02 L .05 .3 Z";return e.push(i(t,"dark",{z:-.05,thick:.03,edge:0,fine:2,free:kv}),i(t,"dark",{z:0,thick:.03,edge:0,fine:2,free:m0})),e.push(i("M -.1 .72 Q -.16 .45 -.2 .22 Q 0 .16 .2 .22 Q .17 .5 .1 .72 Q 0 .78 -.1 .72 Z","white",{z:.05,thick:.05,edge:.012,fine:4,free:zv})),e.push(i(gt(-.02,.86,.105),"brown",{z:.07,thick:.04,edge:.01,fine:6})),e.push(i("M -.12 .88 Q -.12 1.0 0 1.0 Q .13 1.0 .12 .8 Q .06 .8 .03 .9 Z","dark",{z:.1,thick:.03,edge:.006,fine:5})),e.push(i("M 0 .66 L -.24 .56 L -.25 .5 L 0 .56 Z","white",{z:.12,thick:.03,edge:.008,fine:2,free:kf})),e.push(i("M -.36 .42 L -.16 .42 L -.16 .7 L -.36 .7 Z","cream",{z:.16,thick:.02,edge:.01,fine:2,free:g0})),Xn(e)}var Lh=`
attribute vec3 tint; attribute vec4 extra;
attribute vec4 place, mood; attribute vec3 one, two;`,K2=`${Lh}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  if (part == ${f0}.) A = mix(one, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${zf}.) A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${Ph}. || part == ${x0}.) {
    A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
    float side = part == ${Ph}. ? -1. : 1.;
    float turn = mood.x * 2.62, c = cos(turn), s = sin(turn);
    p = vec3(side * ${Vv.w} + p.x * c + side * p.z * s * -1., p.y, .075 + abs(p.x) * s + p.z * abs(c));
    n = vec3(n.x * c - side * n.z * s * .6, n.y, max(.2, n.z * abs(c)));
  }
  if (part == ${p0}.) E = vec4(1., mood.z, mood.y, 9.);
  if (part != ${p0}.) A *= mix(.62, 1.06, clamp(mood.y, 0., 1.));
  float hit = mood.w;
  p.y *= 1. - hit * .13; p.x *= 1. + hit * .09;
  p.x += p.y * sin(hit * 6.) * .05;
  P = place.xyz + p * place.w; N = n; E.y += mood.z * 7.;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`,Q2=`
if (E.w > 8.) {
  float on = E.z, seed = fract(E.y * 13.7);
  vec2 q = L; q.x += (seed - .5) * .5;
  float lampD = length(q - vec2(.55, .35));
  vec3 room = mix(vec3(1.25, .56, .22), vec3(1.6, 1.02, .5), smoothstep(-1., 1.2, q.y)) + vec3(1.2, .8, .4) * exp(-lampD * lampD * 5.);
  float bob = sin(beat * 3.14159 + seed * 1.3) * .05;
  vec2 h = q - vec2(-.15, -.2 + bob);
  float head = length(h * vec2(1., .9)) - .27;
  float hair = length(h - vec2(.05 * (seed - .5), .14)) - .27 - .06 * step(.5, seed);
  float body = max(length((h + vec2(0., .95)) * vec2(.85, 1.)) - .62, -1.);
  float who = min(min(head, hair), body);
  float mouth = length((h - vec2(-.06, -.09)) * vec2(1., .8)) - .055 - .035 * bob * 10.;
  vec3 shade = mix(vec3(.24, .07, .12), vec3(.40, .13, .14), smoothstep(-.4, .1, h.y));
  room = mix(room, mix(shade, vec3(1.3, .7, .35), 1. - smoothstep(0., .03, mouth)), 1. - smoothstep(0., .03, who));
  c = mix(vec3(.05, .025, .07), room, on) * (.94 + .12 * near.r);
}`,j2=`${Lh}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  float walk = mood.x, phase = mood.y, carries = mood.z;
  if (part == ${zv}. || part == ${kf}.) A = one * tint * (part == ${kf}. ? .85 : 1.);
  if (part == ${m0}. || part == ${kv}.) {
    float a = sin(phase + (part == ${m0}. ? 0. : 3.14159)) * .62 * walk;
    vec2 v = p.xy - vec2(0., .3); p.xy = vec2(0., .3) + mat2(cos(a), sin(a), -sin(a), cos(a)) * v;
  }
  if (part == ${g0}.) { p.xy = mix(vec2(-.26, .5), p.xy, carries); A = vec3(1.5, 1.05, .55); E.x = 1.; if (carries < .02) p *= 0.; }
  if (part == ${kf}. && carries < .02) p.xy = vec2(p.x * .3, p.y - abs(p.x) * .9);
  float hop = abs(sin(phase)) * .06 * walk + mood.w * .13;
  p.y += hop; p.xy += vec2(-p.y * .10 * walk, 0.);
  p.x *= two.x; n.x *= two.x;
  if (part != ${g0}.) A *= two.y;
  P = place.xyz + p * vec3(place.w, place.w, 1.); N = n; 
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`;function Nh(i,e,t){let n=new De.InstancedBufferGeometry;for(let[o,l]of Object.entries(i.attributes))n.setAttribute(o,l);let s=(o,l)=>{let c=new De.InstancedBufferAttribute(new Float32Array(e*l),l).setUsage(De.DynamicDrawUsage);return n.setAttribute(o,c),c},r={place:s("place",4),mood:s("mood",4),one:s("one",3),two:s("two",3)};n.instanceCount=e;let a=new De.Mesh(n,t);return a.frustumCulled=!1,a.renderOrder=-20,mn.add(a),{mesh:a,...r,count:e,used:0}}var eA=["cream","grey","rose","pale","peach","white","lilac"],tA=["rose","lilac","mauve","grey","pale","wine","mauve"],Ov=["ember","wine","coral","plum","mauve","gold"];function Gv(i=760){let e=Wn({vertex:K2,shine:Q2}),t=[0,1,2,3,4,5].map(r=>Nh(Z2(r%3,r>2),r>2?Math.ceil(i/2.4):24,e)),n=To(77),s=[];return{houses:s,add({row:r,kind:a=Math.floor(n()*3),size:o=1,...l}){l.isEarly||(a+=3);let c=t[a],h=c.used++,[u,d]=[mi((l.isEarly?eA:tA)[Math.floor(n()*7)]),mi(Ov[Math.floor(n()*Ov.length)])];c.one.array.set([u.r,u.g,u.b],h*3),c.two.array.set([d.r,d.g,d.b],h*3),c.one.needsUpdate=c.two.needsUpdate=!0;let f={row:r,kind:a,i:h,size:o,seed:n(),x:0,y:0,z:0,open:0,light:0,hit:0,grow:1,...l};return s.push(f),f},update(){for(let r of s){let a=t[r.kind];a.place.array.set([r.x,r.y,r.z,r.size*r.grow],r.i*4),a.mood.array.set([r.open,r.light,r.seed,r.hit],r.i*4)}for(let r of t)r.place.needsUpdate=r.mood.needsUpdate=!0,r.mesh.geometry.instanceCount=r.used},set isWide(r){for(let a of t.slice(3))a.mesh.visible=r}}}var Bv=["coral","gold","cream","ember","lilac","peach","mauve","grey"];function Hv(i=90){let e=Nh(J2(),i,Wn({vertex:j2})),t=To(9),n=Array.from({length:i},(s,r)=>{let a=mi(Bv[Math.floor(t()*Bv.length)]);return e.one.array.set([a.r,a.g,a.b],r*3),{i:r,x:0,y:0,z:0,size:0,walk:0,phase:t()*6,carries:0,hop:0,face:1,is:"away"}});return{people:n,update(){for(let s of n)e.place.array.set([s.x,s.y,s.z,s.size],s.i*4),e.mood.array.set([s.walk,s.phase,s.carries,s.hop],s.i*4),e.two.array.set([s.face,s.tone??1,0],s.i*3);e.place.needsUpdate=e.mood.needsUpdate=e.two.needsUpdate=e.one.needsUpdate=!0}}}function Wv(i=64){let e=a=>ne(`M 0 .1 L ${a*.55} .16 L ${a*.98} -.1 L ${a*.4} -.12 L 0 -.12 Z`,"white",{z:0,thick:.02,edge:0,fine:1,free:a<0?Ph:x0}),t=Nh(Xn([e(-1),e(1),ne("M 0 .42 L .1 .1 L .07 -.2 L .16 -.46 L 0 -.36 L -.16 -.46 L -.07 -.2 L -.1 .1 Z","white",{z:.05,thick:.03,edge:.008,fine:1})]),i,Wn({vertex:`${Lh}
void main(){
  vec3 p = position; A = one * tint * (extra.w == ${Ph}. ? .84 : 1.); E = vec4(.25, extra.yz, 0.); L = uv;
  float flap = sin(mood.x) * .95 + .2, side = sign(p.x);
  if (extra.w > 0.) { float c = cos(flap), s = sin(flap); p = vec3(p.x * c, p.y, abs(p.x) * s); N = normalize(vec3(-side * s, .1, c)); } else N = normal;
  float a = mood.y, c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`})),n=To(31),s=Array.from({length:i},(a,o)=>{let l=mi(["white","cream","peach","rose","coral","pale"][Math.floor(n()*6)]);return t.one.array.set([l.r,l.g,l.b],o*3),{a:o/i*Math.PI*2+n(),fast:.75+n()*.6,high:n(),size:.42+n()*.4,phase:n()*6,late:n()*1.5}}),r=-1;return t.mesh.visible=!1,t.mesh.userData.isHigh=!0,{fly(a){r=a,t.mesh.visible=!0},update(a,o,l,c,h){if(!t.mesh.visible)return;let u=!1;s.forEach((d,f)=>{let p=a-r-d.late,_=p*d.fast/5.6;if(p<0||_>1)return void t.place.array.set([0,0,0,0],f*4);u=!0;let g=_*(9+h*.34)*(.6+d.high*.7),m=d.a+Math.sin(p*.7+d.phase)*.35,[y,b]=[o+Math.cos(m)*g,l+Math.abs(Math.sin(m))*g*.72+Math.sin(_*3)*1.4+.3];t.place.array.set([y,b,c-.8+_*_*h,d.size*Math.min(1,_*7)*(.8+h*.008)],f*4),t.mood.array.set([d.phase+p*(9+d.high*3),Math.atan2(Math.sin(m)*.6+.35,Math.cos(m))-Math.PI/2,0,0],f*4)}),!u&&a-r>3&&(t.mesh.visible=!1),t.place.needsUpdate=t.mood.needsUpdate=t.one.needsUpdate=!0}}}var nA=`${Lh}
void main(){
  vec3 p = position; float lit = mood.z;
  A = one * tint * mix(.13, 1.32, lit); E = vec4(.9 * lit, extra.yz, 0.); L = uv;
  p.z += sin(p.x * 7. + mood.y) * .04;
  float c = cos(mood.x), s = sin(mood.x);
  p.xy = mat2(c, s, -s, c) * vec2(p.x * mix(1., .72, .5 + .5 * sin(mood.y * .7)), p.y);
  N = normalize(normal + vec3(cos(p.x * 7. + mood.y) * -.25, 0., 0.));
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`,iA=()=>Xn([ne("M -.19 -.25 L .19 -.25 L .19 .17 L .11 .25 L -.19 .25 Z","cream",{z:0,thick:.02,edge:.01,fine:2}),...[-.17,.14].map(i=>ne(`M -.13 ${i} L .13 ${i} L .13 ${i+.022} L -.13 ${i+.022} Z`,"rose",{z:.02,thick:.01,edge:0,fine:1})),ne(gt(-.045,-.065,.062,.047),"wine",{z:.03,thick:.01,edge:0,fine:6}),ne("M -.008 -.06 L -.008 .11 L .09 .07 L .09 .03 L .018 .055 L .018 -.06 Z","wine",{z:.03,thick:.01,edge:0,fine:1})]);function Xv(i=110){let e=Nh(iA(),i,Wn({vertex:nA})),t=mi("white"),n=Array.from({length:i},(s,r)=>(e.one.array.set([t.r,t.g,t.b],r*3),{i:r,is:"free",x:0,y:0,z:0,size:0,turn:0,wave:r*1.7,light:1}));return e.one.needsUpdate=!0,{sheets:n,fly({from:s,to:r,seconds:a=1.5,size:o=[.3,1],bend:l=.9,late:c=0,light:h=1,stays:u=!1,then:d}){let f=n.find(_=>_.is==="free");if(!f)return;let p=typeof s=="function"?{...s()}:s;return Object.assign(f,{is:"flies",from:p,to:r,k:-c/a,seconds:a,sizes:o,bend:l,light:h,lightTo:h,stays:u,then:d,size:0,lean:(Math.random()-.5)*.7})},drop(s,r=1){Object.assign(s,{is:"falls",t:0,vx:r*1.1,vy:1.5,lightTo:0})},free(s){Object.assign(s,{is:"free",size:0,then:void 0})},step(s){for(let r of n)if(r.is!=="free")if(r.light+=(r.lightTo-r.light)*(1-Math.exp(-s*7)),r.is==="flies"){r.k+=s/r.seconds;let a=Math.min(1,Math.max(0,r.k)),o=a*a*(3-2*a)*.25+a*.75,l=typeof r.to=="function"?r.to():r.to,c=Math.hypot(l.x-r.from.x,l.y-r.from.y);if(r.x=r.from.x+(l.x-r.from.x)*o,r.y=r.from.y+(l.y-r.from.y)*o+Math.sin(o*Math.PI)*r.bend*Math.min(1.6,c*.3),r.z=r.from.z+(l.z-r.from.z)*Math.min(1,o*1.5),r.size=r.k<=0?0:(r.sizes[0]+(r.sizes[1]-r.sizes[0])*Math.min(1,a*3))*(r.stays?1:1-.55*Math.max(0,(a-.8)/.2)),r.turn=r.lean*(1-a)+Math.sin(a*9+r.i)*.16*(1-a),r.wave+=s*7*(1-a*.7),r.k>=1){let{then:h}=r;r.is=r.stays?"rests":"free",r.stays||(r.size=0),h?.(r)}}else r.is==="falls"&&(r.t+=s,r.vy-=s*3.2,r.vy=Math.max(r.vy,-.85),r.x+=(r.vx*Math.exp(-r.t*1.2)+Math.sin(r.t*5)*.35)*s,r.y+=r.vy*s,r.z+=s*.5,r.turn+=s*1.6*Math.cos(r.t*4),r.wave+=s*5,r.size=1.05*Math.min(1,Math.max(0,(2.4-r.t)/.7)),r.t>2.4&&(r.is="free",r.size=0))},update(){for(let s of n)e.place.array.set([s.x,s.y,s.z,s.is==="free"?0:s.size],s.i*4),e.mood.array.set([s.turn,s.wave,s.light,0],s.i*4);e.place.needsUpdate=e.mood.needsUpdate=!0}}}function Dh(i=3711){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var _0=Math.PI*2;function v0(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function Ss(i,e,t,n=1,s=!1){i.beginPath();for(let r=0;r<e.length;r+=2)r?i.lineTo(e[r],e[r+1]):i.moveTo(e[r],e[r+1]);s?(i.closePath(),i.fillStyle=t,i.fill()):(i.lineWidth=n,i.strokeStyle=t,i.stroke())}var bs=(i,e,t)=>Ss(i,e,t,0,!0);function ws(i,e,t,n,s,r,a=0){i.beginPath(),i.ellipse(e,t,n,s,a,0,_0),i.fillStyle=r,i.fill()}function Uh(i,e,t,n,s,r="transparent",a=n){i.save(),i.translate(e,t),i.scale(1,a/n),i.fillStyle=v0(i.createRadialGradient(0,0,0,0,0,n),[[0,s],[1,r]]),i.fillRect(-n,-n,2*n,2*n),i.restore()}function Vf(i,e,t,n,s="#ffda88"){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,i.beginPath(),i.moveTo(0,-1.32);for(let r=0;r<4;r++)i.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),i.rotate(Math.PI/2);i.fill(),i.restore()}function qv(i,e,t,n=.06){let r=document.createElement("canvas");r.width=r.height=173;let a=r.getContext("2d"),o=a.createImageData(173,173),l=Dh(794);for(let c=0;c<o.data.length;c+=4)o.data[c]=o.data[c+1]=o.data[c+2]=l()<.5?255:0,o.data[c+3]=255*l()*n;a.putImageData(o,0,0),i.fillStyle=i.createPattern(r,"repeat"),i.fillRect(0,0,e,t)}function $v(i,e,t,n=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=e,s.style.opacity=n;let r=s.getContext("2d"),a=new Map,o=i.time,l,c,h,u,d;function f(){l=Math.min(i.W,i.H)/800,c=i.W/l,h=i.H/l,u=l*Math.min(i.ratio??1,2,Math.sqrt(27e5/(i.W*i.H)));let m=Math.round(c*u),y=Math.round(h*u);(s.width!==m||s.height!==y)&&(s.width=m,s.height=y,a.clear())}function p(m,y,b=0,M=1){let w=Math.min(u*M,Math.sqrt(42e5/(c*h)));if(!a.has(m)){let x=document.createElement("canvas");x.width=Math.ceil((c+2*b)*w),x.height=Math.ceil((h+2*b)*w);let S=x.getContext("2d");S.lineJoin=S.lineCap="round",S.setTransform(w,0,0,w,b*w,b*w),y(S),a.set(m,x)}let v=a.get(m);r.drawImage(v,-b,-b,v.width/w,v.height/w)}function _(){f();let m=i.time-o;d===m&&a.size&&i.paused||(d=m,r.save(),r.setTransform(u,0,0,u,0,0),r.clearRect(0,0,c+1,h+1),r.lineJoin=r.lineCap="round",t({c:r,w:c,h,t:m,cache:p,unit:l,tall:c<.95*h}),r.restore())}f(),document.body.append(s),i.layers.add(_);let g={paint:_,get size(){return{w:c,h,unit:l}},opacity(m){s.style.opacity=it(m)},fade(m,y=.8){let b=Number(s.style.opacity);return i.during(y,M=>g.opacity(Ct(b,m,Zt(M))))},remove(){i.layers.delete(_),s.remove(),s.width=s.height=1,a.clear()}};return g}var{sin:Zr,cos:sA}=Math;function rA(i,e,t){let n=Math.min(1.45,i/1060,e/(t?1335:819)),s=o=>Math.abs(o/i-.636);return{w:i,h:e,scale:n,height:(o,l)=>e*(.418+l*.063)+Math.sin(o/i*(6+l*1.4)+l*3.11)*n*(l<3?77:40)+26*Zr(o/133+l*42)*n+(t?60:0)*n,edge:o=>e*(.735-.47*Math.exp(-9*s(o)**1.35))+10*Zr(o/22),tall:t}}function Zv(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,i.fillRect(-.7,-22,1.4,25);for(let r=0;r<4;r++){let a=-35+r*6.2,o=5+r*.99;bs(i,[0,a,o,a+13,1,a+11,-o*1.14,a+14],s)}i.restore()}function Gf(i,{w:e,h:t},n,s,r,a){i.save(),i.beginPath(),i.moveTo(-2,t+30);for(let o=-2;o<e+35;o+=9)i.lineTo(o,n(o)+a()*4);i.lineTo(e+12,t+40),i.closePath(),i.shadowColor="#1a0d31b8",i.shadowBlur=17,i.shadowOffsetY=-8,i.shadowOffsetX=0,i.fillStyle=s,i.fill(),i.shadowColor="transparent",i.lineWidth=2.4,i.strokeStyle="#ffccad79",i.stroke();for(let o=0;o<r;o++){let l=a()*e;Zv(i,l,n(l)+2,.68+a()**2*1.4,s)}i.restore()}function Yv(i,e,t,n,s,r){i.save(),i.translate(e,t),i.scale(n,n),i.rotate(-.04),i.shadowOffsetX=6,i.shadowColor="#24153784",i.shadowBlur=4,bs(i,[-31,8,-31,-42,-4,-76,33,-50,29,8],s),i.shadowBlur=0,i.shadowOffsetX=0,bs(i,[15,-47,15,-79,24,-77,25,-44],"#261d39"),bs(i,[-44,-33,-7,-86,45,-49,37,-37,-4,-71,-35,-31],"#301d49"),Ss(i,[-42,-32,-6,-85,43,-49],"#ffca9279",2),i.fillStyle=r?"#ffeebe":"#1d1b3c";for(let a=0;a<4;a++)i.fillRect(a%2?0:-14,a<2?-42:-27,11,12);i.restore()}function aA(i,e,t){let{w:n,h:s,height:r,scale:a}=e,o=Dh(7465);i.fillStyle=v0(i.createLinearGradient(0,0,0,s*.72),[[0,"#161334"],[.35,"#493668"],[.73,"#b06782"],[1,"#ffc690"]]),i.fillRect(0,0,n,s);let l=n*.18,c=s*(e.tall?.089:.169);Uh(i,l,c,a*189,"#ffcb8266"),ws(i,l,c,28*a,28*a,"#ffdc9b"),ws(i,l+11*a,c-9*a,25*a,25*a,"#443360");for(let h=0;h<500;h++){let u=o()*n,d=o()*s*.54;h%21?ws(i,u,d,o()*1.9,1,"#ffdab2ad"):Vf(i,u,d,o()*5+2,"#f5d6b1")}for(let[h,u]of["#b07186","#8d5878","#704769","#56375c","#47294f","#291f3f"].entries()){let d=f=>r(f,h);if(h===4)for(let f=0;f<5;f++){let p=n*(.084+f*.07);Yv(i,p,d(p),a*(.74+o()*.38),"#623457",!1)}Gf(i,e,d,u,h>0?20+h*8:0,o),h===2&&Yv(i,t.x,t.y,a*1.35,"#793c4c",!0)}qv(i,n,s,.135)}function oA(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,n);for(let r of[-1,1])Ss(i,[r*7,-43,r*9,-4,r*9+6,-3],"#100f26",8);ws(i,0,-89,15,17,"#ffab73"),bs(i,[-13,-80,-8,-95,14,-96,17,-100,8,-109,-12,-108,-21,-98,-19,-82],"#241739"),ws(i,-16,-100,9.5,9.5,"#281933"),ws(i,8,-89,1.6,1.6,"#2c1a34"),bs(i,[14,-90,19,-85,13,-85],"#ffad72"),bs(i,[-15,-79,8,-80,23,-29,-27,-32],"#ac3e4c"),Ss(i,[-15,-75,12,-77],"#ffb65d",9),Ss(i,[0,-67,15,-51,35,-61],"#df6c55",10),ws(i,36,-61,6,5,"#ffd190"),i.rotate(.026*Zr(s)),bs(i,[32,-78,40,-81,46,-57,38,-54],"#100d29"),Ss(i,[34,-76,38,-64],"#ffe5b6",2.5),Uh(i,34,-76,44,"#ffd78a74"),i.restore()}function lA(i,e,t,n,s,r,a){if(r===0)return;i.save(),i.translate(e,t+(pt?0:26*(1-Zt(r)))),i.scale(n,n),i.rotate(-.028),i.globalAlpha=Zt(r),i.shadowBlur=23,i.shadowColor="#13062392",i.shadowOffsetY=12,i.fillStyle="#ffe6b4",i.fillRect(-260,-99,520,200),i.shadowColor="transparent",i.fillStyle="#432440",i.textAlign="center",i.font="500 32px Fraunces",i.fillText(s?"Amaras Relays":"Amara\u2019s relays",0,-50),i.font="500 24px Plex Sans",Ss(i,[-205,-32,205,-32],"#9e504860");let o=s?["tal","wald"]:["dale","woods"];for(let[l,c]of o.entries())i.fillStyle=l?"#341b37":"#88525a",i.fillText("wss://"+c+".example",0,8+l*54);a>0&&(i.lineWidth=2.8,i.strokeStyle="#b1493b",i.beginPath(),i.ellipse(0,54,169,30,-.02,0,_0*Zt(a)),i.stroke()),i.restore()}function Jv(i,e){let t={see:0,list:0,mark:0,find:0,receive:0};return{...$v(i,"hillside",({c:s,w:r,h:a,tall:o,cache:l,t:c})=>{let h=rA(r,a,o),{height:u,edge:d,scale:f}=h,{see:p,list:_,mark:g,find:m,receive:y}=t,b={x:r*.717,y:u(r*.717,2)-12*f},M=b.x-3*f,w=b.y-38*f;l("night",N=>aA(N,h,b)),Uh(s,M,w,100*f,"#ffad4d9e"),Vf(s,M,w,f*(10+3*Zr(c*3)),"#fff4b6"),s.save(),pt?s.globalAlpha=1-p:s.translate(0,a*.48*Zt(p)),l("ridge",N=>{let D=Dh(8331);Gf(N,h,d,"#2f1e47",120,D),Gf(N,h,z=>d(z)+97,"#201934",52,D)}),s.restore(),l("front",N=>{let D=Dh(4899);Gf(N,h,z=>a*.695-36*Zr(z/r*4),"#17132d",0,D);for(let z=0;z<70;z++){let L=D()*r;L>r*.11&&L<r*.38||Zv(N,L,a*.705-36*Zr(L/r*4),(.74+D()**3*2.65)*f,"#16122b")}});let v=r*.216,x=.695*a-36*Zr(v/r*4);oA(s,v,x,1.35*f,pt?0:c*1.4);let S=v+46*f,R=x-94*f,E=e.language==="de";s.textAlign="center",s.font="500 "+f*(o?38:28)+"px Plex Sans",s.fillStyle="#f4ce98",s.fillText("Ida",v,x+44*f),s.globalAlpha=Zt(p),s.fillText(E?"Wald":"Woods",M,b.y+43*f),s.globalAlpha=1;let P=N=>[Ct(S,M,N),Ct(R,w,N)-108*f*Math.sin(N*Math.PI)];for(let N=0;N<40*m;N++){let[D,z]=P(N/40);ws(s,D,z,2.8*f,2.8*f,"#ffe8a5")}if(m>0){let[N,D]=P(y?1-Zt(y):Zt(m));Uh(s,N,D,53*f,"#ffa33dcd"),y?(s.save(),s.translate(N,D),s.scale(f,f),s.rotate(pt?0:.17*sA(c*6)),s.fillStyle="#ffecbb",s.fillRect(-22,-15,44,30),Ss(s,[-21,-13,0,4,21,-13],"#8f5257",2.5),s.restore()):Vf(s,N,D,13*f,"#ffffde")}lA(s,r*.51,a*.19,f*(o?1.42:1),E,_,g)}),state:t,move:(s,r)=>i.during(r,a=>t[s]=a)}}var Kv={en:{title:"Silence Her",banned:"Amara has a song for the first party by the river. Today it\u2019s gone from Ida\u2019s app.",why:"The platform took her post down. It\u2019s the only place Ida knows to look.",idea:"On Nostr a club can keep messages. So can a company. Or a neighbour. Each of these computers is called a relay.",ideaRead:"On Noster a club can keep messages. So can a company. Or a neighbour. Each of these computers is called a relay.",stepOne:"Amara\u2019s app sends the same signed post to several relays. A window lights up each time a copy arrives.",stepTwo:"Each operator can say no. They may be out of space, or they may only accept posts from members.",stepThree:"Ida\u2019s app tries a second relay. This time it finds the song.",try:"Now imagine every window Ida knows about shuts.",one:"The song is still there. One window is still open. Why can\u2019t Ida hear it?",ridge:"She\u2019s looking on the wrong hillside. From here she can\u2019t even see the last window.",list:"That\u2019s why Amara publishes a list. It tells people which relays she sends her posts to.",anybody:"Ida\u2019s app has a copy of that list. Now it knows where else to look. There it finds Amara\u2019s post.",take:"A copy has to survive. And someone has to know where to find it.",next:"What if one morning even the last window is shut?",s1:"Send it to several",s2:"Each may refuse",s3:"Listen somewhere else",cues:{gone:"gone",club:"a club",firm:"a company",neighbour:"a neighbour",relay:"a relay",refuse:"say no",choose:"knows where",stays:"One window",all:"last window"},amara:"Amara",company:"one company",songs:"her post is gone",followers:"listeners",app:"Amara\u2019s app",song:"her song",club:"a club",firm:"a company",neighbour:"a neighbour",relay:"a relay",follower:"Ida\u2019s app",refuses:"no",open:"still open",fresh:"another copy",truth:["The houses stand for Nostr relays. Different people and organisations can run them. Each one decides what it stores, for whom and for how long. It can require payment or identification. A change to a signed post invalidates that signature.","NIP-65 describes a signed relay list, kind 10002. Amara can name places where she writes and where she reads mentions. A compatible client that already has the list can look in the right place. Ida still needs a way to discover the list itself.","The addresses on the paper are invented. The film assumes a reachable relay accepts the query and still has the post. Three addresses run by one operator can have a single point of failure.","The song is our way of hearing a post. If it only contains a link, Ida also needs a copy of the recording. The next film follows a missing file.","We made the choir a voice at a time. The closing shutters set the rhythm that comes back as the valley sings. No message left this device."]},de:{title:"Bring sie zum Schweigen",banned:"Amara hat ein Lied f\xFCr die erste Feier am Fluss. Heute ist es aus Idas App verschwunden.",why:"Die Plattform hat ihren Beitrag entfernt. Ida kennt nur diesen einen Ort, an dem sie danach suchen kann.",idea:"Auf Nostr kann ein Verein Nachrichten aufbewahren. Eine Firma. Eine Nachbarin. Jeder dieser Rechner hei\xDFt Relay.",ideaRead:"Auf Noster kann ein Verein Nachrichten aufbewahren. Eine Firma. Eine Nachbarin. Jeder dieser Rechner hei\xDFt Relay.",stepOne:"Amaras App schickt denselben unterschriebenen Beitrag an mehrere Relays. Hier leuchtet ein Fenster, wenn eine Kopie ankommt.",stepTwo:"Jeder Betreiber kann Nein sagen. Vielleicht ist sein Speicher voll. Vielleicht nimmt er nur Beitr\xE4ge von Mitgliedern an.",stepThree:"Idas App fragt bei einem zweiten Relay nach. Diesmal findet sie das Lied.",try:"Aber stell dir vor, die Fenster, die Ida kennt, gehen alle zu.",one:"Das Lied ist noch da. Ein Fenster steht noch offen. Warum h\xF6rt Ida nichts?",ridge:"Sie sucht am falschen Hang. Von hier aus sieht sie das letzte Fenster gar nicht.",list:"Deshalb ver\xF6ffentlicht Amara eine Liste. Darauf stehen die Adressen der Relays, an die sie schreibt.",anybody:"Ida hat diese Liste in ihrer App. Jetzt wei\xDF die App, wo sie suchen kann. Dort bekommt sie Amaras Nachricht.",take:"Eine Kopie muss \xFCberleben. Und jemand muss den Weg zu ihr kennen.",next:"Und wenn eines Morgens auch das letzte Fenster zu ist?",nextRead:"Und wenn eines Morgens \u2026 auch das letzte Fenster zu ist?",s1:"An mehrere schicken",s2:"Jedes darf ablehnen",s3:"Woanders zuh\xF6ren",cues:{gone:"verschwunden",club:"ein Verein",firm:"Eine Firma",neighbour:"Eine Nachbarin",relay:"hei\xDFt Relay",refuse:"Nein sagen",choose:"wei\xDF die App",stays:"Ein Fenster",all:"letzte Fenster"},amara:"Amara",company:"eine einzige Firma",songs:"ihr Beitrag fehlt",followers:"Zuh\xF6rer",app:"Amaras App",song:"ihr Lied",club:"ein Verein",firm:"eine Firma",neighbour:"eine Nachbarin",relay:"ein Relay",follower:"Idas App",refuses:"nein",open:"noch offen",fresh:"weitere Kopie",truth:["Die H\xE4user stehen f\xFCr Nostr-Relays. Verschiedene Menschen und Organisationen k\xF6nnen sie betreiben. Jeder Betreiber entscheidet, was er wie lange f\xFCr wen aufbewahrt. Er kann auch Geld oder eine Anmeldung verlangen. \xC4ndert jemand den Beitrag, passt die Unterschrift nicht mehr.","NIP-65 beschreibt eine signierte Liste vom Typ 10002. Amara kann darin angeben, wohin sie schreibt und wo sie Erw\xE4hnungen liest. Idas App muss diese Liste verstehen und selbst erst einmal finden. In unserem Beispiel hat sie schon eine Kopie.","Die Adressen auf dem Papier sind erfunden. Der letzte Rechner ist erreichbar, beantwortet die Anfrage und hat den Beitrag noch. Drei Adressen beim gleichen Betreiber k\xF6nnten gemeinsam ausfallen.","Das Lied macht im Film eine Nachricht h\xF6rbar. Enth\xE4lt sie nur einen Link, braucht Ida zus\xE4tzlich eine Kopie der Aufnahme. Um eine fehlende Datei geht es im n\xE4chsten Film.","Den Chor haben wir Stimme f\xFCr Stimme aufgebaut. Die zufallenden Fensterl\xE4den geben den Takt vor, der sp\xE4ter im ganzen Tal wiederkehrt. Keine Nachricht hat dieses Ger\xE4t verlassen."]}};var Hf=Math.PI*2,gi=32e3;function Fh({note:i,long:e,drop:t=.12,slap:n=.3,bright:s=1800,body:r=1,seconds:a=e*3.4}){let o=440*2**((i-69)/12),l=new Float32Array(Math.ceil(a*gi));return[[1,1,1],[1.59,.42,.62],[2.14,.26,.42],[2.3,.18,.36],[2.65,.14,.28],[2.92,.1,.24],[3.6,.07,.18]].forEach(([h,u,d],f)=>{let p=0;for(let _=0;_<l.length;_++){let g=_/gi;p+=Hf*o*h*(1+t*Math.exp(-g*38))/gi,l[_]+=Math.sin(p+f)*u*(f?1:r)*Math.exp(-g/(e*d))*Math.min(1,g*900)}}),er(l,{loud:n,at:s,wide:.9,long:.012}),Oh(l)}function er(i,{loud:e,at:t,wide:n,long:s,from:r=0,attack:a=6e-4}){let o=Hf*t/gi,l=Math.sin(o)*n*.5,[c,h,u]=[l/(1+l),-2*Math.cos(o)/(1+l),(1-l)/(1+l)],[d,f,p,_]=[0,0,0,0];for(let g=Math.floor(r*gi);g<i.length;g++){let m=g/gi-r,y=(Math.random()*2-1)*Math.exp(-m/s)*Math.min(1,m/a),b=c*(y-f)-h*p-u*_;[f,d,_,p]=[d,y,p,b],i[g]+=b*e*4}}function Oh(i){let e=i.reduce((n,s)=>Math.max(n,Math.abs(s)),0),t=i.length;for(let n=0;n<t;n++)i[n]=i[n]/e*Math.min(1,(t-n)/300);return i}var cA=(i,e)=>{let t=new Float32Array(Math.ceil(.22*gi)),n=440*2**((i-69)/12);for(let s=0;s<t.length;s++){let r=s/gi;t[s]=Math.sin(Hf*n*r)*Math.exp(-r/e)+.4*Math.sin(Hf*n*2.71*r)*Math.exp(-r/(e*.4)),t[s]*=Math.min(1,r*2500)}return er(t,{loud:.22,at:2600,wide:1.2,long:.004}),Oh(t)},Qv=i=>{let e=new Float32Array(Math.ceil(.3*gi));for(let t=0;t<6;t++)er(e,{loud:.5+t*i%3*.2,at:950+(t*7+i*5)%6*210,wide:.9,long:.011+t%3*.004,from:(t*5+i*3)%7*.0032});return er(e,{loud:.12,at:1300,wide:1.4,long:.05,from:.012}),Oh(e)},hA=i=>{let e=new Float32Array(Math.ceil(.16*gi));return er(e,{loud:1,at:7200,wide:.9,long:i,attack:.012}),Oh(e)},uA=()=>{let i=new Float32Array(Math.ceil(.18*gi));return er(i,{loud:.8,at:520,wide:1.6,long:.03,attack:.002}),er(i,{loud:.35,at:2300,wide:1.4,long:.012,from:.002}),er(i,{loud:.2,at:1500,wide:1.4,long:.016,from:.045}),Oh(i)},jv=()=>({rate:gi,deep:Fh({note:38,long:.3,drop:.55,slap:.16,bright:700,body:1.5,seconds:.9}),low:Fh({note:45,long:.2,drop:.25,slap:.2,bright:900,body:1.2}),mid:Fh({note:50,long:.17,slap:.26,bright:1300}),high:Fh({note:57,long:.12,slap:.34,bright:1900}),slap:Fh({note:62,long:.045,slap:.95,bright:2100,body:.6,seconds:.22}),wood:cA(81,.03),clap:Qv(1),clap2:Qv(2),seeds:hA(.028),flap:uA()});var Wf=19.200000000000003;function nr(i,e="o"){let t=[],n=0;for(let s of i.replaceAll("|"," ").trim().split(/\s+/)){let[,r,a,o,l]=/^(-|\d+)\.(\d+)([a-zø]*)([',]?)$/.exec(s)??[];if(!r)throw new Error(`Not a note: ${s}`);r!=="-"&&t.push([n,Number(a),Number(r),o||e,l==="'"?1:l===","?.55:.8]),n+=Number(a)}return{notes:t,long:n}}var dA=nr(`
  62.6o  64.2la 66.4a, | 69.7le' 71.1o 69.1a 66.3o, | 71.6la' 69.3le 66.3e, | 66.8o -.4 |
  67.5ye 69.1e 71.3la 67.3a | 69.7lo' 66.2o 62.3la, | 64.6le 67.2e 64.4a | 62.8o -.4 |
  62.2ya 66.1a 69.6o' 66.3la | 69.3le 73.6e' 71.2o 69.1a | 71.2la 74.6o' 71.2lo 69.2o, | 66.8la -.4 |
  67.2ye 71.2e 74.5a' 71.3la | 69.6lo' 66.3o 62.3la, | 64.3le 67.2e 66.1a 64.6o | 62.8lo -.4 `),M0=nr(`
  62.5lu 64.2u 66.5u | 69.8lu 66.4u, | 71.6lu 69.6u | 66.9lu -.3 | 67.6lu 71.5u -.1 | 69.8lu 66.4u, | 64.6lu 67.2u 64.4u | 62.9lu -.3`),fA={...M0,notes:M0.notes.map(([i,e,t,,n])=>[i,e,t-12,e>4?"mu":"m",n])},ey={bass:[50,54,55,47,52,54,45,50],tenor:[57,57,62,62,59,62,62,57],alto:[66,64,66,66,67,69,67,66],soprano:[74,73,71,69,74,74,76,74],descant:[78,76,74,74,79,78,76,78]};var tr=(i,e)=>nr(ey[i].map((t,n)=>i==="tenor"&&n===6?`62.6${e} 61.5${e.at(-1)}`:`${t}.11${e}`).join(" -.1 ")+" -.1"),Uo=(i,e,t)=>nr(ey[i].map((n,s)=>i==="tenor"&&s===6?`62.5${e} -.1 61.5${t}'`:`${n}.5${e} -.1 ${n}.5${t}'`).join(" -.1 ")+" -.1"),pA={tenor:["57.1la 57.1la 61.4le'","62.1la 62.1la 62.4le'","62.1la 62.1la 62.4le'","57.1la 62.1la 62.4lo'"],alto:["64.1la 64.1la 69.4le'","66.1la 66.1la 69.4le'","69.1la 69.1la 69.4le'","66.1la 69.1la 69.4lo'"],soprano:["73.1la 73.1la 76.4le'","69.1la 71.1la 74.4le'","74.1la 74.1la 78.4le'","74.1la 76.1la 78.4lo'"]},y0=i=>nr(pA[i].map(e=>`-.12 -.6 ${e}`).join(" ")),mA=nr(`
  50.4dom' 50.1du, 57.4dom 52.2du, -.1 | 54.4dom' 54.1du, 54.4dom 54.2du, -.1 | 55.4dom' 55.1du, 50.4dom 50.2du, -.1 | 47.4dom' 47.1du, 54.4dom 50.2du, -.1 |
  52.4dom' 52.1du, 47.4dom 52.2du, -.1 | 54.4dom' 54.1du, 57.4dom 52.2du, -.1 | 45.4dom' 45.1du, 52.4dom 49.2du, -.1 | 50.4dom' 50.1du, 57.4dom 57.2du, -.1`),[gA,xA]=[[74,73,74,74,74,74,76,74],[69,69,71,69,71,69,69,69]].map((i,e)=>nr(i.map(t=>e?`-.2 ${t}.1da ${"-.2 "+t+".1da, "}-.2 ${t}.1da' -.2 ${t}.1da,`:`-.1 ${t}.1du' ${"-.2 "+t+".1du, "}-.2 ${t}.1du -.2 ${t}.1du, -.1`).join(" "))),In=i=>({size:1.15,soft:.5,shake:5.6,depth:.26,breath:.05,slide:.5,bright:.45,inhale:.35,...i}),Di=i=>({size:1,soft:.4,shake:5,depth:.22,breath:.035,slide:.45,bright:.45,top:4600,inhale:.35,...i}),Jr=[{name:"tune",of:dA,rate:32e3,kbits:64,loud:1,who:{size:1.14,soft:.32,shake:5.5,depth:.42,breath:.045,slide:1.3,bright:.75,top:8800,seed:3,inhale:1}},{name:"bass walk",of:mA,loud:.95,who:Di({size:.95,soft:.2,bright:.6,seed:11,depth:.05,attack:.035,release:.09,inhale:0})},{name:"alto oo",of:tr("alto","u"),loud:.55,who:In({seed:21,late:.012,off:.03})},{name:"tenor oo",of:tr("tenor","u"),loud:.6,who:Di({size:1.04,seed:31,off:-.03})},{name:"soprano oo",of:tr("soprano","u"),loud:.42,who:In({size:1.2,seed:41,late:.008})},{name:"bass oh",of:tr("bass","o"),loud:.7,who:Di({size:.92,seed:12,late:.015,off:.02,bright:.7})},{name:"hop",of:xA,loud:.42,who:In({size:1.18,seed:52,depth:0,attack:.03,release:.07,slide:.15,bright:.6,inhale:0})},{name:"tenor la",of:Uo("tenor","la","o"),loud:.55,who:Di({size:1.02,seed:32,bright:.55,late:.01,off:.035})},{name:"alto la",of:Uo("alto","la","e"),loud:.5,who:In({size:1.12,seed:22,bright:.5,off:-.03})},{name:"alto answer",of:y0("alto"),loud:.72,who:In({size:1.13,seed:23,bright:.75,soft:.3})},{name:"tenor answer",of:y0("tenor"),loud:.7,who:Di({size:1.03,seed:33,bright:.75,soft:.25})},{name:"soprano answer",of:y0("soprano"),loud:.62,who:In({size:1.18,seed:43,bright:.7,soft:.3,late:.006})},{name:"skip",of:gA,loud:.38,who:In({size:1.22,seed:51,depth:0,attack:.03,release:.07,slide:.15,bright:.6,inhale:0})},{name:"soprano ah",of:Uo("soprano","la","a"),loud:.4,who:In({size:1.16,seed:42,late:.014,off:.04})},{name:"descant",of:tr("descant","a"),loud:.34,who:In({size:1.2,seed:61,depth:.34,bright:.5})},{name:"descant two",of:tr("descant","o"),loud:.3,who:In({size:1.17,seed:62,depth:.3,off:-.05,late:.02})},{name:"child",of:M0,loud:.62,who:{size:1.34,soft:.75,shake:5.9,depth:.1,breath:.1,slide:.7,bright:.35,top:6200,seed:77,inhale:.8,off:-.04}},{name:"neighbour",of:fA,loud:.8,who:Di({size:1.05,soft:.55,seed:88,depth:.12,bright:.4,slide:.8,breath:.07,inhale:1})}],[ty,S0,Bh]=[.05,.4,.2],Xf=.8,ny=i=>`${i.replaceAll(" ","-")}.mp3`,Fo=6,b0={soprano:[74,81,83,78,79,81,76,74],alto:[66,74,74,74,74,74,[74,73],69],tenor:[57,62,66,69,67,62,67,66],bass:[50,54,55,59,52,54,57,50],deep:[38,42,43,47,40,42,45,38],amara:[62,69,71,66,67,69,64,62]},Oo=(7*Fo+3*Fo)*.2,No=(i,e)=>nr(b0[i].map((t,n)=>{let s=n===7?17:n===3?5:6,r=n===7||n===3?" -.1":"";return Array.isArray(t)?`${t[0]}.3${e[n]}' ${t[1]}.3${e[n].at(-1)}'`:`${t}.${s}${e[n]}'${r}`}).join(" ")),Do=["a","la","la","lo","ya","la","le","la"],Ui=(i,e,t,{loud:n,wide:s=.9,seed:r})=>Array.from({length:e},(a,o)=>({of:i,loud:n,pan:e>1?(o/(e-1)*2-1)*s*(r%2?1:-1):0,who:t({seed:r*31+o*17,late:.006*(o*3%5),off:(o*7%5-2)*.03,soft:.12,depth:.34,breath:.03,release:.4,inhale:5},o)})),IR=[...Ui(No("soprano",Do),6,(i,e)=>({...In(i),size:1.14+e*.02,bright:.62,top:7500}),{loud:.52,seed:3}),...Ui(No("alto",Do),5,(i,e)=>({...In(i),size:1.09+e*.02,bright:.7,top:7e3}),{loud:.5,seed:4}),...Ui(No("tenor",Do),5,(i,e)=>({...Di(i),size:1+e*.02,bright:.75,top:6500}),{loud:.52,seed:5}),...Ui(No("bass",Do),5,(i,e)=>({...Di(i),size:.92+e*.02,bright:.7,top:5600}),{loud:.62,wide:.6,seed:6}),...Ui(No("deep",Do),3,(i,e)=>({...Di(i),size:.86+e*.02,bright:.6,top:4200}),{loud:.62,wide:.25,seed:7}),...Ui(No("amara",Do),1,i=>({...In(i),size:1.14,bright:.85,top:9e3,depth:.42}),{loud:1,seed:8})],PR=[...Ui(Uo("soprano","la","a"),4,(i,e)=>({...In(i),size:1.15+e*.02,bright:.55,inhale:0}),{loud:.5,seed:13}),...Ui(Uo("alto","la","a"),4,(i,e)=>({...In(i),size:1.09+e*.02,bright:.6,inhale:0}),{loud:.5,seed:14}),...Ui(Uo("tenor","la","o"),4,(i,e)=>({...Di(i),size:1+e*.02,bright:.65,inhale:0}),{loud:.52,seed:15}),...Ui(tr("bass","o"),3,(i,e)=>({...Di(i),size:.9+e*.03,bright:.65,inhale:0}),{loud:.66,wide:.5,seed:16}),...Ui(tr("descant","a"),2,(i,e)=>({...In(i),size:1.18+e*.03,bright:.5,inhale:0}),{loud:.4,wide:.7,seed:17})];var qf=24,w0=[1,.42,.62,.85,.42,.66,.95,.42,.62,.85,.46,.72],iy=[["low","mid"],["mid","high"],["high","slap"],["slap","wood"]],T0=["tune",...Jr.map(({name:i})=>i).filter(i=>i!=="tune"),"crowd","valley"],sy=2;async function _A(i){let e=await fetch(`song/${i}`),t=48e3,n=await new OfflineAudioContext(1,1,t).decodeAudioData(await e.arrayBuffer()),s=n.getChannelData(0).subarray(0,Math.round((S0-.05)*t)),r=0;for(let a=1;a<s.length;a++)s[a]>s[r]&&(r=a);return{buffer:n,from:r/t+S0-ty}}function ry(){let i={},e=0,t=Jr.map(L=>({...L,want:0,pan:0,isSet:!1})),n=Array.from({length:qf},()=>null),s=[],r,a,o,[l,c,h,u]=[0,0,0,0],d=0,f=.34,p=0,_=0,g=0,[m,y,b]=[1,void 0,!1];(async()=>{for(let L of T0){try{i[L]=await _A(ny(L))}catch(V){console.warn(`Without ${L}: ${V.message}`)}e++,r&&v()}})();let M=({rate:L,sides:V})=>{let F=r.createBuffer(V.length,V[0].length,L);return V.forEach((O,G)=>F.copyToChannel(O,G)),F};function w(){let{audio:L,dry:V,hall:F,gain:O}=xt.inside;r=L;let G=jv();a=Object.fromEntries(Object.entries(G).filter(([,oe])=>oe.length).map(([oe,Ge])=>[oe,M({rate:G.rate,sides:[Ge]})]));let q=O(1),ee=new BiquadFilterNode(r,{type:"peaking",frequency:320,Q:.7,gain:-2.5}),he=new BiquadFilterNode(r,{type:"highshelf",frequency:2300,gain:.5}),Le=O(f),$=O(f),le=[[Le,V],[$,F]].map(([oe,Ge])=>{let Pt=new BiquadFilterNode(r,{type:"highpass",frequency:E(p),Q:.5});return oe.connect(Pt).connect(O(.61,Ge)),Pt});q.connect(ee).connect(he).connect(Le);let Te=O(.34,$);he.connect(Te);let Be=O(1,Le);Be.connect(O(.13,$)),o={choir:q,beat:Be,wet:Te,gain:O,all:Le,allWet:$,floors:le};for(let oe of t)oe.level=O(0),oe.side=new StereoPannerNode(r,{pan:P(oe)}),oe.name==="tune"?(oe.near=new BiquadFilterNode(r,{type:"lowpass",frequency:9e3,Q:.3}),oe.level.connect(oe.near).connect(oe.side),oe.far=O(0,$),oe.level.connect(new BiquadFilterNode(r,{type:"bandpass",frequency:900,Q:.6})).connect(oe.far)):oe.level.connect(oe.side),oe.side.connect(q);d=r.currentTime-l,v()}function v(){t.forEach(L=>{let V=i[L.name];if(!L.level||L.source||!V)return;let F=L.of.long*.2,O=r.currentTime+.03,G=((O-d-c)%F+F)%F;L.source=new AudioBufferSourceNode(r,{buffer:V.buffer,loop:!0,loopStart:V.from+Bh,loopEnd:V.from+Bh+F}),L.fade=o.gain(0,L.level),L.fade.gain.setValueAtTime(0,O),L.fade.gain.linearRampToValueAtTime(1,O+.05),L.source.connect(L.fade),L.source.start(O,V.from+Bh+G)})}function x(L,V,F,O){let G=i[L];if(!G)return;let q=new AudioBufferSourceNode(r,{buffer:G.buffer}),ee=o.gain(O);return q.connect(ee),ee.connect(o.choir),ee.connect(o.gain(.3,o.wet)),q.start(Math.max(r.currentTime,V),G.from+F),ee}function S(){for(let L of t){if(!L.source)continue;let{source:V,fade:F}=L;F.gain.cancelScheduledValues(r.currentTime),F.gain.setTargetAtTime(0,r.currentTime,.02),V.stop(r.currentTime+.15),L.source=void 0}v()}function R(L,V,F,O=0){if(!r||r.state!=="running"||F<.01)return;let G=Math.max(r.currentTime,V+d);if(G>r.currentTime+1)return;let q=new AudioBufferSourceNode(r,{buffer:a[L],playbackRate:1+(Math.random()-.5)*.012}),ee=new StereoPannerNode(r,{pan:it(O,-.8,.8)});q.connect(o.gain(F,ee)),ee.connect(o.beat),q.start(G)}let E=L=>170*.1**L,P=L=>it(L.pan*(.5+.7*p),-.9,.9),N=L=>(L%qf+qf)%qf;function D(L){if(m<.01)return;let V=h+L*.2,F=N(L),O=F%12,G=()=>V+(Math.random()-.35)*.008+(O%3===2?.012:0),q=n[F];q&&q.since!==L&&(R(q.name,G(),q.loud*w0[O]*m*.5,q.pan),q.loud*=b?1:n.filter(Boolean).length>13?.68:.86,q.loud<.16&&(n[F]=null));let ee=z.heat*m;(O===0||O===6)&&R("deep",G(),.4*ee*(O?.8:1)),F===17&&R("deep",G(),.22*ee),ee>.25&&R("seeds",G(),(O%3===0?.1:O%3===2?.075:.035)*ee,.3),ee>.5&&O%6===3&&R(F>12?"clap":"clap2",G(),.6*(ee-.35),F>12?-.4:.4)}let z={get now(){return l},get eighth(){return(l-h)/.2},heat:0,floor:0,hold(L){if(b=L,!L)return;let V=n.map((F,O)=>({slot:O,much:F?F.loud*w0[O%12]:0})).sort((F,O)=>O.much-F.much);for(let{slot:F}of V.slice(12))n[F]=null;for(let F of n)F&&(F.loud=Math.max(F.loud,.7))},get isPlaying(){return!!r&&r.state==="running"},get ready(){return e===T0.length},get isComplete(){return T0.every(L=>i[L])},get canBegin(){return e>0},get memory(){return n.map(L=>L&&{...L})},voice(L,V,{pan:F,seconds:O=.08}={}){let G=t.find(q=>q.name===L);if(!G)throw new Error(`Nobody is called ${L}`);F!==void 0&&(G.pan=F),!(G.want===V&&G.isSet)&&(G.want=V,G.isSet=!!G.level,G.level&&(G.level.gain.setTargetAtTime(V*G.loud,r.currentTime,O),G.side.pan.setTargetAtTime(P(G),r.currentTime,.2)))},near(L,V=0,F=.5){let O=t[0];O.level&&(O.near.frequency.setTargetAtTime(500*18**it(L),r.currentTime,F),O.far.gain.setTargetAtTime(V,r.currentTime,F))},loud(L,V=1){if(!(Math.abs(L-f)<.004)&&(f=L,o))for(let F of[o.all,o.allWet])F.gain.setTargetAtTime(L,r.currentTime,V)},wide(L,V=1){if(p=L,!!o){for(let F of o.floors)F.frequency.setTargetAtTime(E(L),r.currentTime,V);for(let F of t)F.side.pan.setTargetAtTime(P(F),r.currentTime,V)}},band(L){m=L},tap(L=1,V=0,F=1){let O=(l-h)/.2,G=Math.floor(O),q=(O-G)*.2<.035,ee=q?G:G+1,he=q?l:h+ee*.2,Le=N(ee),$=Le%12,[le,Te]=iy[Math.min(iy.length-1,L)],Be=$%3===0?le:Te;return R("flap",l,.16,V),R(Be,he,.62*F*(.7+.3*w0[$]),V),$%6===0&&R("deep",he,.32*F),n[Le]={name:Be,pan:V,loud:Math.min(1,(n[Le]?.loud??0)*.5+.8),since:ee},s.push(l),he},remember(L,V,F=.9,O=0){n[L]??={name:V,loud:F,pan:O,since:-1}},strike:(L,V=.5,F=0,O=0)=>r&&R(L,l+O,V,F),get themeAt(){return y},tutti(){if(y=l+Xf,h=y,u=0,c=y+Oo-Wf,r&&(S(),z.isPlaying)){x("crowd",y+d-Xf,0,1.5);let L=y+d+Oo,V=x("valley",L,Bh,sy*.62);V?.gain.setValueAtTime(sy*.62,L+Wf-.3),V?.gain.linearRampToValueAtTime(0,L+Wf)}return y},sings(L,V=l){if(y!==void 0&&V>=y-Xf&&V<y)return;if(y!==void 0&&V>=y&&V<y+Oo){let q=Math.min(7,Math.floor((V-y)/.2/Fo)),ee=V-y-q*Fo*.2,he=(q===7?17:Fo)*.2-ee;return he<0?void 0:{note:b0.amara[q],open:it(ee*9)*it(he*6),since:ee,id:`t${q}`,isTheme:!0}}let{notes:F,long:O}=Jr.find(q=>q.name===L).of,G=((V-c)/.2%O+O)%O;for(let q=0;q<F.length;q++){let[ee,he,Le,,$]=F[q];if(G<ee||G>=ee+he)continue;let le=(G-ee)*.2,Te=(ee+he-G)*.2,Be=(F[q+1]?.[0]??O)>ee+he;return{note:Le,open:$*it(.35+le*8)*it((Be?0:.45)+Te*7),since:le,id:q}}},step(L){if(!r&&xt.isAwake&&w(),l+=L,z.isPlaying){let O=r.currentTime-d-l,G=(performance.now()-g)/1e3;O>-.12?(l+=O>.05?O:O*Math.min(1,L*8),_=0):G>L*.5&&(_+=L)>.25&&(_=0,d=r.currentTime-l,S());for(let q of t)q.isSet||z.voice(q.name,q.want)}for(g=performance.now();s.length&&s[0]<l-5;)s.shift();let V=Math.max(it(s.length/9),z.floor);z.heat+=(V-z.heat)*(1-Math.exp(-L*(V>z.heat?1.6:.5)));let F=Math.floor((l+.14-h)/.2);for(F-u>4&&(u=F-1);u<=F;)D(u++)}};return z}var ay={en:{banned:6.01,why:4.84,idea:8.6,stepOne:7.71,stepTwo:6.9,stepThree:4.84,try:4.19,one:6,ridge:5.34,list:6.1,anybody:6.95,take:4.56,next:3.58},de:{banned:4.9,why:5.45,idea:7.29,stepOne:6.74,stepTwo:6.67,stepThree:4.02,try:3.06,one:4.58,ridge:4.34,list:5.68,anybody:6.16,take:3.97,next:3.44}};var xi=26,Gh=66,yA=[[0,-.8,"bass walk"],[0,-.14,"bass oh"],[0,.17,"tenor la"],[0,.52,"tenor oo"],[0,.83,"bass oh"],[1,-.9,"tenor answer"],[1,-.66,"alto la"],[1,-.27,"hop"],[1,0,"tenor oo"],[1,.27,"alto oo"],[1,.6,"alto answer"],[1,.87,"tenor la"],[2,-.76,"alto oo"],[2,-.47,"soprano answer"],[2,-.2,"alto answer"],[2,.08,"skip"],[3,-.88,"soprano oo"],[3,-.6,"descant two"],[3,-.34,"soprano ah"],[3,-.08,"descant"]].map(([i,e,t])=>({row:i,at:e,voice:t})),cy=[[0,.12,"bass oh"],[0,.66,"bass walk"],[1,-.76,"tenor la"],[1,-.24,"hop"],[1,.3,"tenor oo"],[1,.8,"tenor answer"],[2,-.68,"alto oo"],[2,-.16,"alto answer"],[2,.36,"alto la"],[2,.84,"skip"],[3,-.85,"soprano oo"],[3,-.5,"soprano answer"],[3,-.17,"descant"]].map(([i,e,t])=>({row:i,at:e,voice:t})),MA={wide:{all:[18,8,9,10],no:8,other:9},tall:{all:[6,3,4,9],no:3,other:4}},ir=Rv((i,e,t)=>i!==Eo-1&&(i!==0||(!t||Math.abs(e)>5)&&Math.abs(e+4.05)>1.5&&Math.abs(e+1.75)>1.25)),SA=Cv(),Fi=Lv(),zh=Nv(),jn=Uv(),Ho=Gv(760),hy=Hv(96),{people:Xo}=hy,Oi=Xv(110),A0=Wv(pt?14:64),Kr=Sv(240),qe=ry(),ie={isTall:!1,y:[],half:8,stage:new De.Vector3,scale:1,seats:[],company:{x:0,y:0,z:-2.5,size:1}},ce={act:"company",song:1,songTo:1,night:0,nightTo:0,sky:1,skyTo:1,her:1,herTo:1,firm:1,firmTo:1,sunk:0,shut:0,childOpen:0,isLed:!1,sends:"",rows:0},en={x:0,y:0,z:xi,focus:-5,room:40},zo={x:0,y:0},ko={x:0,y:0},It=[],Vo=[],Xe={isNear:!0,row:0,x:0,y:0,z:0,size:1,isOpen:!1,light:0,hit:0,show:0,showTo:0},bA=(i,e)=>ie.y[i]+Yr(i,e);function wA(){(ie.isTall?cy:yA).forEach((n,s)=>It.push(Ho.add({...n,slot:s,kind:[0,1,2,0,1][(s*7+n.row)%5],isEarly:!0,show:0,showTo:0,size:ie.isTall?1.12:1})));let e=(n=>()=>(n=n*16807%2147483647)/2147483647)(4711),t=Math.tan(Qt.fov*Math.PI/360);for(let n=0;n<Eo-1;n++){let s=Qn(n),r=Math.min(31,t*Qt.aspect*(Gh-s)*1.12+3),a=n<gn?ie.half*((xi-s)/xi)+1.1:.3*e();for(let o of[!1,!0])for(let l of[-1,1])for(let c=a+(o?.9:0);c<r;c+=(o?2.6:1.25)+e()**2*(o?4:2.6))n===3&&l>0&&c<17||Vo.push(Ho.add({row:n,isLow:o,x:l*c+(n>=gn?.4:0),size:.86+e()*.3,voice:void 0,show:n<gn?0:1,showTo:n<gn?0:1}))}}function oy(){ie.isTall=we.isTall,Qt.fov=ie.isTall?39:21.8;let i=Math.tan(Qt.fov*Math.PI/360);ie.half=i*xi*Qt.aspect;let e=i*xi,t=ie.isTall?[-.6,-.375,-.175,.02]:[-.74,-.46,-.21,.02];ie.y=t.map(s=>s*e),ie.eyeY=ie.isTall?.4:.1;for(let s=gn;s<Eo;s++){let r=s-gn+1,a=s===Eo-1?ie.isTall?-.52:-.57:ie.isTall?-.24-.05*r:-.3-.05*r;ie.y[s]=ie.eyeY+a*i*(Gh-Qn(s))}ie.scale=ie.isTall?.215:.225,ie.stage.set(ie.isTall?ie.half*.36:ie.half*.42,ie.isTall?e*.27:e*.2,-7.4),Xe.x=ie.isTall?-ie.half*.52:-4.05,Xe.base=bA(0,Xe.x)-.12;for(let s of It)s.z=Qn(s.row)-.2,s.x=s.at*ie.half*((xi-s.z)/xi);ie.seats=[];for(let s of[0,1,2])for(let r=0;r<14;r++)for(let a of[1,-1]){let o=Xe.x+a*((s?.28:1.22)+r*.46+s*.12);Math.abs(o)<ie.half*.93&&ie.seats.push({x:o,deep:s,far:Math.abs(o-Xe.x)+s*1.3})}ie.seats.sort((s,r)=>s.far-r.far);let{company:n}=ie;n.size=ie.isTall?.92:.93,n.x=ie.isTall?-ie.half*.3:-ie.half*.33,n.y=ie.y[1]+Rh(1,n.x,2.05)+1.1*n.size,ir.peaks.forEach((s,r)=>s.position.y=e*(ie.isTall?.13:.1)+r*.5)}var kh=new De.Vector3;function Zf(i,e,t){kh.set(i,e,t).project(Qt);let n=we.H/(2*Math.tan(Qt.fov*Math.PI/360)*Math.max(.1,Qt.position.z-t));return{x:(kh.x*.5+.5)*we.W,y:(.5-kh.y*.5)*we.H,unit:n}}var Hh=i=>i.isNear?{x:i.x,y:i.y+Io.y*i.size,z:.25}:{x:i.x,y:i.y+.56*i.size,z:i.z+.3},Jf=i=>({x:i.x,y:i.y+(i.isNear?2.5:[1.6,1.9,1.45][i.kind%3])*i.size,z:i.z}),uy=i=>({x:i.x-i.face*.26*i.size,y:i.y+.56*i.size,z:i.z+.25}),C0=()=>{let{x:i,y:e,z:t}=Fi.phone(new De.Vector3);return{x:i,y:e,z:t+.2}},Wo=[];function Ts(i,e,{kind:t="",lean:n=-1.2,up:s=0,aside:r=0}={}){let a=Object.assign(document.createElement("p"),{className:`tag ${t}`});a.append(document.createElement("span")),a.style.setProperty("--lean",`${n}deg`),document.body.append(a);let o={box:a,put:i,key:e,up:s,aside:r};return Wo.push(o),a.firstChild.textContent=Bi.of(e),fy(),requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add("shown"))),o}function dy(i,e,t=""){i.key=e,i.box.className=`tag shown ${t}`,i.box.firstChild.textContent=Bi.of(e)}function Qr(...i){for(let e of i)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),we.wait(.6).then(()=>(e.box.remove(),Wo.splice(Wo.indexOf(e),1))))}function fy(){for(let{box:i,put:e,up:t,aside:n}of Wo){let s=e(),r=Zf(s.x,s.y,s.z),a=i.offsetWidth/2+10;i.style.transform=`translate(${it(r.x+n,a,Math.max(a,we.W-a))}px, ${Math.max(i.offsetHeight+6,r.y-t)}px) translate(-50%, -100%)`}}var Kf=()=>It.filter(i=>i.isOpen);function I0(i){if(ce.isLed)return;let e={};for(let t of Kf())(e[t.voice]??=[]).push(t);for(let{name:t}of Jr){if(t==="tune"||t==="child")continue;let n=e[t]??[];qe.voice(t,n.length?n.length>1?1.2:1:0,{pan:n.length?n.reduce((s,r)=>s+r.at,0)/n.length:void 0,seconds:i})}qe.voice("tune",.95,{pan:ie.isTall?.12:.22,seconds:.2}),qe.near(1)}function As(i,e=.6){ce.isLed=!0;for(let{name:t}of Jr)qe.voice(t,i[t]??i.rest??0,{seconds:e})}var E0=Array.from({length:Th},()=>({x:0,y:0,r:0,strong:0,speed:7,far:14,age:99}));function P0(i,e,t,{speed:n=7,far:s=15,isHand:r=!1}={}){let o=(r?E0.slice(5):E0.slice(0,5)).reduce((l,c)=>c.age>l.age?c:l);Object.assign(o,{x:i,y:e,r:.05,strong:t,speed:n,far:s,age:0})}function sr(i,{seconds:e=.5,late:t=0,light:n=1}={}){i.lightTo=n,!i.isOpen&&(i.isOpen=!0,i.isMeant=!1,!i.isNear&&(Object.assign(i,{from:i.open,to:1,t:-t,seconds:e}),i.isEarly&&I0(.12)))}function Vh(i,e=.13){i.isOpen&&(i.isOpen=!1,i.lightTo=0,!i.isNear&&(Object.assign(i,{from:i.open,to:0,t:0,seconds:e}),i.isEarly&&I0(.05)))}var ly=i=>{sr(i),i.hit=.6;let e=Hh(i);P0(e.x,e.y,.5,{speed:4,far:2.4,isHand:!0})};function $f(i,{late:e=0,seconds:t=1.5,light:n=1}={}){let s=ie.isTall?1.25:1.05;return Oi.fly({from:C0,to:()=>Hh(i),late:e,seconds:t,light:n,size:[.35*s,s],then(r){if(!i.isOpen)return void Oi.drop(Object.assign(r,{is:"falls"}),i.x>ie.stage.x?1:-1);i.hit=Math.max(i.hit,.22),i.has=!0,i.lightTo=1}})}var L0=()=>Xo.find(i=>i.is==="away"),qo=i=>Xo.filter(e=>e.house===i&&(e.is==="listens"||e.is==="walks"));function py(i,e){let t=new Set(qo(e).filter(s=>s!==i).map(s=>s.seat)),n=0;for(;t.has(n);)n++;if(i.seat=n,i.house=e,e.isNear){let s=ie.seats[n%ie.seats.length];return{x:s.x,deep:s.deep}}return{x:e.x+(n%2?-1:1)*(.76+(n>>1)*.4)*e.size,deep:0}}function Go(i,{full:e=(.6+Math.random()*.14)*(ie.isTall?1.15:1.05)}={}){let t=L0();if(!t)return;let{x:n,deep:s}=py(t,i);return Object.assign(t,{is:"listens",tone:1,row:i.row,x:n,dx:n,deep:s,face:n>i.x?1:-1,walk:0,carries:0,size:0,full:e,has:!1,comes:!1,waits:.3+Math.random()*.5})}function Yf(i,e,{brings:t=!1,then:n}={}){let s={x:i.x,row:i.row,deep:i.deep??0},{x:r,deep:a}=py(i,e);t?e.isMeant=!0:i.has=!1,Object.assign(i,{is:"walks",from:s,goal:r,deep:a,k:0,brings:t,then:n,comes:!1}),i.lasts=it((Math.abs(r-s.x)+Math.abs(e.row-s.row)*1.6)/4.2,.6,2)}function my(i,{isFree:e=!1}={}){let t=[...Kf(),...Xe.isOpen?[Xe]:[]].filter(s=>s!==i.house),n=s=>(e?0:Math.abs(s.x-i.x)+Math.abs(s.row-i.row)*1.6)+qo(s).length*(s.isNear?.5:1.1)+Math.random()*2;return t.map(s=>({house:s,cost:n(s)})).sort((s,r)=>s.cost-r.cost)[0]?.house}function TA(i,e){e.comes=!0,Oi.fly({from:Hh(i),to:()=>uy(e),seconds:.75,bend:.5,size:[.4,.62],then(){e.comes=!1,e.house===i&&i.isOpen&&e.is==="listens"&&(e.has=!0)}})}function AA(i,e,t){if(i.is==="away"){i.size=0;return}let n=(r,a,o=0)=>ir.rows[r].y+Yr(r,a)-.06-o*.34,s=!pt&&(i.is==="listens"||i.is==="watches")&&i.has?Math.max(0,Math.sin(t*Math.PI*2+i.i%2*Math.PI))*Math.max(.35,qe.heat)*.8:0;if(i.hop=s,i.is==="watches"){i.size=Lt(i.size,i.full,e,6),i.walk=Lt(i.walk,0,e,8),i.carries=Lt(i.carries,i.has?1:0,e,i.has?8:26),i.y=i.isBack?ir.rows[1].y+Rh(1,i.x,2.05)-.05:n(0,i.x),i.z=i.isBack?-2.2:.1;return}if(i.is==="listens"){if(i.size=Lt(i.size,i.full,e,7),i.walk=Lt(i.walk,0,e,8),i.carries=Lt(i.carries,i.has?1:0,e,i.has?9:18),i.x=Lt(i.x,i.dx,e,3),i.house.isOpen)!i.has&&!i.comes&&i.house.has&&i.size>i.full*.8&&TA(i.house,i);else if(i.has=!1,i.waits-=e,i.waits<0&&ce.canWalk){i.waits=.25+Math.random()*.45;let r=my(i);r&&Yf(i,r)}}else if(i.is==="leaves"){if(i.has=!1,i.carries=Lt(i.carries,0,e,9),i.walk=Lt(i.walk,1,e,8),i.phase+=e*9,i.x+=-i.face*e*1.2,i.size=Lt(i.size,0,e,1.5),i.size<.03&&(i.is="away"),i.isBack!==void 0)return}else if(i.is==="walks"){i.k+=e/i.lasts,i.size=Lt(i.size,i.full,e,7);let r=it(i.k);i.x=Ct(i.from.x,i.goal,r*.75+Zt(r)*.25),i.face=i.goal>i.from.x?-1:1,i.walk=Lt(i.walk,1,e,10),i.phase+=e*11,i.carries=Lt(i.carries,i.brings?1:0,e,9),i.k>=1&&(Object.assign(i,{is:"listens",row:i.house.row,dx:i.goal,face:i.goal>i.house.x?1:-1,has:i.brings,waits:.25+Math.random()*.4}),i.then?.(),i.then=void 0)}else i.is==="strolls"&&(i.size=i.full,i.walk=1,i.carries=1,i.phase+=e*9,i.x+=-i.face*e*.9,Math.abs(i.x)>16&&(i.face*=-1));if(i.is==="walks"){let r=ni(it((i.k-.3)/.45)),a=i.from.row!==i.house.row;i.y=Ct(n(i.from.row,i.x,i.from.deep),n(i.house.row,i.x,i.deep),r)+(a?Math.sin(r*Math.PI)*.75:0),i.z=Ct(Qn(i.from.row)+i.from.deep*.3,Qn(i.house.row)+i.deep*.3,r)+.1}else i.y=n(i.row,i.x,i.deep),i.z=Qn(i.row)+.1+(i.deep??0)*.3}function EA(i){let e=Hh(i),t=i.at*.6;qe.tap(i.row,t,.88),i.hit=1,P0(e.x,e.y,.7,{speed:5,far:3,isHand:!0}),Vh(i),ce.shut++}var we=W0({resize(i){Tv(i),oy(),It.length||wA(),oy()},step:R0,draw:()=>we.isBlind||RA()}),Bi=cg(we,xt,Kv,()=>queueMicrotask(CA)),ei=ug(we,xt,Bi,ay),{tell:ti}=ei,Wh=(i,e)=>we.wait(ei.at(i,Bi.of("cues")[e]));function R0(i,e){qe.step(i),Sn.time.value=pt?e*.3:e,Sn.beat.value=qe.eighth/3;let t=qe.sings("tune"),n=t?it((t.note-60)/14):0,s=ce.isMute?0:1,r=qe.eighth/3%1,a=Math.sin(qe.eighth/6*Math.PI)*(.35+qe.heat*.65)*s;ce.her=Lt(ce.her,ce.herTo,i,ce.herTo>ce.her?2:7),Fi.seen.value=ce.her,Fi.sing((t?.open??0)*s,n,pt?a*.3:a,e);let o=1+.75*Zt((en.z-xi)/(Gh-xi));Fi.whole.scale.set(ie.scale*o,ie.scale*o,.6),Fi.whole.position.copy(ie.stage),Fi.rock.scale.set(.6*o,.6*o,1),Fi.rock.position.set(ie.stage.x,ie.stage.y+.03,ie.stage.z-.45),Fi.whole.updateMatrixWorld(!0);let l=Fi.mouth(kh),[c,h]=[l.x,l.y];if(t&&t.id!==R0.note&&s&&(P0(c,h,(t.isTheme?1.25:.5+t.open*.5)*(.25+.75*it(ce.song+.15)),{speed:t.isTheme?13:7.5,far:(t.isTheme?60:17)*(ce.night>.7?.14:1)}),ce.sends)){let m=[...ce.sends==="few"?xy().all.filter(y=>y.isOpen):Kf(),...Xe.isOpen&&ce.sends==="all"?[Xe]:[]];for(let y=0;y<Math.min(pt?1:2,m.length);y++)$f(m.splice(Math.floor(Math.random()*m.length),1)[0],{late:y*.12})}R0.note=t?.id,E0.forEach((m,y)=>{m.age+=i,m.r+=m.speed*i;let b=it(m.r/m.far);Sn.rings.value[y].set(m.x,m.y,m.r,m.strong*(1-b)**1.4*it(m.r*2.2)*(pt?.6:1))}),ce.song=Lt(ce.song,ce.songTo,i,ce.songTo>ce.song?3:2.2),ce.night=Lt(ce.night,ce.nightTo,i,ce.isSudden?6:1.6),ce.sky=Lt(ce.sky,ce.skyTo,i,ce.isSudden?5:ce.skyTo>ce.sky?2.6:1.5);let u=pt?0:(1-Zt(r*2.2))*qe.heat*.035;SA.set(ce.sky*(1+u),c,h,it(.03+ce.sky*1.02-ce.night*.2,.02,1)),ir.rows.forEach((m,y)=>{y>=gn&&(m.rise=Lt(m.rise,y<gn+ce.rows&&(ce.act!=="leave"||en.z>Qn(y)+24)?1:0,i,5.5)),m.mesh.visible=m.rise>.002;let b=y>=gn?Yo(m.rise,1.2):1;m.y=ie.y[y]-(1-b)*9+(pt?0:Math.max(0,Math.sin(r*Math.PI*2+y))*.022*qe.heat),m.mesh.position.y=m.y});for(let m of Ho.houses){if(m.t!==void 0&&m.t<m.seconds){m.t+=i;let M=it(m.t/m.seconds);m.open=m.to?Ct(m.from,1,Yo(M,1.9)):Ct(m.from,0,M*M),m.light=Lt(m.light,M>0?m.lightTo:m.light,i,m.to?9:40)}else m.light=Lt(m.light,m.lightTo??0,i,9);m.hit=Lt(m.hit,0,i,8),m.isEarly||(m.z=Qn(m.row)+(m.isLow?.22:-.2));let y=m.isOpen&&!pt?Math.max(0,Math.sin((qe.eighth/3+m.i%2)*Math.PI))**6*.05*qe.heat:0;m.show=it(m.show+(m.showTo?1:-1)*i*2.2);let b=pt?Zt(m.show):Yo(m.show,1.3);m.y=ir.rows[m.row].y+(m.isLow?Rh(m.row,m.x):Yr(m.row,m.x))-.16-(1-b)*.4+y,m.grow=ir.rows[m.row].rise>.01&&m.show>0?Math.max(.01,b):0}for(let m of Xo)AA(m,i,r);Oi.step(i),A0.update(e,c,h,ie.stage.z,Math.max(18,en.z-6)),ce.firm=Lt(ce.firm,ce.firmTo,i,ce.firmTo>ce.firm?3:12),jn.light.value=ce.firm;let{company:d}=ie;jn.whole.visible=ce.sunk<1,jn.whole.scale.set(d.size,d.size,1),jn.whole.position.set(d.x,d.y-ni(ce.sunk)*7,d.z-.3*Zt(ce.sunk*4)),jn.whole.updateMatrixWorld(!0),Xe.show=it(Xe.show+(Xe.showTo?1:-1)*i*1.8),Xe.light=Lt(Xe.light,Xe.isOpen?1:0,i,9),Xe.hit=Lt(Xe.hit,0,i,8),ce.childOpen=Lt(ce.childOpen,Xe.isOpen?1:0,i,Xe.isOpen?7:22),Xe.size=ie.isTall?.98:1.02,Xe.y=Xe.base+ir.rows[0].y-ie.y[0];let f=Xe.show>0?pt?Zt(Xe.show):Yo(Xe.show,1.3):0;zh.whole.visible=Xe.show>0,zh.whole.position.set(Xe.x,Xe.y-(1-f)*.8,Xe.z),zh.whole.scale.set(Xe.size*Math.max(.01,f)*(1+Xe.hit*.03),Xe.size*Math.max(.01,f)*(1-Xe.hit*.05),1);let p=qe.sings("child"),_=Zf(Xe.x,Xe.y+Io.y,0);ko.x=we.W*(.46+(pt?0:.12*Math.sin(e*.52))),ko.y=we.H*.44,zo.x=Lt(zo.x,it((ko.x-_.x)/(we.W*.3),-1,1),i,6),zo.y=Lt(zo.y,it((_.y-ko.y)/(we.H*.3),-1,1),i,6),zh.set({open:ce.childOpen,sing:(p?.open??0)*.8*(ce.act==="leave"?0:1),look:[zo.x,zo.y],blink:e%4.1<.13||(e+1.3)%6.7<.12?1:0,sway:a,time:e}),zh.whole.updateMatrixWorld(!0);let g=pt?0:1;Qt.position.set(en.x+g*(Math.sin(e*.21)*.16+(ko.x/we.W-.5)*.5*it((en.z-4)/20)),en.y+g*(Math.sin(e*.17+1)*.09-(ko.y/we.H-.5)*.28*it((en.z-4)/20)),en.z),Qt.updateMatrixWorld(),Qt.updateProjectionMatrix(),fy()}function RA(){let[i,e]=[ce.night,it(ce.song)],t=Zt((en.z-xi-4)/30),n=Ct(.54+.4*e,.15,i);Sn.skyKey.value.setRGB(n,n*.94,n*Ct(.9,1.5,i));let s=Ct(n,n*.52,t);wv(Ct(Ct(.09,.2,Zt(en.z/20)),.075,t)),Sn.key.value.setRGB(s,s*Ct(.94,.86,i),s*Ct(.88,1.5,i));let r=Ct(Ct(.27+.06*e,.23,t),.13,i);Sn.fill.value.setRGB(r,r*Ct(.77,.7,i),r*Ct(1.2,1.7,i));let a=0,o=.3+i*.55;for(let h of It)Kr.set(a++,h.x,h.y+.56*h.size,h.z+.35,1.25*h.size,1,.45,.2,it(h.light,0,1.4)*o*(h.grow>.5?1:0));Kr.set(a++,Xe.x,Xe.y+Io.y,.5,1.9,1,.5,.2,ce.childOpen*o*Xe.show*Ct(.16,.8,Zt((en.z-8)/14))),jn.whole.visible&&Kr.set(a++,ie.company.x,ie.company.y+2*ie.company.size,ie.company.z+.8,3.6,1,.5,.2,ce.firm*o*.16);for(let h of Xo)h.size>.05&&h.carries>.05&&a<200&&Kr.set(a++,h.x-h.face*.26*h.size,h.y+.56*h.size,h.z+.25,.62,1,.6,.22,h.carries*(h.is==="watches"?.32:h.house?.isNear?.36:.6+i*.3));for(let h of Oi.sheets)h.is==="flies"&&h.size>.05&&a<237&&Kr.set(a++,h.x,h.y,h.z+.1,.7*h.size+.15,1,.6,.25,h.light*(.16+i*.22));let l=Fi.mouth(kh);for(i>.4&&ce.her>.5&&Kr.set(a++,l.x,l.y,l.z+.5,1.9,1,.55,.3,(i-.4)*(.22+.36*(qe.sings("tune")?.open??0)));a<240;)Kr.set(a++,0,0,0,0,0,0,0,0);Ho.isWide=ce.act==="choir"||ce.act==="leave",Ho.update(),hy.update(),Oi.update();let c=ir.rows.reduce((h,u,d)=>u.mesh.visible&&Qn(d)<en.z-3?Math.max(h,Qn(d)):h,0);Av({front:c,depth:en.focus,near:en.z<8?.4:1.2,room:en.room})}function CA(){for(let i of Wo)i.box.firstChild.textContent=Bi.of(i.key)}function Es(i,e,t=ni){let n={...en};return we.during(pt?Math.min(e,1.5):e,s=>{let r=t(s);for(let a of Object.keys(i))en[a]=Ct(n[a],i[a],r);pt&&(bv.value=1-Math.sin(s*Math.PI)*.9)})}var gy=()=>{let i=Fi.mouth(new De.Vector3),e=Zf(i.x,i.y,i.z);return{x:e.x,y:e.y,size:e.unit*.22}},xy=()=>{let{all:i,no:e,other:t}=MA[It.length===cy.length?"tall":"wide"];return{all:i.map(n=>It[n]),no:It[e],other:It[t]}},IA=()=>({x:ie.stage.x-(ie.isTall?.24:.1),y:ie.stage.y+ie.scale*(ie.isTall?6.8:6.7),z:ie.stage.z+(ie.isTall?7.5:6.6),focus:-7,room:1.6}),Xh=()=>({x:0,y:ie.isTall?-3.1:-1.3,z:xi,focus:-5,room:40}),PA=()=>ie.isTall?{x:0,y:-2.6,z:25,focus:-4,room:40}:{x:-.1,y:-1,z:21.5,focus:-4,room:40},LA=()=>({x:ie.company.x+(ie.isTall?.15:.5),y:ie.company.y+(ie.isTall?.2:.9),z:ie.isTall?13.5:11.5,focus:-2.5,room:40}),NA=()=>ie.isTall?{...Xh(),y:-2.55}:{x:.3,y:we.H<500?-.3:-.65,z:we.H<500?22.5:21,focus:-5,room:40};function DA(){let i=Math.tan(Qt.fov*Math.PI/360),e=i*.9*Qt.aspect,[t,n]=[ie.stage.y+ie.scale*11.4,Xe.base+Io.y-1.25];for(let s=12;;s+=.25){let r=[ie.stage.x+1.1-e*(s-ie.stage.z),Xe.x-1.4+e*s],a=[t-i*(ie.isTall?.8:.95)*(s-ie.stage.z),n+i*(ie.isTall?.26:.5)*s];if(r[0]<=r[1]&&a[0]<=a[1]||s>xi)return{x:it(0,...r),y:a[0]<=a[1]?(a[0]+a[1])/2:Xh().y,z:s,focus:-3,room:40}}}async function UA(){Object.assign(en,IA()),await we.until(()=>qe.canBegin,8),ei.ready("banned","why","idea"),As({tune:.8},.05),qe.near(1,0,.05),qe.loud(.5,.05),xt.bed({frequency:460,breath:.09,wet:.4}).set({loud:.12},1.5);let e=(ie.isTall?[[-3.5,1],[-2.75,1],[-.35,1],[.55,1],[1.35,1],[-3.1,0],[-1.9,0],[-.7,0],[.5,0],[1.7,0],[2.9,0]]:[[-6.4,1],[-5.7,1],[-4.35,1],[-1.6,1],[-.7,1],[.35,1],[1.2,1],[-5.5,0],[-4.3,0],[-3,0],[-1.7,0],[-.4,0],[.9,0],[2.4,0],[3.8,0]]).map(([c,h],u)=>Object.assign(L0(),{is:"watches",tone:1,x:c+Math.sin(u*7.3)*.16,isBack:!!h,face:c>ie.company.x?1:-1,full:(h?.98:1.02)+Math.sin(u*4.1)*.08,size:.9,has:!1,deep:0})),t=[],n=(c,h)=>t.push(Oi.fly({from:C0,to:()=>jn.shelf(c),late:h,seconds:h<0?.01:1.7,bend:1.5,size:[.35,.82*ie.company.size],stays:!0,then:()=>h>=0&&xt.note("glass",[74,78,81,86][c%4],{loud:.05,wet:.8,pan:-.3})}));for(let c=0;c<jn.many-9;c++)n(c,-1);await tg(we,{to:gy,hold:.7,seconds:1.4});for(let c=jn.many-9;c<jn.many;c++)n(c,.6+(c-jn.many+9)*.42);e.forEach((c,h)=>{we.wait(1.2+h*5%e.length*.16).then(()=>Oi.fly({from:jn.shelf(h%14),to:()=>uy(c),seconds:1,bend:.7,size:[.4,.8],then:()=>c.has=!0}))});let s=Es(PA(),3.4);await we.wait(1.4);let r=[Ts(()=>({x:ie.company.x,y:ie.company.y+jn.top*ie.company.size,z:ie.company.z}),"company",{up:4})],a=ti("banned",{rest:.5}),o=Wh("banned","gone");await s,r.push(Ts(()=>({x:ie.isTall?.5:2.4,y:ie.y[0]+(ie.isTall,1.5),z:.1}),"followers",{lean:1.4,up:6})),await o,ce.isSudden=!0,xt.thump({note:33,loud:.8,seconds:1.6}),xt.air({from:900,to:120,seconds:.6,loud:.14}),As({},.03),ce.isMute=!0,Object.assign(ce,{firmTo:0,herTo:.07,nightTo:.8,skyTo:0,songTo:0});for(let c of Oi.sheets)c.is==="rests"?c.lightTo=0:c.is==="flies"&&Oi.drop(c);for(let c of e)c.has=!1;Qr(r[1]),await we.wait(1.3),e.forEach((c,h)=>{we.wait(.5+h*7%11*.28).then(()=>(c.is="leaves",c.face=h%2?1:-1,c.phase=h))}),await a,ce.isSudden=!1,Es(LA(),4.4);let l=Ts(()=>({x:ie.company.x,y:ie.company.y+.9*ie.company.size,z:ie.company.z+.3}),"songs",{up:-34,lean:1});await ti("why",{rest:.5}),Qr(r[0],l);for(let c of t)c&&we.during(1.1,h=>c.y-=.001+h*.16).then(()=>Oi.free(c))}async function FA(){ce.act="many",ei.ready("stepOne","stepTwo","stepThree"),we.during(1.5,o=>ce.sunk=o).then(()=>ce.sunk=1),xt.air({from:200,to:700,seconds:1.2,loud:.08}),Es(Xh(),3.6),[...It].sort((o,l)=>o.x-l.x).forEach((o,l)=>{we.wait(.5+l*.07).then(()=>(o.showTo=1,xt.note("wood",[50,57,62,66][l%4],{loud:.07,pan:o.at*.6})))}),we.wait(1).then(()=>Xe.showTo=1),await we.wait(1),Object.assign(ce,{herTo:1,songTo:.75,skyTo:.85,nightTo:.12}),ce.isMute=!1,ce.isLed=!1,qe.loud(.55,.5),I0(.8),[...It].sort((o,l)=>Math.hypot(o.x-ie.stage.x,o.y-ie.stage.y)-Math.hypot(l.x-ie.stage.x,l.y-ie.stage.y)).forEach((o,l)=>sr(o,{late:.9+l*.1})),we.wait(1.8).then(()=>sr(Xe));let e=ti("idea",{rest:.7}),t=Object.fromEntries(["club","firm","neighbour","relay"].map(o=>[o,Wh("idea",o)])),[n,s]=ie.isTall?[It[4],It[9]]:[It[2],It[10]],r=[],a=(o,l,c,h)=>{r.push(Ts(()=>Jf(o),l,{up:5,lean:r.length%2?1.2:-1.2,...h})),o.hit=.5,xt.note("glass",c,{loud:.12,wet:.8})};await t.club,a(n,"club",74),await t.firm,a(s,"firm",78),await t.neighbour,a(Xe,"neighbour",81),await t.relay,r.forEach(o=>dy(o,"relay","good")),[74,78,81].forEach((o,l)=>xt.note("glass",o,{loud:.1,late:l*.06,wet:.8})),await e,Qr(...r)}async function OA(){ce.act="steps";let{all:i,no:e,other:t}=xy();Es(NA(),2.6);for(let u of[Xe,...It])i.includes(u)||(u.isNear?Vh(u):Vh(u,.4));It[ie.isTall?0:2].showTo=0;for(let u of i)u.lightTo=.42,u.has=!1;ce.nightTo=.42;let n=i.flatMap(u=>ie.isTall?[Go(u,{full:.86})]:[Go(u,{full:.86}),Go(u,{full:.8})]);await we.wait(.9),ei.steps(["s1","s2","s3"],1);let s=Ts(C0,"app",{up:-14,aside:ie.isTall?-56:-66,lean:1.2}),r=i.map((u,d)=>Ts(()=>Jf(u),"relay",{up:4,lean:d%2?1.2:-1.2})),a=ti("stepOne",{rest:.4});await we.wait(.5);for(let u=0;u<5;u++)i.forEach((d,f)=>$f(d,{late:u*.62+f*.05,seconds:1.9}));xt.theme("glass",{beat:.31,loud:.05,answer:!1,up:12}),await a,Qr(s);let o=n.filter(u=>u.house===e).sort((u,d)=>u.x-d.x)[0],l=Ts(()=>({x:o.x,y:o.y+.02,z:o.z}),"follower",{up:-36,lean:1.3});await we.until(()=>n.every(u=>u.has),2),await we.wait(.9),ei.steps(["s1","s2","s3"],2),a=ti("stepTwo",{rest:.5});let c=ei.at("stepTwo",Bi.of("cues").refuse);for(let u=0;u<5;u++)i.forEach((d,f)=>$f(d,{late:Math.max(0,c-1.5)+u*.7+f*.05,seconds:1.8}));await we.wait(c),Vh(e,.16),e.hit=1,qe.strike("low",.9,0),xt.thump({note:40,loud:.45}),dy(r[i.indexOf(e)],"refuses","no"),await a,ei.steps(["s1","s2","s3"],3),a=ti("stepThree",{rest:.7}),await we.wait(.7);let h=n.filter(u=>u.house===e).sort(u=>u===o?-1:1);h.forEach((u,d)=>{we.wait(d*.5).then(()=>{Yf(u,t),u.lasts=pt?1.6:2.1})});for(let u=0;u<6;u++)i.forEach((d,f)=>d!==e&&$f(d,{late:u*.7+f*.05,seconds:1.8}));await we.until(()=>h.every(u=>u.has),7),xt.note("glass",86,{loud:.12,wet:.9}),await a,Qr(l,...r),ei.noSteps()}async function BA(){ce.act="fight",ei.ready("try","one","ridge","list"),Es(Xh(),2.2),ce.canWalk=!1,Object.assign(ce,{songTo:1,skyTo:1,nightTo:0}),It.forEach((s,r)=>{s.has=!0,s.showTo=1,sr(s,{late:.1+r%7*.094})}),Xe.has=!0,sr(Xe),[Xe,...It].forEach((s,r)=>{we.wait(.3+r*.05).then(()=>qo(s).length<1&&Go(s))}),we.wait(1.2).then(()=>It.forEach((s,r)=>r%(ie.isTall?3:2)||Go(s))),ce.sends="all",qe.loud(.62,.8),await we.wait(.9);let i=ti("try",{rest:.3}),e=[...It].sort((s,r)=>s.x-r.x),t=[0,2,3,5,6,8,10,11,12,14,15,17],n=Math.ceil(qe.eighth)+2;for(let s=0;s<e.length;s++){await we.until(()=>qe.eighth>=n+t[Math.floor(s*t.length/e.length)]-.05,.75),EA(e[s]);let r=1-(s+1)/e.length;Object.assign(ce,{songTo:.35+r*.65,skyTo:.36+r*.66+qe.heat*.1,nightTo:.72*(1-r)**1.3})}await i}async function zA(){ce.act="one",As({tune:1,child:.9,"alto oo":.35},1.2);let i=ti("one",{rest:.9});Es(DA(),5),await Wh("one","stays");let e=Ts(()=>Jf(Xe),"open",{kind:"good",up:5});xt.note("bowl",62,{loud:.19,wet:.9}),await we.wait(.68),qe.loud(0,.22),ce.isMute=!0,ce.sends="",await i,Qr(e),await we.wait(.4)}async function kA(){ce.act="search";let i=Jv(we,Bi);ce.route=i.state,await i.fade(1),xt.cue("stream",{level:.57});let e=ti("ridge",{rest:.5});await we.wait(ei.at("ridge",Bi.language==="de"?"Von hier":"From here")),xt.cue("page",{level:.76}),await i.move("see",1.75),await e;let t=ti("list",{rest:.6}),n=ei.at("list",Bi.language==="de"?"Liste":"list");await we.wait(Math.max(0,n-.72)),await i.move("list",.87),await we.wait(.55),xt.cue("nib",{duration:1.3,fade:.23}),await i.move("mark",1.06),await t;let s=ti("anybody",{rest:.69});await Wh("anybody","choose"),await i.move("find",1.15),xt.note("glass",78,{loud:.14,pan:.34}),await i.move("receive",1.06),ce.isMute=!1,qe.loud(.47,.24),ce.canWalk=!0,As({tune:1,child:.8,"alto oo":.24},.35),await s,await i.fade(0),i.remove()}async function VA(){ce.act="new",ce.sends="all",ei.ready("take","next"),qe.hold(!0),Object.assign(ce,{songTo:.6,skyTo:.55,nightTo:.55});for(let s of It)s.has=!1;await we.wait(.86);let i=we.wait(5.1);Es(Xh(),4.6);let e=ie.isTall?[0,3,1,4,7,8,6,5]:[1,7,2,8,14,9,6,3,13,10],t,n=qo(Xe);for(let[s,r]of e.slice(0,ie.isTall?4:5).entries())we.wait(.25+s*.6).then(()=>{let a=It[r],o=n.filter(c=>c.is==="listens"&&!c.brings).sort((c,h)=>Math.abs(c.x-a.x)-Math.abs(h.x-a.x))[0],l=()=>{ly(a),a.has=!0,qe.strike("wood",.7,a.at*.5),xt.note("glass",[74,78,81,83,86][s%5],{loud:.12,wet:.9,pan:a.at*.5}),t??=Ts(()=>Jf(a),"fresh",{kind:"good",up:5})};o?Yf(o,a,{brings:!0,then:l}):l()});await we.wait(3.2);for(let s of e.slice(ie.isTall?4:5))we.wait(Math.random()*1.4).then(()=>(ly(It[s]),It[s].has=!0));n.filter(s=>s.is==="listens"&&s.house===Xe).slice(2).forEach((s,r)=>{we.wait(.2+r*.17).then(()=>{let a=s.is==="listens"&&my(s,{isFree:!0});a&&Yf(s,a)})}),await i,Qr(t),await we.wait(.4)}async function GA(){ce.act="still",ce.sends="",As({},.12),qe.near(1,0,.1),await we.wait(.9);for(let[a,o]of[[0,"low"],[3,"mid"],[5,"high"],[6,"low"],[9,"mid"],[11,"slap"],[12,"low"],[14,"high"],[15,"mid"],[18,"low"],[20,"slap"],[21,"mid"],[23,"high"]])qe.remember(a,o,.7,a%2?.3:-.3);qe.band(.75),qe.floor=.5,qe.loud(1,.01),qe.wide(1,.01);let i=qe.tutti();await we.until(()=>qe.now>=i-.02),ce.act="choir",Object.assign(ce,{nightTo:0,songTo:1.1,skyTo:1.3}),ce.night=Math.min(ce.night,.5),xt.thump({note:38,loud:.55}),A0.fly(we.time);for(let a of It)a.has=!0,sr(a,{late:.05+Math.hypot(a.x-ie.stage.x,a.y-ie.stage.y)*.05});for(let a of Vo)a.show=a.showTo=1;let e=Vo.filter(({row:a})=>a<gn);for(let a of e)sr(a,{late:Math.abs(a.x)*.09});for(let a of It)qo(a).length||Go(a);let t={...en},n={x:ie.stage.x*.72,y:ie.eyeY,z:Gh,focus:6},s=6*.2,r=we.during(8.4*s,(a,o)=>{let l=Math.min(8,Math.floor(o/s)),c=it((o-l*s)/1),h=pt?ni(o/(8*s)):it((l+1-(1-c)**3)/8),u=.16*Math.min(1,h*8)+.84*h;for(let d of["x","y","z","focus"])en[d]=Ct(t[d],n[d],d==="z"?u:Zt(h))});for(let a=0;a<8;a++){await we.until(()=>qe.now>=i+a*s-.02),ce.rows=a+1,ce.skyTo=1.35+a*.27,a&&xt.thump({note:a===7?38:33,loud:.3});let o=gn+a;for(let l of Vo)l.row===o&&sr(l,{late:.22+Math.abs(l.x)*.045+(l.isLow?.12:0),seconds:.45});for(let l=0;l<4;l++){let c=L0();c&&Object.assign(c,{is:"strolls",tone:1,row:o,deep:0,x:(Math.random()-.5)*22,face:Math.random()>.5?1:-1,full:.62})}}await r,await we.until(()=>qe.now>=i+Oo-.7),qe.floor=.95,A0.fly(we.time),qe.band(1),qe.loud(1,.5),As({rest:1,child:.8,tune:1.15,neighbour:.6},.25),Es({z:Gh+4},12,a=>a),await we.wait(1),await ti("take",{rest:1.8})}async function HA(){qe.floor=0,qe.hold(!1),qe.band(.2),qe.loud(.6,2),qe.wide(.6,2),As({tune:.85,"alto oo":1,"tenor oo":1,"soprano oo":.8,"bass oh":.9,child:.6},1.2),ce.act="leave",Object.assign(ce,{skyTo:.9,nightTo:.35});let i=ti("next",{rest:.9});Es({x:ie.stage.x*.5,y:ie.isTall?-1.6:.2,z:21,focus:-6},7),await Wh("next","all"),Object.assign(ce,{nightTo:.95,skyTo:.06,songTo:0});let e=[...It,...Vo,Xe];for(let n of e)we.wait(Math.random()**.8*2.8).then(()=>Vh(n,.2));for(let n of Xo)n.is!=="away"&&(n.is="leaves",n.isBack=void 0);As({tune:.55},1.6),qe.band(0),qe.near(.35,.4,1),await i,await we.until(()=>!e.some(n=>n.isOpen),4),await we.wait(.6);let t=we.time;we.until(()=>we.time>t+2.4).then(()=>As({},.8)),await Bi.end({from:gy})}var WA={begin:UA,many:FA,steps:OA,fight:BA,one:zA,search:kA,anybody:VA,turn:GA,leave:HA};globalThis.film=Object.assign(we,{words:Bi,state:ce,music:qe,early:It,near:Xe,later:Vo,town:Ho,people:Xo,onScreen:Zf,pane:Hh,lit:Kf,eye:en,place:ie,tags:Wo,at:qo,async to(i,e=240){we.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await we.run(.05,.05);return we.isBlind=!1,t}});Object.defineProperty(we,"line",{get:()=>document.getElementById("together-line").textContent});we.start(Mn);for(let[i,e]of Object.entries(WA))we.act=i,await e();we.act="over";
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
